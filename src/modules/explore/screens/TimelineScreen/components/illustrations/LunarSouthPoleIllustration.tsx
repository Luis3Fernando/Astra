import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { LowSunGlow } from './LowSunGlow';
import { MoonSurface } from './MoonSurface';

const VIEWBOX = 64;
const DEEP_CRATER_COLOR = '#16181E';
const ROVER_BOX = { left: -4, top: -6, width: 8, height: 8 } as const;
const DRIVE_TIMING = { duration: 7000, easing: Easing.linear };
const DRIVE_STEPS = [0, 0.08, 0.35, 0.85, 1];
const DRIVE_X = [28, 28, 35, 47, 48];
const DRIVE_Y = [39.3, 39.3, 44.3, 44.3, 44.3];
const DRIVE_OPACITY = [0, 1, 1, 1, 0];
const TILT_STEPS = [0, 0.33, 0.37, 1];
const RAMP_ANGLE = (Math.atan2(5, 7) * 180) / Math.PI;
const TILT_DEGREES = [RAMP_ANGLE, RAMP_ANGLE, 0, 0];

const GROUND_PATH = 'M 0 42 Q 20 39 36 41.5 T 64 40.5 L 64 64 L 0 64 Z';

const CRATERS = [
  { cx: 10, cy: 54, rx: 3.6, ry: 1.2 },
  { cx: 26, cy: 59, rx: 3, ry: 1 },
] as const;

const LONG_SHADOWS = [
  'M 10 45.4 L 30 45.4 L 54 47.2 L 24 47.2 Z',
  'M 4 50.6 L 14 50.6 L 30 51.6 L 12 51.6 Z',
] as const;

const LEGS = [
  { x1: 14.5, y1: 39, x2: 10.5, y2: 45 },
  { x1: 25.5, y1: 39, x2: 29.5, y2: 45 },
] as const;

const STARS = [
  { x: 40, y: 10, r: 0.6 },
  { x: 52, y: 20, r: 0.5 },
  { x: 24, y: 14, r: 0.5 },
  { x: 58, y: 32, r: 0.4 },
] as const;

const ROVER_WHEELS = [-2, 0, 2] as const;

const VikramLander = ({ color }: Pick<IllustrationProps, 'color'>) => (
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
    <Line x1={27} y1={39.6} x2={35} y2={45} stroke={ILLUSTRATION_PALETTE.metalDark} strokeWidth={0.8} strokeLinecap="round" />
    <Rect x={13} y={32.5} width={14} height={7.5} rx={0.6} fill={ILLUSTRATION_PALETTE.gold} />
    <Rect x={13} y={36.4} width={14} height={3.6} fill={ILLUSTRATION_PALETTE.goldShade} />
    <Rect x={14.5} y={33.4} width={5} height={2.6} fill={ILLUSTRATION_PALETTE.solarPanel} />
    <Rect x={12} y={31.4} width={16} height={1.2} rx={0.3} fill={ILLUSTRATION_PALETTE.metal} />
    <Line x1={23.5} y1={31.4} x2={23.5} y2={28.6} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.5} />
    <Ellipse cx={23.5} cy={28.2} rx={1.8} ry={0.7} fill={ILLUSTRATION_PALETTE.dish} />
    <Circle cx={16} cy={30.8} r={0.5} fill={color} />
  </>
);

const PragyanRover = () => (
  <Svg
    width="100%"
    height="100%"
    viewBox={`${ROVER_BOX.left} ${ROVER_BOX.top} ${ROVER_BOX.width} ${ROVER_BOX.height}`}
  >
    <Path d="M -2.4 -2 L 1.6 -2 L 2.8 -5 Z" fill={ILLUSTRATION_PALETTE.solarPanel} />
    <Line x1={-1.6} y1={-2} x2={-1.6} y2={-3.4} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.3} />
    <Rect x={-2.3} y={-4} width={1.4} height={0.7} rx={0.2} fill={ILLUSTRATION_PALETTE.metal} />
    <Rect x={-2.6} y={-2.2} width={5.2} height={1.6} rx={0.3} fill={ILLUSTRATION_PALETTE.gold} />
    {ROVER_WHEELS.map((x) => (
      <Circle key={x} cx={x} cy={-0.6} r={0.75} fill={ILLUSTRATION_PALETTE.engine} />
    ))}
  </Svg>
);

export const LunarSouthPoleIllustration = ({ size, color }: IllustrationProps) => {
  const drive = useActiveLoop(DRIVE_TIMING);
  const unit = size / VIEWBOX;
  const roverWidth = ROVER_BOX.width * unit;
  const roverHeight = ROVER_BOX.height * unit;
  const roverOrigin = [-ROVER_BOX.left * unit, -ROVER_BOX.top * unit, 0];

  const roverStyle = useAnimatedStyle(() => ({
    opacity: interpolate(drive.value, DRIVE_STEPS, DRIVE_OPACITY),
    transform: [
      { translateX: (interpolate(drive.value, DRIVE_STEPS, DRIVE_X) + ROVER_BOX.left) * unit },
      { translateY: (interpolate(drive.value, DRIVE_STEPS, DRIVE_Y) + ROVER_BOX.top) * unit },
      { rotate: `${interpolate(drive.value, TILT_STEPS, TILT_DEGREES)}deg` },
    ],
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
        <LowSunGlow cx={1} cy={40} r={11} />
        <MoonSurface groundPath={GROUND_PATH} craters={CRATERS} />
        <Ellipse cx={46} cy={55} rx={8} ry={2.6} fill={DEEP_CRATER_COLOR} opacity={0.9} />
        <Path
          d="M 50 52.6 Q 54.6 53.6 54 55.2"
          stroke={ILLUSTRATION_PALETTE.moonGroundLight}
          strokeWidth={0.6}
          strokeLinecap="round"
          fill="none"
          opacity={0.8}
        />
        {LONG_SHADOWS.map((path) => (
          <Path key={path} d={path} fill={ILLUSTRATION_PALETTE.lunarShadow} opacity={0.35} />
        ))}
        <VikramLander color={color} />
      </Svg>
      <Animated.View
        style={[
          styles.rover,
          { width: roverWidth, height: roverHeight, transformOrigin: roverOrigin },
          roverStyle,
        ]}
      >
        <PragyanRover />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
  rover: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
