import React, { useCallback, useMemo } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SPACING } from '@/core/constants/layout.constants';
import { useThemeStore } from '@/core/state/useThemeStore';
import { ENTERING } from '@/shared/animations/transitions';
import { SpaceBackdrop } from '@/shared/components/space_backdrop/SpaceBackdrop';
import { haptics } from '@/shared/feedback/haptics';
import { useMilestones, type PlanetLink } from '../../hooks/useMilestones';
import {
  TODAY_ENTRY_KEY,
  useTimelineEntries,
  type TimelineEntry,
} from '../../hooks/useTimelineEntries';
import { useTimelineScroll, type RowOffsets } from '../../hooks/useTimelineScroll';
import { MilestoneRow } from './components/MilestoneRow';
import { TimelineIndex } from './components/TimelineIndex';
import { TimelineLine, type LineGeometry } from './components/TimelineLine';
import { TimelineNode } from './components/TimelineNode';
import { TimelineRow } from './components/TimelineRow';
import { TodayMarker } from './components/TodayMarker';
import { TIMELINE_COPY } from './TimelineScreen.data';
import { TIMELINE_LAYOUT, styles } from './TimelineScreen.styles';

const NO_PLANETS: PlanetLink[] = [];
const LOADER_DELAY = 150;

const computeLineGeometry = (entries: TimelineEntry[], offsets: RowOffsets): LineGeometry | null => {
  const first = offsets[entries[0]?.key];
  const today = offsets[TODAY_ENTRY_KEY];
  const last = offsets[entries[entries.length - 1]?.key];
  if (first === undefined || today === undefined || last === undefined) return null;
  return {
    top: first + TIMELINE_LAYOUT.nodeCenterY,
    solidHeight: today - first,
    dashedHeight: last - today,
  };
};

export const TimelineScreen = () => {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const accentColor = useThemeStore((state) => state.activeAccent);

  const { milestones, planetsById, isLoading } = useMilestones();
  const { entries, sections } = useTimelineEntries(milestones);
  const {
    scrollRef,
    scrollY,
    viewportHeight,
    rowOffsets,
    registerRow,
    onScroll,
    onViewportLayout,
    onContentSizeChange,
    activeSectionKey,
    scrollToSection,
  } = useTimelineScroll(sections);

  const planetLinksByMilestone = useMemo(
    () =>
      Object.fromEntries(
        milestones.map((milestone) => [
          milestone.id,
          milestone.planetIds.flatMap((planetId) => planetsById[planetId] ?? []),
        ])
      ) as Record<string, PlanetLink[]>,
    [milestones, planetsById]
  );

  const lineGeometry = useMemo(() => computeLineGeometry(entries, rowOffsets), [entries, rowOffsets]);

  const handleSectionSelect = useCallback(
    (sectionKey: string) => {
      haptics.selection();
      scrollToSection(sectionKey);
    },
    [scrollToSection]
  );

  const handlePlanetPress = useCallback(
    (planetId: string) => {
      haptics.tap();
      router.push(`/planet/${planetId}`);
    },
    [router]
  );

  const renderEntry = (entry: TimelineEntry) => {
    if (entry.kind === 'today') {
      return (
        <TimelineRow
          key={entry.key}
          rowKey={entry.key}
          offsetY={rowOffsets[entry.key]}
          scrollY={scrollY}
          viewportHeight={viewportHeight}
          onRowLayout={registerRow}
          node={<TimelineNode variant="today" color={accentColor} />}
        >
          <TodayMarker color={accentColor} />
        </TimelineRow>
      );
    }
    return (
      <MilestoneRow
        key={entry.key}
        milestone={entry.milestone}
        planets={planetLinksByMilestone[entry.key] ?? NO_PLANETS}
        offsetY={rowOffsets[entry.key]}
        scrollY={scrollY}
        viewportHeight={viewportHeight}
        onRowLayout={registerRow}
        onPlanetPress={handlePlanetPress}
      />
    );
  };

  return (
    <View style={styles.container}>
      <SpaceBackdrop />
      <Animated.View style={[styles.header, { paddingTop: insets.top + SPACING.md }]} entering={ENTERING.header}>
        <Text style={[styles.title, { color: accentColor }]}>{TIMELINE_COPY.title}</Text>
      </Animated.View>
      {isLoading ? (
        <Animated.View style={styles.loader} entering={FadeIn.delay(LOADER_DELAY)}>
          <ActivityIndicator color={accentColor} />
        </Animated.View>
      ) : (
        <View style={styles.body}>
          <Animated.ScrollView
            ref={scrollRef}
            onScroll={onScroll}
            scrollEventThrottle={16}
            onLayout={onViewportLayout}
            onContentSizeChange={onContentSizeChange}
            showsVerticalScrollIndicator={false}
          >
            <Animated.View style={styles.timeline} entering={ENTERING.content}>
              {lineGeometry && (
                <TimelineLine
                  geometry={lineGeometry}
                  color={accentColor}
                  scrollY={scrollY}
                  viewportHeight={viewportHeight}
                />
              )}
              {entries.map(renderEntry)}
            </Animated.View>
          </Animated.ScrollView>
          <TimelineIndex
            sections={sections}
            activeKey={activeSectionKey}
            accentColor={accentColor}
            onSelect={handleSectionSelect}
          />
        </View>
      )}
    </View>
  );
};
