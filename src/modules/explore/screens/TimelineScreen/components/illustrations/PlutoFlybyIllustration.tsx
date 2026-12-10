import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Line, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const PLUTO = { cx: 28, cy: 38, r: 16 } as const;
const CHARON = { cx: 52, cy: 17, r: 5.5 } as const;
const PLUTO_LIGHT = '#F1DCC0';
const PLUTO_MID = '#C9A27E';
const PLUTO_EDGE = '#7A5638';
const PLUTO_DARK_REGION = '#6B3B2A';
const HEART_COLOR = '#FBF1E4';
const CHARON_COLOR = '#A3A2A8';
const CHARON_CAP = '#7A4A3C';
const FLYBY_TIMING = { duration: 5600, easing: Easing.linear };
const TWINKLE_TIMING = { duration: 2600, easing: Easing.inOut(Easing.sin) };
const FLYBY_FADE_STEPS = [0, 0.15, 0.82, 1];
const FLYBY_FADE_OPACITY = [0, 1, 1, 0];
const FLYBY_START = { x: 12, y: 17 } as const;
const FLYBY_END = { x: 38, y: 9 } as const;

const DARK_REGION_PATH = 'M 10 37 Q 18 41 25 43.5 Q 30 46 28 50 Q 20 52.5 11 48 Z';

const HEART_PATH =
  'M 33 46 C 27 42 25 38 27.5 35.5 C 29.5 33.5 32 34.5 33 36.5 C 34 34.5 36.5 33.5 38.5 35.5 C 41 38 39 42 33 46 Z';

const STARS = [
  { x: 8, y: 26, r: 0.5 },
  { x: 54, y: 34, r: 0.6 },
  { x: 46, y: 52, r: 0.5 },
  { x: 26, y: 5, r: 0.4 },
] as const;

const NewHorizonsProbe = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <G transform={`translate(${FLYBY_START.x} ${FLYBY_START.y}) rotate(-16)`}>
    <Line x1={2} y1={1} x2={5.6} y2={3.4} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.5} />
    <Rect x={5} y={2.8} width={2.6} height={1.4} rx={0.5} fill={ILLUSTRATION_PALETTE.metalDarkest} />
    <Path d="M -3.2 -1.4 L 3.2 -1.4 L 2 2.4 L -2 2.4 Z" fill={ILLUSTRATION_PALETTE.gold} />
    <Path d="M -2.4 1 L 2.4 1 L 2 2.4 L -2 2.4 Z" fill={ILLUSTRATION_PALETTE.goldShade} />
    <Ellipse cx={0} cy={-2.4} rx={4.2} ry={1.5} fill={ILLUSTRATION_PALETTE.dish} />
    <Line x1={0} y1={-2.4} x2={0} y2={-4} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.4} />
    <Circle cx={0} cy={-4.2} r={0.45} fill={color} />
  </G>
);

export const PlutoFlybyIllustration = ({ size, color }: IllustrationProps) => {
  const flyby = useActiveLoop(FLYBY_TIMING);
  const twinkle = useActiveLoop(TWINKLE_TIMING, true);
  const unit = size / VIEWBOX;
  const travelX = (FLYBY_END.x - FLYBY_START.x) * unit;
  const travelY = (FLYBY_END.y - FLYBY_START.y) * unit;

  const probeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(flyby.value, FLYBY_FADE_STEPS, FLYBY_FADE_OPACITY),
    transform: [{ translateX: flyby.value * travelX }, { translateY: flyby.value * travelY }],
  }));

  const starsStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + twinkle.value * 0.6,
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
        <Defs>
          <RadialGradient id="plutoBody" cx="38%" cy="32%" rx="72%" ry="72%">
            <Stop offset="0%" stopColor={PLUTO_LIGHT} stopOpacity="1" />
            <Stop offset="55%" stopColor={PLUTO_MID} stopOpacity="1" />
            <Stop offset="100%" stopColor={PLUTO_EDGE} stopOpacity="1" />
          </RadialGradient>
          <ClipPath id="plutoClip">
            <Circle cx={PLUTO.cx} cy={PLUTO.cy} r={PLUTO.r} />
          </ClipPath>
        </Defs>
        <Circle cx={CHARON.cx} cy={CHARON.cy} r={CHARON.r} fill={CHARON_COLOR} />
        <Ellipse cx={CHARON.cx} cy={CHARON.cy - CHARON.r + 1.6} rx={2.6} ry={1.1} fill={CHARON_CAP} opacity={0.8} />
        <Circle cx={CHARON.cx - 1.6} cy={CHARON.cy - 1} r={2.2} fill={ILLUSTRATION_PALETTE.metalHighlight} opacity={0.25} />
        <Circle cx={PLUTO.cx} cy={PLUTO.cy} r={PLUTO.r} fill="url(#plutoBody)" />
        <G clipPath="url(#plutoClip)">
          <Path d={DARK_REGION_PATH} fill={PLUTO_DARK_REGION} opacity={0.85} />
          <Path d={HEART_PATH} fill={HEART_COLOR} opacity={0.95} />
        </G>
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, probeStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <NewHorizonsProbe color={color} />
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
