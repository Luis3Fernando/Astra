import React, { useRef, useEffect, useCallback, useMemo } from 'react';
import { View, Text, Dimensions, ActivityIndicator, type ListRenderItem } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { useAnimatedStyle, interpolateColor } from 'react-native-reanimated';
import { useThemeStore, PlanetKey } from '@/core/state/useThemeStore';
import { useUserConfigStore } from '@/core/state/useUserConfigStore';
import { Planet } from '@/core/types/planet.types';
import { ENTERING } from '@/shared/animations/transitions';
import { haptics } from '@/shared/feedback/haptics';
import { styles } from './PlanetListScreen.styles';
import { COLORS } from '@/core/theme/colors';
import { ITEM_HEIGHT } from './components/OrbitSelector/PlanetWheelItem.styles';
import { usePlanets } from '../../hooks/usePlanets';
import { usePlanetWheelSelection } from '../../hooks/usePlanetWheelSelection';
import { StarFieldOverlay } from './components/OrbitSelector/StarFieldOverlay';
import { PlanetWheelItem } from './components/OrbitSelector/PlanetWheelItem';

const { height: WINDOW_HEIGHT } = Dimensions.get('window');
const HEADER_OFFSET = 140;
const TABBAR_OFFSET = 80;
const USABLE_HEIGHT = WINDOW_HEIGHT - HEADER_OFFSET - TABBAR_OFFSET;
const CENTER_PADDING = (USABLE_HEIGHT - ITEM_HEIGHT) / 2;

const LIST_CONTENT_STYLE = {
  paddingTop: CENTER_PADDING,
  paddingBottom: CENTER_PADDING + ITEM_HEIGHT,
};

const keyExtractor = (item: Planet) => item.id;

const getItemLayout = (_: unknown, index: number) => ({
  length: ITEM_HEIGHT,
  offset: ITEM_HEIGHT * index,
  index,
});

export const PlanetListScreen = () => {
  const router = useRouter();
  const { planets, isLoading } = usePlanets();
  const listRef = useRef<Animated.FlatList<Planet>>(null);

  const activeAccent = useThemeStore((state) => state.activeAccent);
  const setPlanetTheme = useThemeStore((state) => state.setPlanetTheme);
  const setCustomAccent = useThemeStore((state) => state.setCustomAccent);
  const setLastSelectedPlanetId = useUserConfigStore((state) => state.setLastSelectedPlanetId);

  // Read once: the stored selection only decides where the wheel starts.
  // Subscribing to it would re-run the restore effect on every selection
  // and yank the list back while the user is still scrolling.
  const initialIndexRef = useRef<number | null>(null);
  if (initialIndexRef.current === null && planets.length) {
    const storedId = useUserConfigStore.getState().lastSelectedPlanetId;
    initialIndexRef.current = Math.max(0, planets.findIndex((p) => p.id === storedId));
  }
  const initialIndex = initialIndexRef.current ?? 0;

  const commitSelection = useCallback(
    (index: number) => {
      const planet = planets[index];
      if (!planet) return;
      if (planet.id in COLORS.planets) {
        setPlanetTheme(planet.id as PlanetKey);
      } else {
        setCustomAccent(planet.accentColor);
      }
      setLastSelectedPlanetId(planet.id);
    },
    [planets, setPlanetTheme, setCustomAccent, setLastSelectedPlanetId]
  );

  const { scrollY, floatPhase, onScroll, syncToIndex } = usePlanetWheelSelection({
    itemCount: planets.length,
    itemHeight: ITEM_HEIGHT,
    initialIndex,
    onSelectionSettled: commitSelection,
  });

  const hasRestoredRef = useRef(false);
  useEffect(() => {
    if (!planets.length || hasRestoredRef.current) return;
    hasRestoredRef.current = true;

    syncToIndex(initialIndex);
    commitSelection(initialIndex);

    const timer = setTimeout(() => {
      listRef.current?.scrollToOffset({
        offset: initialIndex * ITEM_HEIGHT,
        animated: false,
      });
    }, 20);

    return () => clearTimeout(timer);
  }, [planets, initialIndex, syncToIndex, commitSelection]);

  // The title follows the wheel frame by frame on the UI thread, blending
  // between neighbouring planet colours instead of jumping when state commits.
  const accentStops = useMemo(
    () => ({
      input: planets.map((_, i) => i * ITEM_HEIGHT),
      output: planets.map((p) => p.accentColor),
    }),
    [planets]
  );

  const titleColorStyle = useAnimatedStyle(() => {
    const { input, output } = accentStops;
    if (output.length < 2) return { color: output[0] ?? COLORS.primary };
    return { color: interpolateColor(scrollY.value, input, output) };
  });

  const handlePlanetPress = useCallback(
    (planetId: string) => {
      haptics.tap();
      setLastSelectedPlanetId(planetId);
      router.push(`/planet/${planetId}`);
    },
    [router, setLastSelectedPlanetId]
  );

  const renderItem = useCallback<ListRenderItem<Planet>>(
    ({ item, index }) => (
      <PlanetWheelItem
        planet={item}
        index={index}
        scrollY={scrollY}
        floatPhase={floatPhase}
        onPress={handlePlanetPress}
      />
    ),
    [scrollY, floatPhase, handlePlanetPress]
  );

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={activeAccent} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StarFieldOverlay />

      <Animated.View style={styles.header} entering={ENTERING.header}>
        <Text style={styles.subtitle}>SISTEMA SOLAR</Text>
        <Animated.Text style={[styles.title, titleColorStyle]}>PLANETAS</Animated.Text>
      </Animated.View>

      <Animated.View style={styles.list} entering={ENTERING.content}>
        <Animated.FlatList
          ref={listRef}
          data={planets}
          keyExtractor={keyExtractor}
          showsVerticalScrollIndicator={false}
          snapToInterval={ITEM_HEIGHT}
          decelerationRate="fast"
          onScroll={onScroll}
          scrollEventThrottle={16}
          initialScrollIndex={initialIndex}
          getItemLayout={getItemLayout}
          style={styles.list}
          contentContainerStyle={LIST_CONTENT_STYLE}
          renderItem={renderItem}
        />
      </Animated.View>
    </View>
  );
};
