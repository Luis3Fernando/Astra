import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import Animated, { Easing, FadeInUp, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useLoopingValue } from '@/shared/animations/useLoopingValue';

const { width } = Dimensions.get('window');
const HEIGHT = 460;
const CENTER_X = width / 2;
const STAR_Y = 70;
const GLOW_RADIUS = 45;
const GLOW_SIZE = GLOW_RADIUS * 2;

const DISTANT_STARS = [
  { x: -55, y: 45, r: 0.9, opacity: 0.6 },
  { x: -30, y: 28, r: 1.2, opacity: 0.8 },
  { x: -18, y: 52, r: 0.7, opacity: 0.5 },
  { x: 24, y: 32, r: 1.1, opacity: 0.75 },
  { x: 48, y: 50, r: 0.8, opacity: 0.55 },
  { x: 65, y: 26, r: 1.3, opacity: 0.85 },
  { x: -75, y: 75, r: 0.8, opacity: 0.4 },
  { x: 80, y: 70, r: 1, opacity: 0.6 },
] as const;

const HORIZON_CURVE = `M -60 130 Q ${CENTER_X} 30 ${width + 60} 130`;
const HORIZON_SHAPE = `${HORIZON_CURVE} L ${width + 60} ${HEIGHT} L -60 ${HEIGHT} Z`;

const GLOW_PULSE = { duration: 3200, easing: Easing.inOut(Easing.sin) };
const HORIZON_ENTRANCE = FadeInUp.duration(1100).delay(200).easing(Easing.out(Easing.cubic));

export const SpaceHorizon = () => {
  const pulse = useLoopingValue(GLOW_PULSE, true);

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.7 + pulse.value * 0.3,
    transform: [{ scale: 0.92 + pulse.value * 0.16 }],
  }));

  return (
    <Animated.View style={styles.container} entering={HORIZON_ENTRANCE} pointerEvents="none">
      <Animated.View style={[styles.glow, glowStyle]}>
        <Svg width={GLOW_SIZE} height={GLOW_SIZE}>
          <Defs>
            <RadialGradient id="starGlow" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <Stop offset="20%" stopColor="#FFD8A8" stopOpacity="0.6" />
              <Stop offset="50%" stopColor={COLORS.primary} stopOpacity="0.15" />
              <Stop offset="100%" stopColor={COLORS.background} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={GLOW_RADIUS} cy={GLOW_RADIUS} r={GLOW_RADIUS} fill="url(#starGlow)" />
        </Svg>
      </Animated.View>
      <Svg width={width} height={HEIGHT}>
        <Defs>
          <LinearGradient id="marsAtmosphere" x1="50%" y1="0%" x2="50%" y2="100%">
            <Stop offset="0%" stopColor="#E0551E" stopOpacity="1" />
            <Stop offset="15%" stopColor="#8A2308" stopOpacity="1" />
            <Stop offset="35%" stopColor="#2A0B06" stopOpacity="1" />
            <Stop offset="55%" stopColor={COLORS.background} stopOpacity="1" />
            <Stop offset="100%" stopColor={COLORS.background} stopOpacity="1" />
          </LinearGradient>
          <LinearGradient id="marsRim" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#FFA67A" stopOpacity="0.8" />
            <Stop offset="100%" stopColor={COLORS.background} stopOpacity="0" />
          </LinearGradient>
        </Defs>
        {DISTANT_STARS.map((star) => (
          <Circle
            key={`${star.x}-${star.y}`}
            cx={CENTER_X + star.x}
            cy={star.y}
            r={star.r}
            fill={COLORS.textPrimary}
            opacity={star.opacity}
          />
        ))}
        <Circle cx={CENTER_X} cy={STAR_Y} r={3.5} fill={COLORS.textPrimary} />
        <Path d={HORIZON_SHAPE} fill="url(#marsAtmosphere)" />
        <Path d={HORIZON_CURVE} stroke="url(#marsRim)" strokeWidth="2" fill="none" />
      </Svg>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width,
    height: HEIGHT,
  },
  glow: {
    position: 'absolute',
    top: STAR_Y - GLOW_RADIUS,
    left: CENTER_X - GLOW_RADIUS,
    width: GLOW_SIZE,
    height: GLOW_SIZE,
  },
});
