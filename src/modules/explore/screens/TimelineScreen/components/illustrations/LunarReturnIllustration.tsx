import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { LowSunGlow } from './LowSunGlow';
import { MoonSurface } from './MoonSurface';

const VIEWBOX = 64;
const SUIT_COLOR = '#F2F3F6';
const VISOR_COLOR = '#E0B25A';
const WAVE_TIMING = { duration: 700, easing: Easing.inOut(Easing.sin) };
const WAVE_DEGREES = 18;
const SHOULDER = { x: 2, y: -8 } as const;
const WAVING_ASTRONAUT = { x: 20, y: 47, scale: 1.2 } as const;
const STANDING_ASTRONAUT = { x: 30, y: 46.4, scale: 1.1 } as const;

const GROUND_PATH = 'M 0 43 Q 18 40 34 42.5 T 64 41.5 L 64 64 L 0 64 Z';

const CRATERS = [
  { cx: 10, cy: 56, rx: 3.6, ry: 1.2 },
  { cx: 40, cy: 59, rx: 4, ry: 1.3 },
] as const;

const LONG_SHADOWS = [
  'M 18.5 47.4 L 21.5 47.4 L 33 48.4 L 30 48.4 Z',
  'M 28.6 46.8 L 31.4 46.8 L 42 47.7 L 39 47.7 Z',
  'M 44 46.8 L 52 46.8 L 66 48.6 L 58 48.6 Z',
] as const;

const LANDER_LEGS = [
  { x1: 44.5, x2: 42 },
  { x1: 51.5, x2: 54 },
] as const;

const LANDER_WINDOWS = [45.6, 47.4, 49.2] as const;

const STARS = [
  { x: 30, y: 10, r: 0.6 },
  { x: 38, y: 22, r: 0.5 },
  { x: 24, y: 28, r: 0.4 },
  { x: 58, y: 30, r: 0.5 },
] as const;

const astronautTransform = (astronaut: { x: number; y: number; scale: number }) =>
  `translate(${astronaut.x} ${astronaut.y}) scale(${astronaut.scale})`;

interface AstronautProps extends Pick<IllustrationProps, 'color'> {
  transform: string;
  hasRestingRightArm: boolean;
}

const Astronaut = ({ transform, color, hasRestingRightArm }: AstronautProps) => (
  <G transform={transform}>
    <Rect x={-2.6} y={-9.2} width={5.2} height={4.4} rx={0.6} fill={ILLUSTRATION_PALETTE.metalShade} />
    <Rect x={-1.7} y={-4.2} width={1.4} height={4.2} rx={0.5} fill={SUIT_COLOR} />
    <Rect x={0.3} y={-4.2} width={1.4} height={4.2} rx={0.5} fill={SUIT_COLOR} />
    <Rect x={-2} y={-9} width={4} height={5.2} rx={0.8} fill={SUIT_COLOR} />
    <Rect x={-2} y={-6.6} width={4} height={0.6} fill={color} />
    <Line x1={-2} y1={-8} x2={-3} y2={-4.6} stroke={SUIT_COLOR} strokeWidth={1.1} strokeLinecap="round" />
    {hasRestingRightArm && (
      <Line x1={SHOULDER.x} y1={SHOULDER.y} x2={3} y2={-4.6} stroke={SUIT_COLOR} strokeWidth={1.1} strokeLinecap="round" />
    )}
    <Circle cx={0} cy={-11} r={2.2} fill={SUIT_COLOR} />
    <Ellipse cx={0} cy={-10.8} rx={1.5} ry={1.1} fill={VISOR_COLOR} />
  </G>
);

const TallLander = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <>
    {LANDER_LEGS.map((leg) => (
      <Line
        key={leg.x2}
        x1={leg.x1}
        y1={43}
        x2={leg.x2}
        y2={46.6}
        stroke={ILLUSTRATION_PALETTE.metalShade}
        strokeWidth={0.9}
        strokeLinecap="round"
      />
    ))}
    <Rect x={44.5} y={18} width={7} height={27} rx={1} fill={ILLUSTRATION_PALETTE.metalHighlight} />
    <Rect x={49.4} y={18} width={2.1} height={27} fill={ILLUSTRATION_PALETTE.metalShade} />
    <Path d="M 44.5 18.4 Q 48 9.5 51.5 18.4 Z" fill={ILLUSTRATION_PALETTE.metalHighlight} />
    {LANDER_WINDOWS.map((x) => (
      <Rect key={x} x={x} y={21} width={1.1} height={0.8} rx={0.2} fill={ILLUSTRATION_PALETTE.window} />
    ))}
    <Rect x={44.5} y={38.5} width={7} height={1.2} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Circle cx={48} cy={15} r={0.5} fill={color} />
  </>
);

export const LunarReturnIllustration = ({ size, color }: IllustrationProps) => {
  const wave = useActiveLoop(WAVE_TIMING, true);
  const unit = size / VIEWBOX;
  const shoulderOrigin = [
    (WAVING_ASTRONAUT.x + SHOULDER.x * WAVING_ASTRONAUT.scale) * unit,
    (WAVING_ASTRONAUT.y + SHOULDER.y * WAVING_ASTRONAUT.scale) * unit,
    0,
  ];

  const armStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${(wave.value - 0.5) * 2 * WAVE_DEGREES}deg` }],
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
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.55} />
        ))}
        <Circle cx={14} cy={20} r={3.6} fill={COLORS.planets.earth} />
        <Ellipse cx={13.2} cy={19.2} rx={1.5} ry={1} fill={ILLUSTRATION_PALETTE.land} opacity={0.85} />
        <LowSunGlow cx={1} cy={41} r={11} />
        <MoonSurface groundPath={GROUND_PATH} craters={CRATERS} />
        {LONG_SHADOWS.map((path) => (
          <Path key={path} d={path} fill={ILLUSTRATION_PALETTE.lunarShadow} opacity={0.35} />
        ))}
        <TallLander color={color} />
        <Astronaut transform={astronautTransform(STANDING_ASTRONAUT)} color={color} hasRestingRightArm />
        <Astronaut transform={astronautTransform(WAVING_ASTRONAUT)} color={color} hasRestingRightArm={false} />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: shoulderOrigin }, armStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={astronautTransform(WAVING_ASTRONAUT)}>
            <Line x1={SHOULDER.x} y1={SHOULDER.y} x2={3.8} y2={-11.6} stroke={SUIT_COLOR} strokeWidth={1.1} strokeLinecap="round" />
            <Circle cx={3.9} cy={-11.9} r={0.7} fill={SUIT_COLOR} />
          </G>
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
