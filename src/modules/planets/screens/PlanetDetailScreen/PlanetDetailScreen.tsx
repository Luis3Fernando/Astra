import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet, Dimensions, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Animated, {
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { COLORS } from '@/core/theme/colors';
import { useThemeStore, PlanetKey } from '@/core/state/useThemeStore';
import { Planet } from '@/core/types/planet.types';
import { haptics } from '@/shared/feedback/haptics';
import { usePlanetDetail } from '../../hooks/usePlanetDetail';
import { usePlanets } from '../../hooks/usePlanets';
import { DetailHeader } from './components/DetailHeader';
import { FirstDetailPage } from './pages/FirstDetailPage';
import { SecondDetailPage } from './pages/SecondDetailPage';
import { ThirdDetailPage } from './pages/ThirdDetailPage';
import { SpaceTransitionOverlay } from './components/SpaceTransitionOverlay';
import { DepthBackdrop } from './components/DepthBackdrop';
import { PageIndicator } from './components/PageIndicator';
import { useUserConfigStore } from '@/core/state/useUserConfigStore';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

// Hyperjump timeline: the planet is swapped under the opaque overlay once the
// rocket has left the screen, then the overlay fades out over the new planet.
const SWAP_PLANET_AT_MS = 1100;
const MIN_TRANSITION_MS = 1200;
const PAGE_COUNT = 3;

export const PlanetDetailScreen = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { planets } = usePlanets();
  const { planet, isLoading } = usePlanetDetail(id);

  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollY = useSharedValue(0);
  const [transitionTarget, setTransitionTarget] = useState<Planet | null>(null);
  const [hasMinTransitionElapsed, setHasMinTransitionElapsed] = useState(false);
  const transitionTimersRef = useRef<ReturnType<typeof setTimeout>[]>([]);
  const isTransitioning = transitionTarget !== null;

  const setPlanetTheme = useThemeStore((state) => state.setPlanetTheme);
  const setCustomAccent = useThemeStore((state) => state.setCustomAccent);
  const setLastSelectedPlanetId = useUserConfigStore((state) => state.setLastSelectedPlanetId);
  
  useEffect(() => {
  if (planet) {
      setLastSelectedPlanetId(planet.id);
      if (planet.id in COLORS.planets) {
        setPlanetTheme(planet.id as PlanetKey);
      } else {
        setCustomAccent(planet.accentColor);
      }
      scrollRef.current?.scrollTo({ y: 0, animated: false });
      scrollY.value = 0;
    }
  }, [planet, setPlanetTheme, setCustomAccent, setLastSelectedPlanetId, scrollRef, scrollY]);

  useEffect(() => {
    if (transitionTarget && hasMinTransitionElapsed && planet?.id === transitionTarget.id) {
      setTransitionTarget(null);
      haptics.tap();
    }
  }, [transitionTarget, hasMinTransitionElapsed, planet]);

  useEffect(() => {
    const timers = transitionTimersRef.current;
    return () => timers.forEach(clearTimeout);
  }, []);

  // Every scroll-linked animation on this screen reads this one value on the
  // UI thread; React never re-renders while the user scrolls.
  const handleScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  // A light tick each time the user moves into another section.
  const tickSectionChange = haptics.selection;
  useAnimatedReaction(
    () => Math.round(scrollY.value / SCREEN_HEIGHT),
    (page, previousPage) => {
      if (previousPage !== null && page !== previousPage) {
        scheduleOnRN(tickSectionChange);
      }
    }
  );

  const navigateToPlanetByIndex = (nextIndex: number) => {
    if (!planets.length || isTransitioning) return;
    const targetPlanet = planets[nextIndex];
    haptics.tap();
    setHasMinTransitionElapsed(false);
    setTransitionTarget(targetPlanet);

    // Updating the param keeps this screen mounted, so no Stack animation can
    // flash the previous planet; the content swaps while it is still covered.
    transitionTimersRef.current.push(
      setTimeout(() => router.setParams({ id: targetPlanet.id }), SWAP_PLANET_AT_MS),
      setTimeout(() => setHasMinTransitionElapsed(true), MIN_TRANSITION_MS)
    );
  };

  const handlePrevPlanet = () => {
    if (!planets.length || !planet) return;
    const currentIndex = planets.findIndex((p) => p.id === planet.id);
    const prevIndex = (currentIndex - 1 + planets.length) % planets.length;
    navigateToPlanetByIndex(prevIndex);
  };

  const handleNextPlanet = () => {
    if (!planets.length || !planet) return;
    const currentIndex = planets.findIndex((p) => p.id === planet.id);
    const nextIndex = (currentIndex + 1) % planets.length;
    navigateToPlanetByIndex(nextIndex);
  };

  const scrollToSecondPage = () => {
    scrollRef.current?.scrollTo({ y: SCREEN_HEIGHT, animated: true });
  };

  if (isLoading || !planet) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={planet?.accentColor || COLORS.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <DepthBackdrop scrollY={scrollY} accentColor={planet.accentColor} />

      {transitionTarget && (
        <SpaceTransitionOverlay
          accentColor={transitionTarget.accentColor}
          targetPlanetName={transitionTarget.name}
        />
      )}

      <DetailHeader
        onBack={() => router.back()}
        onPrev={handlePrevPlanet}
        onNext={handleNextPlanet}
        accentColor={planet.accentColor}
        title={planet.name.toUpperCase()}
        disabled={isTransitioning}
      />

      <Animated.ScrollView
        ref={scrollRef}
        pagingEnabled
        showsVerticalScrollIndicator={false}
        snapToInterval={SCREEN_HEIGHT}
        decelerationRate="fast"
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={styles.scrollArea}
      >
        {/* Keyed by planet so each arrival replays the entrance animations
            and no page state leaks from the previous planet. */}
        <FirstDetailPage
          key={`first-${planet.id}`}
          planet={planet}
          scrollY={scrollY}
          onNextPage={scrollToSecondPage}
        />
        <SecondDetailPage key={`second-${planet.id}`} planet={planet} scrollY={scrollY} />
        <ThirdDetailPage key={`third-${planet.id}`} planet={planet} scrollY={scrollY} />
      </Animated.ScrollView>

      <PageIndicator pageCount={PAGE_COUNT} scrollY={scrollY} accentColor={planet.accentColor} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: COLORS.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollArea: {
    flex: 1,
  },
});