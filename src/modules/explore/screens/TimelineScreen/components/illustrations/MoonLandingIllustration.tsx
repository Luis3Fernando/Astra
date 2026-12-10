import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, Line, Path, Rect } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { MoonSurface } from './MoonSurface';

const VIEWBOX = 64;
const TWINKLE_TIMING = { duration: 2200, easing: Easing.inOut(Easing.sin) };
const FLOAT_TIMING = { duration: 3600, easing: Easing.inOut(Easing.sin) };

const GROUND_PATH = 'M 0 46 Q 18 42 34 45 T 64 44 L 64 64 L 0 64 Z';

const STARS = [
  { x: 10, y: 12, r: 0.8 },
  { x: 22, y: 6, r: 0.6 },
  { x: 32, y: 16, r: 0.7 },
  { x: 58, y: 30, r: 0.6 },
  { x: 6, y: 28, r: 0.5 },
] as const;

const CRATERS = [
  { cx: 10, cy: 54, rx: 4, ry: 1.4 },
  { cx: 50, cy: 57, rx: 5, ry: 1.6 },
  { cx: 28, cy: 60, rx: 3, ry: 1 },
] as const;

const LEGS = [
  { x1: 20, y1: 38, x2: 15, y2: 46 },
  { x1: 30, y1: 38, x2: 35, y2: 46 },
] as const;

const FOOTPRINTS = [
  { cx: 37, cy: 49, rotation: -15 },
  { cx: 40, cy: 50.5, rotation: 10 },
  { cx: 43, cy: 49, rotation: -15 },
] as const;

export const MoonLandingIllustration = ({ size, color }: IllustrationProps) => {
  const twinkle = useActiveLoop(TWINKLE_TIMING, true);
  const float = useActiveLoop(FLOAT_TIMING, true);

  const starsStyle = useAnimatedStyle(() => ({
    opacity: 0.35 + twinkle.value * 0.65,
  }));

  const earthStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (float.value - 0.5) * 2.5 }],
  }));

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Animated.View style={[StyleSheet.absoluteFill, starsStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          {STARS.map((star) => (
            <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} />
          ))}
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, earthStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Circle cx={47} cy={15} r={6} fill={COLORS.planets.earth} />
          <Ellipse cx={45.5} cy={13.5} rx={2.4} ry={1.6} fill={ILLUSTRATION_PALETTE.land} opacity={0.85} />
          <Path d="M 47 9 A 6 6 0 0 1 47 21 A 3.5 6 0 0 0 47 9 Z" fill={COLORS.background} opacity={0.45} />
        </Svg>
      </Animated.View>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <MoonSurface groundPath={GROUND_PATH} craters={CRATERS} />
        {FOOTPRINTS.map((print) => (
          <Ellipse
            key={`${print.cx}-${print.cy}`}
            cx={print.cx}
            cy={print.cy}
            rx={0.9}
            ry={0.5}
            fill="#3F424B"
            transform={`rotate(${print.rotation} ${print.cx} ${print.cy})`}
          />
        ))}
        {LEGS.map((leg) => (
          <Line
            key={leg.x2}
            x1={leg.x1}
            y1={leg.y1}
            x2={leg.x2}
            y2={leg.y2}
            stroke={ILLUSTRATION_PALETTE.metalShade}
            strokeWidth={1.2}
            strokeLinecap="round"
          />
        ))}
        <Ellipse cx={15} cy={46.4} rx={2} ry={0.7} fill={ILLUSTRATION_PALETTE.metalDeep} />
        <Ellipse cx={35} cy={46.4} rx={2} ry={0.7} fill={ILLUSTRATION_PALETTE.metalDeep} />
        <Rect x={18} y={33} width={14} height={7} rx={0.8} fill={ILLUSTRATION_PALETTE.gold} />
        <Line x1={22.5} y1={33} x2={22.5} y2={40} stroke={ILLUSTRATION_PALETTE.goldShade} strokeWidth={0.6} />
        <Line x1={27.5} y1={33} x2={27.5} y2={40} stroke={ILLUSTRATION_PALETTE.goldShade} strokeWidth={0.6} />
        <Path d="M 19.5 33 L 20.5 27.5 L 24.5 24.5 L 29 25.5 L 31 29 L 30.5 33 Z" fill={ILLUSTRATION_PALETTE.metal} />
        <Path d="M 22 28.5 L 24.5 26.5 L 25 29.5 Z" fill={ILLUSTRATION_PALETTE.window} />
        <Line x1={28} y1={25.5} x2={30} y2={21} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.7} strokeLinecap="round" />
        <Line x1={46} y1={47} x2={46} y2={31} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.9} strokeLinecap="round" />
        <Line x1={46} y1={31.4} x2={55} y2={31.4} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.7} strokeLinecap="round" />
        <Rect x={46.3} y={31.4} width={8.7} height={5.6} fill={color} />
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
});
