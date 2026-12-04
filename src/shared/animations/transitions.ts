import {
  Easing,
  FadeIn,
  FadeInDown,
  type WithSpringConfig,
  type WithTimingConfig,
} from 'react-native-reanimated';

export const SPRINGS = {
  press: { damping: 18, stiffness: 320, mass: 0.6 } satisfies WithSpringConfig,
} as const;

export const TIMINGS = {
  float: { duration: 2600, easing: Easing.inOut(Easing.sin) } satisfies WithTimingConfig,
} as const;

export const ENTERING = {
  header: FadeInDown.duration(450).easing(Easing.out(Easing.cubic)),
  content: FadeIn.duration(500).delay(150),
} as const;
