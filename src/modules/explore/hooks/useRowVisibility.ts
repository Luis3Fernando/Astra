import { useState } from 'react';
import { useAnimatedReaction, type SharedValue } from 'react-native-reanimated';
import { scheduleOnRN } from 'react-native-worklets';

const VISIBILITY_MARGIN = 120;

export const useRowVisibility = (
  scrollY: SharedValue<number>,
  viewportHeight: SharedValue<number>,
  offsetY: number | undefined,
  height: number
) => {
  const [isVisible, setIsVisible] = useState(true);

  useAnimatedReaction(
    () => {
      if (offsetY === undefined || viewportHeight.value === 0) return true;
      const top = scrollY.value - VISIBILITY_MARGIN;
      const bottom = scrollY.value + viewportHeight.value + VISIBILITY_MARGIN;
      return offsetY + height > top && offsetY < bottom;
    },
    (visible, previous) => {
      if (visible !== previous) scheduleOnRN(setIsVisible, visible);
    },
    [offsetY, height]
  );

  return isVisible;
};
