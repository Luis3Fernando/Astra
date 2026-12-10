import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, ClipPath, Defs, Ellipse, G, Line, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { JupiterPlanet } from './JupiterPlanet';

const VIEWBOX = 64;
const JUPITER = { cx: 14, cy: 17, r: 18 } as const;
const EUROPA = { cx: 42, cy: 45, r: 12 } as const;
const LINEA_COLOR = '#A0583C';
const NIGHT_COLOR = '#1B1F2E';
const SPIN_TIMING = { duration: 30000, easing: Easing.linear };
const FLYBY_TIMING = { duration: 6000, easing: Easing.linear };
const FLYBY_FADE_STEPS = [0, 0.15, 0.82, 1];
const FLYBY_FADE_OPACITY = [0, 1, 1, 0];
const FLYBY_START = { x: 48, y: 14 } as const;
const FLYBY_END = { x: 36, y: 22 } as const;

const LINEAE = [
  { d: 'M 30 38 Q 40 42 54 36', width: 0.7 },
  { d: 'M 31 50 Q 42 44 53 50', width: 0.6 },
  { d: 'M 36 34 Q 38 46 34 56', width: 0.5 },
  { d: 'M 46 33 Q 44 45 50 56', width: 0.6 },
  { d: 'M 30 44 Q 42 47 54 43', width: 0.4 },
] as const;

const ARRAY_SIDES = [-1, 1] as const;
const ARRAY_GRID = [4, 6, 8, 10] as const;

const STARS = [
  { x: 56, y: 28, r: 0.5 },
  { x: 40, y: 6, r: 0.5 },
  { x: 14, y: 46, r: 0.6 },
  { x: 22, y: 56, r: 0.4 },
] as const;

const ClipperProbe = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <G transform={`translate(${FLYBY_START.x} ${FLYBY_START.y}) rotate(-12) scale(0.85)`}>
    {ARRAY_SIDES.map((side) => (
      <G key={side}>
        <Rect x={side > 0 ? 2 : -12} y={-1.4} width={10} height={2.8} fill={ILLUSTRATION_PALETTE.solarPanel} />
        {ARRAY_GRID.map((x) => (
          <Line
            key={x}
            x1={side * x}
            y1={-1.4}
            x2={side * x}
            y2={1.4}
            stroke={ILLUSTRATION_PALETTE.solarPanelLine}
            strokeWidth={0.3}
          />
        ))}
      </G>
    ))}
    <Line x1={0} y1={3} x2={0} y2={7} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.35} />
    <Rect x={-1.3} y={-3} width={2.6} height={6} rx={0.5} fill={ILLUSTRATION_PALETTE.metal} />
    <Ellipse cx={0} cy={-3.6} rx={2.8} ry={0.9} fill={ILLUSTRATION_PALETTE.dish} />
    <Circle cx={0} cy={0.8} r={0.45} fill={color} />
  </G>
);

export const EuropaClipperIllustration = ({ size, color }: IllustrationProps) => {
  const spin = useActiveLoop(SPIN_TIMING);
  const flyby = useActiveLoop(FLYBY_TIMING);
  const unit = size / VIEWBOX;
  const europaOrigin = [EUROPA.cx * unit, EUROPA.cy * unit, 0];
  const travelX = (FLYBY_END.x - FLYBY_START.x) * unit;
  const travelY = (FLYBY_END.y - FLYBY_START.y) * unit;

  const surfaceStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value * 360}deg` }],
  }));

  const probeStyle = useAnimatedStyle(() => ({
    opacity: interpolate(flyby.value, FLYBY_FADE_STEPS, FLYBY_FADE_OPACITY),
    transform: [{ translateX: flyby.value * travelX }, { translateY: flyby.value * travelY }],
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
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.5} />
        ))}
        <JupiterPlanet cx={JUPITER.cx} cy={JUPITER.cy} r={JUPITER.r} hasGreatSpot />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: europaOrigin }, surfaceStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Defs>
            <ClipPath id="europaClip">
              <Circle cx={EUROPA.cx} cy={EUROPA.cy} r={EUROPA.r} />
            </ClipPath>
          </Defs>
          <Circle cx={EUROPA.cx} cy={EUROPA.cy} r={EUROPA.r} fill={ILLUSTRATION_PALETTE.iceMoon} />
          <G clipPath="url(#europaClip)">
            {LINEAE.map((linea) => (
              <Path key={linea.d} d={linea.d} stroke={LINEA_COLOR} strokeWidth={linea.width} fill="none" opacity={0.75} />
            ))}
          </G>
        </Svg>
      </Animated.View>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="europaShade" cx="30%" cy="28%" rx="85%" ry="85%">
            <Stop offset="40%" stopColor={NIGHT_COLOR} stopOpacity="0" />
            <Stop offset="100%" stopColor={NIGHT_COLOR} stopOpacity="0.75" />
          </RadialGradient>
        </Defs>
        <Circle cx={EUROPA.cx} cy={EUROPA.cy} r={EUROPA.r} fill="url(#europaShade)" />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, probeStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <ClipperProbe color={color} />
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
