import { Extrapolation, interpolate, useAnimatedStyle, type SharedValue } from 'react-native-reanimated';

const REVEAL_INSET = 40;
const REVEAL_DISTANCE = 160;
const REVEAL_TRAVEL = 28;

export const useRowReveal = (
  scrollY: SharedValue<number>,
  viewportHeight: SharedValue<number>,
  offsetY: number | undefined
) =>
  useAnimatedStyle(() => {
    if (offsetY === undefined) return { opacity: 1, transform: [{ translateY: 0 }] };
    const distanceIntoView = scrollY.value + viewportHeight.value - REVEAL_INSET - offsetY;
    const progress = interpolate(distanceIntoView, [0, REVEAL_DISTANCE], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: progress,
      transform: [{ translateY: (1 - progress) * REVEAL_TRAVEL }],
    };
  });
