import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { circleArcPath } from './illustration.geometry';

const VIEWBOX = 64;
const CENTER = { x: 32, y: 32 } as const;
const RING_RADIUS = 13;
const SHADOW_RADIUS = 9.5;
const RING_BRIGHT = '#FFE2A0';
const RING_MID = '#FF9A3C';
const RING_DEEP = '#B8461C';
const GLOW_COLOR = '#FF8A3D';
const SHADOW_COLOR = '#020205';
const PHOTON_RING_COLOR = '#FFF1CC';
const SPIN_TIMING = { duration: 20000, easing: Easing.linear };
const GLOW_TIMING = { duration: 3200, easing: Easing.inOut(Easing.sin) };

const RING_CLUMPS = [
  { start: 200, end: 250, width: 2.2, color: RING_BRIGHT, opacity: 0.9 },
  { start: 265, end: 300, width: 1.6, color: RING_BRIGHT, opacity: 0.7 },
  { start: 130, end: 170, width: 1.8, color: RING_MID, opacity: 0.6 },
  { start: 20, end: 60, width: 1.4, color: RING_DEEP, opacity: 0.7 },
] as const;

const STARS = [
  { x: 10, y: 22, r: 0.5 },
  { x: 54, y: 14, r: 0.6 },
  { x: 50, y: 54, r: 0.5 },
  { x: 14, y: 48, r: 0.4 },
] as const;

export const BlackHoleIllustration = ({ size, color }: IllustrationProps) => {
  const spin = useActiveLoop(SPIN_TIMING);
  const glow = useActiveLoop(GLOW_TIMING, true);

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value * 360}deg` }],
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.55 + glow.value * 0.45,
    transform: [{ scale: 0.96 + glow.value * 0.06 }],
  }));

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.5} />
        ))}
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, glowStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Defs>
            <RadialGradient id="blackHoleGlow" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="45%" stopColor={GLOW_COLOR} stopOpacity="0.45" />
              <Stop offset="100%" stopColor={GLOW_COLOR} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={CENTER.x} cy={CENTER.y} r={24} fill="url(#blackHoleGlow)" />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, ringStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Defs>
            <LinearGradient id="blackHoleRing" x1="0%" y1="100%" x2="100%" y2="0%">
              <Stop offset="0%" stopColor={RING_BRIGHT} stopOpacity="1" />
              <Stop offset="45%" stopColor={RING_MID} stopOpacity="1" />
              <Stop offset="100%" stopColor={RING_DEEP} stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Circle
            cx={CENTER.x}
            cy={CENTER.y}
            r={RING_RADIUS}
            stroke="url(#blackHoleRing)"
            strokeWidth={6}
            fill="none"
          />
          {RING_CLUMPS.map((clump) => (
            <Path
              key={clump.start}
              d={circleArcPath(CENTER, RING_RADIUS + 0.6, clump.start, clump.end)}
              stroke={clump.color}
              strokeOpacity={clump.opacity}
              strokeWidth={clump.width}
              strokeLinecap="round"
              fill="none"
            />
          ))}
        </Svg>
      </Animated.View>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Circle cx={CENTER.x} cy={CENTER.y} r={SHADOW_RADIUS} fill={SHADOW_COLOR} />
        <Circle
          cx={CENTER.x}
          cy={CENTER.y}
          r={SHADOW_RADIUS + 0.3}
          stroke={PHOTON_RING_COLOR}
          strokeOpacity={0.6}
          strokeWidth={0.5}
          fill="none"
        />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
});
