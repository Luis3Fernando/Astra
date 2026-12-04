import {
  Easing,
  FadeIn,
  FadeInDown,
  FadeInUp,
  FadeOut,
  withDelay,
  withTiming,
  type EntryExitAnimationFunction,
  type WithSpringConfig,
  type WithTimingConfig,
} from 'react-native-reanimated';

export const SPRINGS = {
  press: { damping: 18, stiffness: 320, mass: 0.6 } satisfies WithSpringConfig,
} as const;

export const TIMINGS = {
  float: { duration: 2600, easing: Easing.inOut(Easing.sin) } satisfies WithTimingConfig,
} as const;

const PLANET_RISE_DELAY = 120;
const PLANET_RISE_DURATION = 1000;

/** The planet rises gently from the horizon while it fades in. */
const planetRise: EntryExitAnimationFunction = () => {
  'worklet';
  const rise = { duration: PLANET_RISE_DURATION, easing: Easing.out(Easing.cubic) };
  return {
    initialValues: { opacity: 0, transform: [{ translateY: 80 }, { scale: 0.92 }] },
    animations: {
      opacity: withDelay(PLANET_RISE_DELAY, withTiming(1, { duration: 600 })),
      transform: [
        { translateY: withDelay(PLANET_RISE_DELAY, withTiming(0, rise)) },
        { scale: withDelay(PLANET_RISE_DELAY, withTiming(1, rise)) },
      ],
    },
  };
};

export const ENTERING = {
  header: FadeInDown.duration(450).easing(Easing.out(Easing.cubic)),
  content: FadeIn.duration(500).delay(150),
  detailTitle: FadeInDown.duration(550).delay(80).easing(Easing.out(Easing.cubic)),
  detailCard: FadeInUp.duration(550).delay(320).easing(Easing.out(Easing.cubic)),
  planetRise,
  overlay: FadeIn.duration(220),
} as const;

/** Content blocks that settle into place one after another. */
export const staggeredEntrance = (order: number) =>
  FadeInDown.duration(520)
    .delay(120 + order * 90)
    .easing(Easing.out(Easing.cubic));

export const EXITING = {
  overlay: FadeOut.duration(380).easing(Easing.inOut(Easing.quad)),
} as const;
