import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const DIDYMOS = { cx: 24, cy: 40, rx: 13, ry: 11 } as const;
const DIMORPHOS = { cx: 45.8, cy: 24.1, rx: 4.8, ry: 3.6 } as const;
const ROCK_LIGHT = '#B3A79A';
const ROCK_MID = '#857A6E';
const ROCK_DARK = '#4F4740';
const FLASH_COLOR = '#FFF4D2';
const DUST_COLOR = '#D8CBB8';
const IMPACT_TIMING = { duration: 5200, easing: Easing.linear };
const DART_START = { x: 10, y: 14 } as const;
const IMPACT_POINT = { x: 41.4, y: 22.4 } as const;
const DART_ANGLE = 15;
const NUDGE_DISTANCE = 0.8;

const DART_STEPS = [0, 0.1, 0.55, 0.56, 1];
const DART_TRAVEL = [0, 0.12, 1, 1, 1];
const DART_OPACITY = [0, 1, 1, 0, 0];
const FLASH_STEPS = [0, 0.54, 0.57, 0.75, 1];
const FLASH_OPACITY = [0, 0, 1, 0, 0];
const DUST_STEPS = [0, 0.56, 0.64, 0.95, 1];
const DUST_OPACITY = [0, 0, 0.8, 0, 0];
const NUDGE_STEPS = [0, 0.55, 0.62, 0.95, 1];
const NUDGE_AMOUNT = [0, 0, 1, 1, 0];

const DIDYMOS_CRATERS = [
  { cx: 19, cy: 36, r: 2 },
  { cx: 29, cy: 44, r: 1.6 },
  { cx: 22, cy: 46, r: 1.1 },
  { cx: 31, cy: 36.5, r: 1 },
] as const;

const DUST_PARTICLES = [
  { x: -3.5, y: -1.2, r: 1.1 },
  { x: -5.5, y: 0.8, r: 0.8 },
  { x: -4.2, y: -3.6, r: 0.7 },
  { x: -7.2, y: -1.8, r: 0.6 },
  { x: -2.4, y: 2, r: 0.7 },
] as const;

const STARS = [
  { x: 52, y: 46, r: 0.6 },
  { x: 30, y: 8, r: 0.5 },
  { x: 56, y: 36, r: 0.4 },
  { x: 8, y: 30, r: 0.5 },
] as const;

const PANEL_ENDS = [-1, 1] as const;

const DartProbe = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <G transform={`translate(${DART_START.x} ${DART_START.y}) rotate(${DART_ANGLE})`}>
    {PANEL_ENDS.map((side) => (
      <G key={side}>
        <Rect x={-0.6} y={side > 0 ? 2 : -7.6} width={1.2} height={5.6} fill={ILLUSTRATION_PALETTE.solarPanel} />
        <Circle cx={0} cy={side * 7.8} r={0.8} fill={ILLUSTRATION_PALETTE.solarPanelLine} />
      </G>
    ))}
    <Rect x={-1.8} y={-1.8} width={3.6} height={3.6} rx={0.4} fill={ILLUSTRATION_PALETTE.metal} />
    <Rect x={-1.8} y={0.6} width={3.6} height={1.2} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Circle cx={1.9} cy={0} r={0.5} fill={color} />
  </G>
);

