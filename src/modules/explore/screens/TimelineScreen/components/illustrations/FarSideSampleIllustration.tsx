import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { MoonSurface } from './MoonSurface';

const VIEWBOX = 64;
const FLAME_OUTER = '#FFB45C';
const FLAME_INNER = '#FFF1CC';
const ARM_SHOULDER = { x: 32, y: 40 } as const;
const NOZZLE_Y = 39.2;
const LIFT_HEIGHT = 20;
const MISSION_TIMING = { duration: 6400, easing: Easing.linear };
const FLICKER_TIMING = { duration: 140, easing: Easing.linear };
const TWINKLE_TIMING = { duration: 2600, easing: Easing.inOut(Easing.sin) };
const ARM_STEPS = [0, 0.15, 0.3, 0.4, 1];
const ARM_DEGREES = [-6, 8, 8, -6, -6];
const LIFT_STEPS = [0, 0.44, 0.9, 1];
const LIFT_PROGRESS = [0, 0, 1, 1];
const ASCENDER_STEPS = [0, 0.06, 0.8, 0.92, 1];
const ASCENDER_OPACITY = [0, 1, 1, 0, 0];
const FLAME_STEPS = [0, 0.42, 0.46, 0.86, 0.9, 1];
const FLAME_OPACITY = [0, 0, 1, 1, 0, 0];

const GROUND_PATH = 'M 0 44 Q 16 40.5 32 43 T 64 42 L 64 64 L 0 64 Z';

const CRATERS = [
  { cx: 8, cy: 52, rx: 3.4, ry: 1.1 },
  { cx: 22, cy: 58, rx: 4.2, ry: 1.4 },
  { cx: 44, cy: 54, rx: 2.6, ry: 0.9 },
  { cx: 54, cy: 49, rx: 3, ry: 1 },
  { cx: 38, cy: 61, rx: 3.2, ry: 1 },
  { cx: 14, cy: 47, rx: 1.8, ry: 0.6 },
] as const;

const LEGS = [
  { x1: 18, y1: 43, x2: 14, y2: 48 },
  { x1: 30, y1: 43, x2: 34, y2: 48 },
] as const;

const SOLAR_WING_X = [6, 33] as const;

const STARS = [
  { x: 12, y: 14, r: 0.7 },
  { x: 26, y: 8, r: 0.5 },
  { x: 44, y: 12, r: 0.7 },
  { x: 54, y: 24, r: 0.5 },
  { x: 8, y: 30, r: 0.5 },
  { x: 36, y: 20, r: 0.4 },
] as const;

const LanderBase = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <>
    {LEGS.map((leg) => (
      <G key={leg.x2}>
        <Line
          x1={leg.x1}
          y1={leg.y1}
          x2={leg.x2}
          y2={leg.y2}
          stroke={ILLUSTRATION_PALETTE.metalShade}
          strokeWidth={1}
          strokeLinecap="round"
        />
        <Ellipse cx={leg.x2} cy={leg.y2 + 0.3} rx={1.6} ry={0.6} fill={ILLUSTRATION_PALETTE.metalDeep} />
      </G>
    ))}
    {SOLAR_WING_X.map((x) => (
      <Rect key={x} x={x} y={39.2} width={9} height={2.2} fill={ILLUSTRATION_PALETTE.solarPanel} />
    ))}
    <Rect x={15.5} y={38.5} width={17} height={5.5} rx={0.6} fill={ILLUSTRATION_PALETTE.gold} />
    <Rect x={15.5} y={41.6} width={17} height={2.4} fill={ILLUSTRATION_PALETTE.goldShade} />
    <Circle cx={17.4} cy={40} r={0.5} fill={color} />
  </>
);

const SampleArm = () => (
  <>
    <Path
      d={`M ${ARM_SHOULDER.x} ${ARM_SHOULDER.y} L 37 37.5 L 40 45.2`}
      stroke={ILLUSTRATION_PALETTE.metalHighlight}
      strokeWidth={0.8}
      strokeLinejoin="round"
      fill="none"
    />
    <Circle cx={37} cy={37.5} r={0.6} fill={ILLUSTRATION_PALETTE.metalShade} />
    <Path d="M 38.6 45 L 41.6 45 L 41 46.6 L 39.2 46.6 Z" fill={ILLUSTRATION_PALETTE.metal} />
    <Ellipse cx={40.1} cy={45} rx={1.2} ry={0.4} fill={ILLUSTRATION_PALETTE.moonCrater} />
  </>
);

const AscentModule = () => (
  <>
    <Path d={`M 22.6 ${NOZZLE_Y - 1} L 25.4 ${NOZZLE_Y - 1} L 26 ${NOZZLE_Y} L 22 ${NOZZLE_Y} Z`} fill={ILLUSTRATION_PALETTE.metalDarkest} />
    <Rect x={19.5} y={32.5} width={9} height={5.8} rx={0.6} fill={ILLUSTRATION_PALETTE.metal} />
    <Rect x={19.5} y={36.2} width={9} height={2.1} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Rect x={17} y={33.4} width={2.5} height={3.2} fill={ILLUSTRATION_PALETTE.solarPanel} />
    <Rect x={28.5} y={33.4} width={2.5} height={3.2} fill={ILLUSTRATION_PALETTE.solarPanel} />
    <Line x1={26.5} y1={32.5} x2={27.5} y2={30.4} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.45} />
  </>
);

export const FarSideSampleIllustration = ({ size, color }: IllustrationProps) => {
  const mission = useActiveLoop(MISSION_TIMING);
  const flicker = useActiveLoop(FLICKER_TIMING, true);
  const twinkle = useActiveLoop(TWINKLE_TIMING, true);
  const unit = size / VIEWBOX;
  const liftDistance = LIFT_HEIGHT * unit;
  const armOrigin = [ARM_SHOULDER.x * unit, ARM_SHOULDER.y * unit, 0];
  const flameOrigin = [24 * unit, NOZZLE_Y * unit, 0];

  const armStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${interpolate(mission.value, ARM_STEPS, ARM_DEGREES)}deg` }],
  }));

  const ascenderStyle = useAnimatedStyle(() => {
    const lift = interpolate(mission.value, LIFT_STEPS, LIFT_PROGRESS);
    return {
      opacity: interpolate(mission.value, ASCENDER_STEPS, ASCENDER_OPACITY),
      transform: [{ translateY: -lift * lift * liftDistance }],
    };
  });

  const flameStyle = useAnimatedStyle(() => ({
    opacity: interpolate(mission.value, FLAME_STEPS, FLAME_OPACITY),
    transform: [{ scaleY: 0.75 + flicker.value * 0.35 }],
  }));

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
      <Animated.View style={[StyleSheet.absoluteFill, starsStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          {STARS.map((star) => (
            <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} />
          ))}
        </Svg>
      </Animated.View>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <MoonSurface groundPath={GROUND_PATH} craters={CRATERS} />
        <LanderBase color={color} />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: armOrigin }, armStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <SampleArm />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, ascenderStyle]}>
        <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: flameOrigin }, flameStyle]}>
          <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
            <Path d={`M 22.2 ${NOZZLE_Y} Q 24 ${NOZZLE_Y + 7} 25.8 ${NOZZLE_Y} Z`} fill={FLAME_OUTER} />
            <Path d={`M 23.1 ${NOZZLE_Y} Q 24 ${NOZZLE_Y + 4} 24.9 ${NOZZLE_Y} Z`} fill={FLAME_INNER} />
          </Svg>
        </Animated.View>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
          <AscentModule />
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
