import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { MarsSurface } from './MarsSurface';

const VIEWBOX = 64;
const DRIVE_TIMING = { duration: 7000, easing: Easing.linear };
const DRIVE_DISTANCE = 12;
const ROVER_START = 'translate(11 0)';
const DRIVE_FADE = [0, 0.12, 0.85, 1] as const;
const AIRBAG_COLOR = '#E8DCCB';

const TWIN_PEAKS_PATH = 'M 0 40 L 8 39.5 Q 14 31 20 38 Q 25 33.5 30 38.5 L 64 39 L 64 46 L 0 46 Z';

const ROCKS = [
  { cx: 8, cy: 56, rx: 2.6, ry: 1.4 },
  { cx: 22, cy: 60, rx: 2, ry: 1.1 },
  { cx: 56, cy: 55, rx: 3, ry: 1.6 },
  { cx: 40, cy: 60, rx: 1.8, ry: 1 },
] as const;

const AIRBAGS = [
  { cx: 30.5, cy: 46.8, rx: 3, ry: 1.6 },
  { cx: 55, cy: 46.8, rx: 3, ry: 1.6 },
  { cx: 43, cy: 49.2, rx: 4, ry: 1.4 },
  { cx: 37.5, cy: 41.6, rx: 2.4, ry: 1.2 },
  { cx: 48.5, cy: 41.6, rx: 2.4, ry: 1.2 },
] as const;

const PETALS = [
  { d: 'M 39 43 L 31 45.5 L 35 47.6 L 43 45.6 Z', opacity: 1 },
  { d: 'M 47 43 L 55 45.5 L 51 47.6 L 43 45.6 Z', opacity: 1 },
  { d: 'M 39 43 L 47 43 L 45 40.6 L 41 40.6 Z', opacity: 0.8 },
] as const;

const TRACK_ROWS = [51.4, 52.6] as const;

const ROVER_WHEELS = [9.5, 12.5, 15.5] as const;

export const PathfinderIllustration = ({ size, color }: IllustrationProps) => {
  const drive = useActiveLoop(DRIVE_TIMING);
  const scale = size / VIEWBOX;

  const roverStyle = useAnimatedStyle(() => ({
    opacity: interpolate(drive.value, [...DRIVE_FADE], [0, 1, 1, 0], Extrapolation.CLAMP),
    transform: [{ translateX: -drive.value * DRIVE_DISTANCE * scale }],
  }));

  return (
    <View style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <MarsSurface hillsPath={TWIN_PEAKS_PATH} rocks={ROCKS} />
        {TRACK_ROWS.map((y) => (
          <Line
            key={y}
            x1={8}
            y1={y}
            x2={30}
            y2={y - 1.6}
            stroke={ILLUSTRATION_PALETTE.marsRock}
            strokeOpacity={0.55}
            strokeWidth={0.6}
            strokeDasharray="0.9 0.9"
          />
        ))}
        {AIRBAGS.map((bag) => (
          <Ellipse
            key={`${bag.cx}-${bag.cy}`}
            cx={bag.cx}
            cy={bag.cy}
            rx={bag.rx}
            ry={bag.ry}
            fill={AIRBAG_COLOR}
            opacity={0.85}
          />
        ))}
        {PETALS.map((petal) => (
          <Path key={petal.d} d={petal.d} fill={ILLUSTRATION_PALETTE.solarPanel} opacity={petal.opacity} />
        ))}
        <Path d="M 39 43 L 47 43 L 43 45.6 Z" fill={ILLUSTRATION_PALETTE.metal} />
        <Line x1={35} y1={47.6} x2={29} y2={50.2} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.9} strokeLinecap="round" />
        <Line x1={43} y1={43.5} x2={43} y2={35.5} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.8} />
        <Rect x={41.4} y={33.8} width={3.2} height={1.9} rx={0.4} fill={ILLUSTRATION_PALETTE.metal} />
        <Circle cx={42.3} cy={34.75} r={0.45} fill={ILLUSTRATION_PALETTE.window} />
        <Circle cx={43.7} cy={34.75} r={0.45} fill={ILLUSTRATION_PALETTE.window} />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, roverStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={ROVER_START}>
            <Line x1={16} y1={47.4} x2={17.4} y2={43.6} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.4} />
            <Rect x={8.5} y={46.6} width={8.5} height={1} rx={0.2} fill={ILLUSTRATION_PALETTE.solarPanel} />
            <Rect x={9} y={47.6} width={7.4} height={2} rx={0.4} fill={ILLUSTRATION_PALETTE.metalDark} />
            <Path d="M 9.5 50.6 L 12.5 49.2 L 15.5 50.6" stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.5} fill="none" />
            {ROVER_WHEELS.map((x) => (
              <Circle key={x} cx={x} cy={50.8} r={1.05} fill={ILLUSTRATION_PALETTE.engine} />
            ))}
            <Circle cx={17.4} cy={43.4} r={0.5} fill={color} />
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