export const AsteroidImpactIllustration = ({ size, color }: IllustrationProps) => {
  const impact = useActiveLoop(IMPACT_TIMING);
  const unit = size / VIEWBOX;
  const travelX = (IMPACT_POINT.x - DART_START.x) * unit;
  const travelY = (IMPACT_POINT.y - DART_START.y) * unit;
  const nudgeX = Math.cos((DART_ANGLE * Math.PI) / 180) * NUDGE_DISTANCE * unit;
  const nudgeY = Math.sin((DART_ANGLE * Math.PI) / 180) * NUDGE_DISTANCE * unit;
  const impactOrigin = [IMPACT_POINT.x * unit, IMPACT_POINT.y * unit, 0];

  const dartStyle = useAnimatedStyle(() => {
    const travel = interpolate(impact.value, DART_STEPS, DART_TRAVEL);
    return {
      opacity: interpolate(impact.value, DART_STEPS, DART_OPACITY),
      transform: [{ translateX: travel * travelX }, { translateY: travel * travelY }],
    };
  });

  const flashStyle = useAnimatedStyle(() => {
    const flash = interpolate(impact.value, FLASH_STEPS, FLASH_OPACITY);
    return {
      opacity: flash,
      transform: [{ scale: 0.6 + (1 - flash) * 0.6 }],
    };
  });

  const dustStyle = useAnimatedStyle(() => ({
    opacity: interpolate(impact.value, DUST_STEPS, DUST_OPACITY),
    transform: [{ scale: interpolate(impact.value, [0.56, 0.95], [0.4, 1.4], Extrapolation.CLAMP) }],
  }));

  const moonletStyle = useAnimatedStyle(() => {
    const nudge = interpolate(impact.value, NUDGE_STEPS, NUDGE_AMOUNT);
    return { transform: [{ translateX: nudge * nudgeX }, { translateY: nudge * nudgeY }] };
  });

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="didymosBody" cx="35%" cy="30%" rx="75%" ry="75%">
            <Stop offset="0%" stopColor={ROCK_LIGHT} stopOpacity="1" />
            <Stop offset="55%" stopColor={ROCK_MID} stopOpacity="1" />
            <Stop offset="100%" stopColor={ROCK_DARK} stopOpacity="1" />
          </RadialGradient>
        </Defs>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.5} />
        ))}
        <Ellipse
          cx={DIDYMOS.cx}
          cy={DIDYMOS.cy}
          rx={27}
          ry={8}
          transform={`rotate(-36 ${DIDYMOS.cx} ${DIDYMOS.cy})`}
          stroke={color}
          strokeOpacity={0.3}
          strokeWidth={0.5}
          strokeDasharray="1.2 1.8"
          fill="none"
        />
        <Ellipse cx={DIDYMOS.cx} cy={DIDYMOS.cy} rx={DIDYMOS.rx} ry={DIDYMOS.ry} fill="url(#didymosBody)" />
        <Path
          d={`M ${DIDYMOS.cx - DIDYMOS.rx + 0.4} ${DIDYMOS.cy} Q ${DIDYMOS.cx} ${DIDYMOS.cy + 3} ${DIDYMOS.cx + DIDYMOS.rx - 0.4} ${DIDYMOS.cy}`}
          stroke={ROCK_LIGHT}
          strokeOpacity={0.35}
          strokeWidth={0.8}
          fill="none"
        />
        {DIDYMOS_CRATERS.map((crater) => (
          <Circle key={`${crater.cx}-${crater.cy}`} cx={crater.cx} cy={crater.cy} r={crater.r} fill={ROCK_DARK} opacity={0.55} />
        ))}
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, moonletStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Ellipse cx={DIMORPHOS.cx} cy={DIMORPHOS.cy} rx={DIMORPHOS.rx} ry={DIMORPHOS.ry} fill={ROCK_MID} />
          <Ellipse
            cx={DIMORPHOS.cx - 1.2}
            cy={DIMORPHOS.cy - 1}
            rx={DIMORPHOS.rx * 0.5}
            ry={DIMORPHOS.ry * 0.4}
            fill={ROCK_LIGHT}
            opacity={0.6}
          />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: impactOrigin }, dustStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={`translate(${IMPACT_POINT.x} ${IMPACT_POINT.y})`}>
            {DUST_PARTICLES.map((particle) => (
              <Circle key={`${particle.x}-${particle.y}`} cx={particle.x} cy={particle.y} r={particle.r} fill={DUST_COLOR} />
            ))}
          </G>
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: impactOrigin }, flashStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Circle cx={IMPACT_POINT.x} cy={IMPACT_POINT.y} r={4.5} fill={color} opacity={0.35} />
          <Circle cx={IMPACT_POINT.x} cy={IMPACT_POINT.y} r={2.2} fill={FLASH_COLOR} />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, dartStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <DartProbe color={color} />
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
