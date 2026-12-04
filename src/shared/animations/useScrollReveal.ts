import { Dimensions } from 'react-native';
import {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

const { height: PAGE_HEIGHT } = Dimensions.get('window');
const BASE_TRAVEL = 56;

export interface ScrollRevealOptions {
  depth?: number;
  shrink?: number;
  rotate?: number;
  fade?: boolean;
}

export const useScrollReveal = (
  scrollY: SharedValue<number>,
  pageIndex: number,
  { depth = 1, shrink = 0, rotate = 0, fade = true }: ScrollRevealOptions = {}
) =>
  useAnimatedStyle(() => {
    const progress = Math.min(Math.max((scrollY.value - pageIndex * PAGE_HEIGHT) / PAGE_HEIGHT, -1), 1);
    const travel = BASE_TRAVEL * depth;

    return {
      opacity: fade
        ? interpolate(progress, [-0.8, 0, 0.65], [0, 1, 0], Extrapolation.CLAMP)
        : 1,
      transform: [
        { translateY: interpolate(progress, [-1, 0, 1], [travel, 0, -travel * 0.6]) },
        { scale: interpolate(progress, [-1, 0, 1], [1 - shrink, 1, 1 - shrink]) },
        { rotate: `${interpolate(progress, [-1, 0, 1], [-rotate, 0, rotate])}deg` },
      ],
    };
  });
