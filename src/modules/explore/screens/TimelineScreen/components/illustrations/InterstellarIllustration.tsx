import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Line, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { VoyagerProbe } from './VoyagerProbe';

const VIEWBOX = 64;
const SUN = { cx: 9, cy: 55 } as const;
const SUN_CORE_COLOR = '#FFF3C4';
const SUN_GLOW_COLOR = '#FFD27A';
const DRIFT_TIMING = { duration: 7000, easing: Easing.linear };
const TWINKLE_TIMING = { duration: 2800, easing: Easing.inOut(Easing.sin) };
const DRIFT_DISTANCE = 6;
const DRIFT_FADE_STEPS = [0, 0.15, 0.82, 1];
const DRIFT_FADE_OPACITY = [0, 1, 1, 0];
const PROBE_TRANSFORM = 'translate(43 21) rotate(-30) scale(0.5)';

const SHELLS = [
  { r: 22, opacity: 0.25, width: 0.6, dash: '1.5 2' },
  { r: 33, opacity: 0.6, width: 0.9, dash: undefined },
] as const;

const TRAIL_DOTS = [
  { x: 31.5, y: 33 },
  { x: 34, y: 30.5 },
  { x: 36.5, y: 28 },
] as const;

const STATIC_STARS = [
  { x: 30, y: 8, r: 0.5 },
  { x: 56, y: 36, r: 0.6 },
  { x: 22, y: 20, r: 0.4 },
] as const;

const TWINKLING_STARS = [
  { x: 54, y: 12, r: 0.8 },
  { x: 14, y: 12, r: 0.6 },
  { x: 58, y: 50, r: 0.7 },
  { x: 40, y: 6, r: 0.5 },
] as const;

export const InterstellarIllustration = ({ size, color }: IllustrationProps) => {
  const drift = useActiveLoop(DRIFT_TIMING);
  const twinkle = useActiveLoop(TWINKLE_TIMING, true);
  const unit = size / VIEWBOX;

  const probeStyle = useAnimatedStyle(() => {
    const travel = drift.value * DRIFT_DISTANCE * unit;
    return {
      opacity: interpolate(drift.value, DRIFT_FADE_STEPS, DRIFT_FADE_OPACITY),
      transform: [{ translateX: travel }, { translateY: -travel }],
    };
  });

  const starsStyle = useAnimatedStyle(() => ({
    opacity: 0.35 + twinkle.value * 0.65,
  }));

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="distantSunGlow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor={SUN_GLOW_COLOR} stopOpacity="0.7" />
            <Stop offset="100%" stopColor={SUN_GLOW_COLOR} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        {STATIC_STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.5} />
        ))}
        {SHELLS.map((shell) => (
          <Circle
            key={shell.r}
            cx={SUN.cx}
            cy={SUN.cy}
            r={shell.r}
            stroke={color}
            strokeOpacity={shell.opacity}
            strokeWidth={shell.width}
            strokeDasharray={shell.dash}
            fill="none"
          />
        ))}
        <Circle cx={SUN.cx} cy={SUN.cy} r={8} fill="url(#distantSunGlow)" />
        <Circle cx={SUN.cx} cy={SUN.cy} r={2} fill={SUN_CORE_COLOR} />
        <Line x1={SUN.cx + 3} y1={SUN.cy} x2={SUN.cx + 5} y2={SUN.cy} stroke={SUN_CORE_COLOR} strokeWidth={0.4} opacity={0.6} />
        <Line x1={SUN.cx} y1={SUN.cy - 3} x2={SUN.cx} y2={SUN.cy - 5} stroke={SUN_CORE_COLOR} strokeWidth={0.4} opacity={0.6} />
        {TRAIL_DOTS.map((dot, index) => (
          <Circle key={dot.x} cx={dot.x} cy={dot.y} r={0.45} fill={COLORS.textPrimary} opacity={0.25 + index * 0.15} />
        ))}
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, starsStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          {TWINKLING_STARS.map((star) => (
            <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} />
          ))}
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, probeStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <VoyagerProbe transform={PROBE_TRANSFORM} />
        </Svg>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
});
