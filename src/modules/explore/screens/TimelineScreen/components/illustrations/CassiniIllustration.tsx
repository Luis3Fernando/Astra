import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { chordHalfWidth, ringFrontHalfPath } from './illustration.geometry';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const SATURN = { cx: 36, cy: 24, r: 10.5 } as const;
const SATURN_TRANSFORM = `translate(${SATURN.cx} ${SATURN.cy}) rotate(-18)`;
const RING_COLOR = '#E9DDB8';
const TITAN = { cx: 10, cy: 55, r: 9 } as const;
const DESCENT_START = { x: 41, y: 43 } as const;
const DESCENT_END = { x: 16, y: 47 } as const;
const DESCENT_TIMING = { duration: 6400, easing: Easing.inOut(Easing.quad) };
const DESCENT_FADE = [0, 0.15, 0.82, 1] as const;

const RINGS = [
  { rx: 20, ry: 5.2, width: 2.6, opacity: 0.75 },
  { rx: 15.5, ry: 4, width: 1.6, opacity: 0.5 },
] as const;

const BANDS = [
  { offset: -4, color: '#D8BE80' },
  { offset: 1.5, color: '#CFB06E' },
  { offset: 5.5, color: '#D8BE80' },
] as const;

const STARS = [
  { x: 6, y: 12, r: 0.7 },
  { x: 14, y: 30, r: 0.5 },
  { x: 58, y: 48, r: 0.6 },
  { x: 30, y: 58, r: 0.5 },
] as const;

export const CassiniIllustration = ({ size, color }: IllustrationProps) => {
  const descent = useActiveLoop(DESCENT_TIMING);
  const scale = size / VIEWBOX;
  const travelX = (DESCENT_END.x - DESCENT_START.x) * scale;
  const travelY = (DESCENT_END.y - DESCENT_START.y) * scale;

  const probeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(descent.value, [...DESCENT_FADE], [0, 1, 1, 0], Extrapolation.CLAMP),
    transform: [{ translateX: descent.value * travelX }, { translateY: descent.value * travelY }],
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
          <RadialGradient id="cassiniSaturn" cx="35%" cy="30%" rx="75%" ry="75%">
            <Stop offset="0%" stopColor="#FFF3D1" stopOpacity="1" />
            <Stop offset="50%" stopColor={COLORS.planets.saturn} stopOpacity="1" />
            <Stop offset="100%" stopColor="#8C7444" stopOpacity="1" />
          </RadialGradient>
          <RadialGradient id="cassiniTitan" cx="40%" cy="30%" rx="75%" ry="75%">
            <Stop offset="0%" stopColor="#F2B96B" stopOpacity="1" />
            <Stop offset="60%" stopColor="#D08A3A" stopOpacity="1" />
            <Stop offset="100%" stopColor="#7A4A1C" stopOpacity="1" />
          </RadialGradient>
        </Defs>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.6} />
        ))}
        <G transform={SATURN_TRANSFORM}>
          {RINGS.map((ring) => (
            <Ellipse
              key={ring.rx}
              cx={0}
              cy={0}
              rx={ring.rx}
              ry={ring.ry}
              stroke={RING_COLOR}
              strokeOpacity={ring.opacity * 0.6}
              strokeWidth={ring.width}
              fill="none"
            />
          ))}
        </G>
        <Circle cx={SATURN.cx} cy={SATURN.cy} r={SATURN.r} fill="url(#cassiniSaturn)" />
        <G transform={SATURN_TRANSFORM}>
          {BANDS.map((band) => (
            <Ellipse
              key={band.offset}
              cx={0}
              cy={band.offset}
              rx={chordHalfWidth(SATURN.r, band.offset)}
              ry={0.8}
              fill={band.color}
              opacity={0.7}
            />
          ))}
          {RINGS.map((ring) => (
            <Path
              key={ring.rx}
              d={ringFrontHalfPath(ring.rx, ring.ry)}
              stroke={RING_COLOR}
              strokeOpacity={ring.opacity}
              strokeWidth={ring.width}
              fill="none"
            />
          ))}
        </G>
        <Circle cx={TITAN.cx} cy={TITAN.cy} r={TITAN.r + 1.6} fill="#F2B96B" opacity={0.18} />
        <Circle cx={TITAN.cx} cy={TITAN.cy} r={TITAN.r} fill="url(#cassiniTitan)" />
        <G transform="translate(46 44) rotate(14)">
          <Line x1={0} y1={2} x2={9} y2={6} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.4} />
          <Rect x={-1.6} y={0} width={3.2} height={6} rx={0.8} fill={ILLUSTRATION_PALETTE.gold} />
          <Rect x={-1} y={6} width={2} height={1.4} rx={0.3} fill={ILLUSTRATION_PALETTE.engine} />
          <Ellipse cx={0} cy={0} rx={4} ry={1.5} fill={ILLUSTRATION_PALETTE.dish} />
          <Circle cx={-2.6} cy={3.4} r={0.6} fill={ILLUSTRATION_PALETTE.metalDark} />
        </G>
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, probeStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={`translate(${DESCENT_START.x} ${DESCENT_START.y})`}>
            <Path d="M -2.4 -1.4 A 2.4 2 0 0 1 2.4 -1.4 Z" fill={ILLUSTRATION_PALETTE.dish} opacity={0.9} />
            <Line x1={-2.2} y1={-1.4} x2={-0.4} y2={0.9} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.25} />
            <Line x1={2.2} y1={-1.4} x2={0.4} y2={0.9} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.25} />
            <Ellipse cx={0} cy={1.4} rx={1.1} ry={0.7} fill={ILLUSTRATION_PALETTE.gold} />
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
