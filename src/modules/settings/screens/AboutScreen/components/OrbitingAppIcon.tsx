import React, { useEffect } from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { TIMINGS } from '@/shared/animations/transitions';

const ICON_SIZE = 92;
const INNER_ORBIT = 150;
const OUTER_ORBIT = 206;
const STAGE_SIZE = OUTER_ORBIT + 20;

interface Props {
  accentColor: string;
}

/** The app icon floating in its own little system, with two moons orbiting. */
export const OrbitingAppIcon = ({ accentColor }: Props) => {
  const innerTurn = useSharedValue(0);
  const outerTurn = useSharedValue(0);
  const float = useSharedValue(0);

  useEffect(() => {
    innerTurn.value = withRepeat(withTiming(1, { duration: 14000, easing: Easing.linear }), -1);
    outerTurn.value = withRepeat(withTiming(1, { duration: 26000, easing: Easing.linear }), -1);
    float.value = withRepeat(withTiming(1, TIMINGS.float), -1, true);
  }, [innerTurn, outerTurn, float]);

  const innerOrbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${innerTurn.value * 360}deg` }],
  }));

  const outerOrbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${-outerTurn.value * 360 + 140}deg` }],
  }));

  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (float.value - 0.5) * 6 }],
  }));

  return (
    <View style={styles.stage}>
      <View style={[styles.glow, styles.glowOuter, { backgroundColor: accentColor }]} />
      <View style={[styles.glow, styles.glowInner, { backgroundColor: accentColor }]} />

      <View style={[styles.ring, styles.outerRing]} />
      <View style={[styles.ring, styles.innerRing, { borderColor: `${accentColor}33` }]} />

      <Animated.View style={[styles.orbit, styles.outerRing, outerOrbitStyle]}>
        <View style={[styles.moon, styles.outerMoon]} />
      </Animated.View>
      <Animated.View style={[styles.orbit, styles.innerRing, innerOrbitStyle]}>
        <View style={[styles.moon, styles.innerMoon, { backgroundColor: accentColor }]} />
      </Animated.View>

      <Animated.View style={[styles.iconFrame, { borderColor: `${accentColor}55` }, iconStyle]}>
        <Image
          source={require('../../../../../../assets/icon.png')}
          style={styles.icon}
          resizeMode="cover"
        />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  stage: {
    width: STAGE_SIZE,
    height: STAGE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glow: {
    position: 'absolute',
  },
  glowOuter: {
    width: 190,
    height: 190,
    borderRadius: 95,
    opacity: 0.05,
  },
  glowInner: {
    width: 136,
    height: 136,
    borderRadius: 68,
    opacity: 0.08,
  },
  ring: {
    position: 'absolute',
    borderWidth: 1,
  },
  orbit: {
    position: 'absolute',
    alignItems: 'center',
  },
  innerRing: {
    width: INNER_ORBIT,
    height: INNER_ORBIT,
    borderRadius: INNER_ORBIT / 2,
  },
  outerRing: {
    width: OUTER_ORBIT,
    height: OUTER_ORBIT,
    borderRadius: OUTER_ORBIT / 2,
    borderColor: 'rgba(255, 255, 255, 0.05)',
  },
  moon: {
    position: 'absolute',
  },
  innerMoon: {
    top: -4,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  outerMoon: {
    top: -2.5,
    width: 5,
    height: 5,
    borderRadius: 2.5,
    backgroundColor: 'rgba(255, 255, 255, 0.7)',
  },
  iconFrame: {
    width: ICON_SIZE,
    height: ICON_SIZE,
    borderRadius: 26,
    borderWidth: 1,
    overflow: 'hidden',
    backgroundColor: 'rgba(15, 14, 20, 0.9)',
  },
  icon: {
    width: '100%',
    height: '100%',
  },
});
