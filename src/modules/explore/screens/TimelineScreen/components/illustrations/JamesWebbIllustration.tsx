import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, type SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, Polygon, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const MIRROR_CENTER = { x: 32, y: 26 } as const;
const HEX_RADIUS = 3.2;
const HEX_INSET = 0.9;
const MIRROR_RINGS = 2;
const MIRROR_LIGHT = '#F6D27C';
const GLINT_COLOR = '#FFF4D2';
const STRUT_COLOR = ILLUSTRATION_PALETTE.metalDark;
const SWEEP_TIMING = { duration: 4200, easing: Easing.linear };
const SWEEP_SPREAD = 1.6;
const GLINT_WIDTH = 4;

const SUNSHIELD_LAYERS = [
  { offset: 2.4, color: '#7F7AA8' },
  { offset: 1.2, color: '#9C97C4' },
  { offset: 0, color: '#C2BEE3' },
] as const;

const STRUT_FEET = [
  { x: 20, y: 34 },
  { x: 44, y: 34 },
  { x: 32, y: 14 },
] as const;

const STARS = [
  { x: 10, y: 22, r: 0.5 },
  { x: 14, y: 10, r: 0.4 },
  { x: 56, y: 30, r: 0.5 },
] as const;

const hexPoints = (radius: number) =>
  Array.from({ length: 6 }, (_, index) => {
    const angle = ((60 * index - 90) * Math.PI) / 180;
    return `${radius * Math.cos(angle)},${radius * Math.sin(angle)}`;
  }).join(' ');

const buildMirrorSegments = () => {
  const segments: { x: number; y: number; order: number }[] = [];
  for (let q = -MIRROR_RINGS; q <= MIRROR_RINGS; q += 1) {
    for (let r = -MIRROR_RINGS; r <= MIRROR_RINGS; r += 1) {
      const ring = Math.max(Math.abs(q), Math.abs(r), Math.abs(q + r));
      if (ring === 0 || ring > MIRROR_RINGS) continue;
      const x = MIRROR_CENTER.x + HEX_RADIUS * Math.sqrt(3) * (q + r / 2);
      const y = MIRROR_CENTER.y + HEX_RADIUS * 1.5 * r;
      segments.push({ x, y, order: 0 });
    }
  }
  const diagonals = segments.map((segment) => segment.x + segment.y);
  const min = Math.min(...diagonals);
  const max = Math.max(...diagonals);
  return segments.map((segment, index) => ({ ...segment, order: (diagonals[index] - min) / (max - min) }));
};

const MIRROR_SEGMENTS = buildMirrorSegments();
const SEGMENT_POINTS = hexPoints(HEX_RADIUS * HEX_INSET);

const sunshieldPath = (offset: number) =>
  `M 6 ${46 + offset} L 32 ${39 + offset} L 58 ${46 + offset} L 32 ${55 + offset} Z`;

interface SegmentGlintProps {
  sweep: SharedValue<number>;
  order: number;
  x: number;
  y: number;
  unit: number;
}

const SegmentGlint = ({ sweep, order, x, y, unit }: SegmentGlintProps) => {
  const glintSize = HEX_RADIUS * 2 * unit;

  const glintStyle = useAnimatedStyle(() => {
    const distance = Math.abs(sweep.value * SWEEP_SPREAD - (SWEEP_SPREAD - 1) / 2 - order);
    return { opacity: Math.max(0, 1 - distance * GLINT_WIDTH) * 0.7 };
  });

  return (
    <Animated.View
      style={[
        styles.glint,
        { left: (x - HEX_RADIUS) * unit, top: (y - HEX_RADIUS) * unit, width: glintSize, height: glintSize },
        glintStyle,
      ]}
    >
      <Svg width={glintSize} height={glintSize} viewBox={`${-HEX_RADIUS} ${-HEX_RADIUS} ${HEX_RADIUS * 2} ${HEX_RADIUS * 2}`}>
        <Polygon points={SEGMENT_POINTS} fill={GLINT_COLOR} />
      </Svg>
    </Animated.View>
  );
};

export const JamesWebbIllustration = ({ size, color }: IllustrationProps) => {
  const sweep = useActiveLoop(SWEEP_TIMING);
  const unit = size / VIEWBOX;

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="webbMirror" x1="0%" y1="0%" x2="100%" y2="100%">
            <Stop offset="0%" stopColor={MIRROR_LIGHT} stopOpacity="1" />
            <Stop offset="55%" stopColor={ILLUSTRATION_PALETTE.gold} stopOpacity="1" />
            <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.goldShade} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.5} />
        ))}
        <G transform="translate(53 11) rotate(-25)">
          <Ellipse cx={0} cy={0} rx={4.2} ry={1.6} fill={color} opacity={0.35} />
          <Ellipse cx={0} cy={0} rx={2} ry={0.8} fill={color} opacity={0.6} />
          <Circle cx={0} cy={0} r={0.6} fill={COLORS.textPrimary} />
        </G>
        {SUNSHIELD_LAYERS.map((layer) => (
          <Path key={layer.offset} d={sunshieldPath(layer.offset)} fill={layer.color} />
        ))}
        <Line x1={32} y1={39} x2={32} y2={46} stroke={ILLUSTRATION_PALETTE.metalDarkest} strokeWidth={1.4} />
        {MIRROR_SEGMENTS.map((segment) => (
          <Polygon
            key={`${segment.x}-${segment.y}`}
            points={SEGMENT_POINTS}
            fill="url(#webbMirror)"
            transform={`translate(${segment.x} ${segment.y})`}
          />
        ))}
        <Polygon
          points={SEGMENT_POINTS}
          fill={ILLUSTRATION_PALETTE.window}
          transform={`translate(${MIRROR_CENTER.x} ${MIRROR_CENTER.y})`}
        />
        {STRUT_FEET.map((foot) => (
          <Line
            key={`${foot.x}-${foot.y}`}
            x1={foot.x}
            y1={foot.y}
            x2={MIRROR_CENTER.x}
            y2={MIRROR_CENTER.y}
            stroke={STRUT_COLOR}
            strokeWidth={0.45}
          />
        ))}
        <Circle cx={MIRROR_CENTER.x} cy={MIRROR_CENTER.y} r={1.2} fill={ILLUSTRATION_PALETTE.metal} />
      </Svg>
      {MIRROR_SEGMENTS.map((segment) => (
        <SegmentGlint
          key={`${segment.x}-${segment.y}`}
          sweep={sweep}
          order={segment.order}
          x={segment.x}
          y={segment.y}
          unit={unit}
        />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
  glint: {
    position: 'absolute',
  },
});
