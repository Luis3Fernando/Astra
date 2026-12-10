import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { MarsSurface } from './MarsSurface';

const VIEWBOX = 64;
const CAMERA_LENS = { x: 28.6, y: 30.4 } as const;
const FLASH_CYCLE_TIMING = { duration: 3200, easing: Easing.linear };
const FLASH_WINDOW = [0.82, 0.88, 0.98] as const;

const HILLS_PATH = 'M 0 39 Q 12 33 24 37 T 48 35 T 64 37 L 64 46 L 0 46 Z';

const ROCKS = [
  { cx: 8, cy: 50, rx: 3.2, ry: 1.8 },
  { cx: 15, cy: 57, rx: 2.2, ry: 1.3 },
  { cx: 47, cy: 52, rx: 3.6, ry: 2 },
  { cx: 55, cy: 58, rx: 2.4, ry: 1.4 },
  { cx: 33, cy: 59, rx: 1.8, ry: 1 },
  { cx: 58, cy: 46, rx: 1.6, ry: 0.9 },
] as const;

const LEGS = [
  { x1: 24.5, y1: 43, x2: 19, y2: 49, padX: 19 },
  { x1: 35.5, y1: 43, x2: 41, y2: 49, padX: 41 },
] as const;

const FLASH_RAYS = [
  { x1: -4.5, y1: 0, x2: -2.6, y2: 0 },
  { x1: 2.6, y1: 0, x2: 4.5, y2: 0 },
  { x1: 0, y1: -4.5, x2: 0, y2: -2.6 },
  { x1: 0, y1: 2.6, x2: 0, y2: 4.5 },
] as const;

export const MarsLanderIllustration = ({ size, color }: IllustrationProps) => {
  const cycle = useActiveLoop(FLASH_CYCLE_TIMING);
  const scale = size / VIEWBOX;

  const flashStyle = useAnimatedStyle(() => {
    const strength = interpolate(cycle.value, [...FLASH_WINDOW], [0, 1, 0], Extrapolation.CLAMP);
    return {
      opacity: strength,
      transform: [{ scale: 0.6 + strength * 0.6 }],
    };
  });

  return (
    <View style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <MarsSurface hillsPath={HILLS_PATH} rocks={ROCKS} />
        <Ellipse cx={30} cy={48} rx={9} ry={1.3} fill="#3A160A" opacity={0.4} />
        {LEGS.map((leg) => (
          <G key={leg.padX}>
            <Line x1={leg.x1} y1={leg.y1} x2={leg.x2} y2={leg.y2} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={1.1} strokeLinecap="round" />
            <Ellipse cx={leg.padX} cy={49.4} rx={2} ry={0.7} fill={ILLUSTRATION_PALETTE.metalDeep} />
          </G>
        ))}
        <Path d="M 23 40 L 26 37 L 34 37 L 37 40 L 34 44 L 26 44 Z" fill={ILLUSTRATION_PALETTE.metal} />
        <Path d="M 23 40 L 37 40 L 34 44 L 26 44 Z" fill={ILLUSTRATION_PALETTE.metalDark} />
        <Rect x={37} y={38.5} width={3} height={5} rx={0.6} fill={ILLUSTRATION_PALETTE.engine} />
        <Rect x={27.6} y={31.6} width={2} height={5.6} fill={ILLUSTRATION_PALETTE.metalDark} />
        <Circle cx={CAMERA_LENS.x} cy={CAMERA_LENS.y} r={1.7} fill={ILLUSTRATION_PALETTE.metalHighlight} />
        <Circle cx={CAMERA_LENS.x + 0.4} cy={CAMERA_LENS.y} r={0.7} fill={ILLUSTRATION_PALETTE.window} />
        <Line x1={33} y1={37} x2={34.5} y2={30} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.7} />
        <Ellipse cx={35.4} cy={28.8} rx={3.4} ry={1.3} fill={ILLUSTRATION_PALETTE.dish} transform="rotate(-25 35.4 28.8)" />
      </Svg>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { transformOrigin: [CAMERA_LENS.x * scale, CAMERA_LENS.y * scale, 0] },
          flashStyle,
        ]}
      >
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={`translate(${CAMERA_LENS.x} ${CAMERA_LENS.y})`}>
            <Circle cx={0} cy={0} r={2.2} fill={COLORS.textPrimary} opacity={0.9} />
            <Circle cx={0} cy={0} r={3.4} stroke={color} strokeWidth={0.6} fill="none" />
            {FLASH_RAYS.map((ray) => (
              <Line
                key={`${ray.x1}-${ray.y1}`}
                x1={ray.x1}
                y1={ray.y1}
                x2={ray.x2}
                y2={ray.y2}
                stroke={COLORS.textPrimary}
                strokeWidth={0.7}
                strokeLinecap="round"
              />
            ))}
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
