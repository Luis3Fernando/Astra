import { useCallback, useEffect, useMemo, useState } from 'react';
import { Dimensions, type LayoutChangeEvent } from 'react-native';
import Animated, {
  useAnimatedReaction,
  useAnimatedRef,
  useAnimatedScrollHandler,
  useSharedValue,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import type { TimelineSection } from './useTimelineEntries';

const ACTIVE_SECTION_THRESHOLD = 140;
const SCROLL_TARGET_MARGIN = 12;
const BOTTOM_TOLERANCE = 4;

export type RowOffsets = Record<string, number>;

export const useTimelineScroll = (sections: TimelineSection[]) => {
  const scrollRef = useAnimatedRef<Animated.ScrollView>();
  const scrollY = useSharedValue(0);
  const viewportHeight = useSharedValue(Dimensions.get('window').height);
  const contentHeight = useSharedValue(0);
  const sectionStarts = useSharedValue<number[]>([]);
  const [rowOffsets, setRowOffsets] = useState<RowOffsets>({});
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);

  const registerRow = useCallback((key: string, y: number) => {
    setRowOffsets((current) => (current[key] === y ? current : { ...current, [key]: y }));
  }, []);

  const starts = useMemo(
    () => sections.map((section) => rowOffsets[section.entryKey] ?? Number.MAX_SAFE_INTEGER),
    [rowOffsets, sections]
  );

  useEffect(() => {
    sectionStarts.value = starts;
  }, [sectionStarts, starts]);

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const onViewportLayout = useCallback(
    (event: LayoutChangeEvent) => {
      viewportHeight.value = event.nativeEvent.layout.height;
    },
    [viewportHeight]
  );

  const onContentSizeChange = useCallback(
    (_width: number, height: number) => {
      contentHeight.value = height;
    },
    [contentHeight]
  );

  useAnimatedReaction(
    () => {
      const offsets = sectionStarts.value;
      if (offsets.length === 0) return 0;
      const maxScroll = contentHeight.value - viewportHeight.value;
      if (maxScroll > 0 && scrollY.value >= maxScroll - BOTTOM_TOLERANCE) {
        return offsets.length - 1;
      }
      const probe = scrollY.value + ACTIVE_SECTION_THRESHOLD;
      let index = 0;
      for (let i = 0; i < offsets.length; i += 1) {
        if (offsets[i] <= probe) index = i;
      }
      return index;
    },
    (index, previous) => {
      if (index !== previous) scheduleOnRN(setActiveSectionIndex, index);
    }
  );

  const scrollToSection = useCallback(
    (sectionKey: string) => {
      const section = sections.find((item) => item.key === sectionKey);
      const offset = section ? rowOffsets[section.entryKey] : undefined;
      if (offset === undefined) return;
      scrollRef.current?.scrollTo({ y: Math.max(offset - SCROLL_TARGET_MARGIN, 0), animated: true });
    },
    [rowOffsets, scrollRef, sections]
  );

  return {
    scrollRef,
    scrollY,
    viewportHeight,
    rowOffsets,
    registerRow,
    onScroll,
    onViewportLayout,
    onContentSizeChange,
    activeSectionKey: sections[activeSectionIndex]?.key ?? null,
    scrollToSection,
  };
};
