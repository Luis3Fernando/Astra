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
  /**
   * How much the element moves on top of the page scroll. Higher values arrive
   * later and leave sooner, so mixing depths in one page creates a cascade.
   * Negative values make the element lag behind, as if it were far away.
   */
  depth?: number;
  /** Scale lost at the page edges (0.1 → 90% size when off-centre). */
  shrink?: number;
  /** Degrees of rotation at the page edges. */
  rotate?: number;
  fade?: boolean;
}

/**
 * Scroll-linked reveal for an element on a full-height page of a paged
 * scroll view. Runs entirely on the UI thread, so it follows the finger.
 */
export const useScrollReveal = (
  scrollY: SharedValue<number>,
  pageIndex: number,
  { depth = 1, shrink = 0, rotate = 0, fade = true }: ScrollRevealOptions = {}
) =>
  useAnimatedStyle(() => {
    // -1 while the page is entering from below, 0 when centred, 1 once it has left above.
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
