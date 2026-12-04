import { useCallback, useEffect, useRef } from 'react';
import {
  useAnimatedScrollHandler,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';
import { TIMINGS } from '@/shared/animations/transitions';
import { haptics } from '@/shared/feedback/haptics';

const SETTLE_DELAY_MS = 160;

interface Params {
  itemCount: number;
  itemHeight: number;
  initialIndex: number;
  onSelectionSettled: (index: number) => void;
}

/**
 * Drives the planet wheel entirely on the UI thread. The active index is
 * tracked in a shared value and only reported to JS once the wheel settles,
 * so fast flings never trigger React renders or persisted store writes.
 */
export const usePlanetWheelSelection = ({
  itemCount,
  itemHeight,
  initialIndex,
  onSelectionSettled,
}: Params) => {
  const scrollY = useSharedValue(initialIndex * itemHeight);
  const activeIndex = useSharedValue(initialIndex);
  const floatPhase = useSharedValue(0);

  const onSettledRef = useRef(onSelectionSettled);
  const settleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    onSettledRef.current = onSelectionSettled;
  }, [onSelectionSettled]);

  useEffect(() => {
    floatPhase.value = withRepeat(withTiming(1, TIMINGS.float), -1, true);
    return () => {
      if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    };
  }, [floatPhase]);

  // Runs once per planet crossed (not per frame): a selection tick right
  // away, and the store commit once the wheel comes to rest.
  const handleIndexChange = useCallback((index: number) => {
    haptics.selection();
    if (settleTimerRef.current) clearTimeout(settleTimerRef.current);
    settleTimerRef.current = setTimeout(() => {
      settleTimerRef.current = null;
      onSettledRef.current(index);
    }, SETTLE_DELAY_MS);
  }, []);

  const syncToIndex = useCallback(
    (index: number) => {
      scrollY.value = index * itemHeight;
      activeIndex.value = index;
    },
    [scrollY, activeIndex, itemHeight]
  );

  const maxIndex = Math.max(itemCount - 1, 0);

  const onScroll = useAnimatedScrollHandler(
    {
      onScroll: (event) => {
        scrollY.value = event.contentOffset.y;
        const index = Math.min(
          Math.max(Math.round(event.contentOffset.y / itemHeight), 0),
          maxIndex
        );
        if (index !== activeIndex.value) {
          activeIndex.value = index;
          scheduleOnRN(handleIndexChange, index);
        }
      },
    },
    [maxIndex, itemHeight, handleIndexChange]
  );

  return { scrollY, floatPhase, onScroll, syncToIndex };
};
