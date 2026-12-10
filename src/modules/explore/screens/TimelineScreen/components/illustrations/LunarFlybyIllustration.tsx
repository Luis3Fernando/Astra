import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const EARTH = { cx: 14, cy: 40, r: 8 } as const;
const MOON = { cx: 52, cy: 24, r: 5 } as const;
const TRAJECTORY_SIZE = 25;
const TRAJECTORY_SAMPLES = 64;
const ORION_BOX = 12;
const MOON_SHADE = '#8A8D96';
const ORBIT_TIMING = { duration: 9000, easing: Easing.linear };

const buildTrajectory = () => {
  const centerX = (EARTH.cx + MOON.cx) / 2;
  const centerY = (EARTH.cy + MOON.cy) / 2;
  const axis = Math.atan2(MOON.cy - EARTH.cy, MOON.cx - EARTH.cx);
  return Array.from({ length: TRAJECTORY_SAMPLES + 1 }, (_, index) => {
    const t = Math.PI + (index / TRAJECTORY_SAMPLES) * Math.PI * 2;
    const along = TRAJECTORY_SIZE * Math.cos(t);
    const across = TRAJECTORY_SIZE * Math.sin(t) * Math.cos(t);
    return {
      x: centerX + along * Math.cos(axis) - across * Math.sin(axis),
      y: centerY + along * Math.sin(axis) + across * Math.cos(axis),
    };
  });
};

const TRAJECTORY = buildTrajectory();
const TRAJECTORY_STEPS = TRAJECTORY.map((_, index) => index / TRAJECTORY_SAMPLES);
const TRAJECTORY_X = TRAJECTORY.map((point) => point.x);
const TRAJECTORY_Y = TRAJECTORY.map((point) => point.y);
const TRAJECTORY_PATH = TRAJECTORY.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`).join(' ');

const MOON_CRATERS = [
  { cx: 50.6, cy: 22.6, r: 1.1 },
  { cx: 53.8, cy: 25.6, r: 0.8 },
  { cx: 51.4, cy: 26.4, r: 0.5 },
] as const;

const SOLAR_WING_ANGLES = [45, 135, 225, 315] as const;

const STARS = [
  { x: 30, y: 8, r: 0.6 },
  { x: 14, y: 18, r: 0.5 },
  { x: 46, y: 50, r: 0.6 },
  { x: 58, y: 38, r: 0.4 },
  { x: 24, y: 56, r: 0.4 },
] as const;

const OrionSpacecraft = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <Svg width="100%" height="100%" viewBox={`${-ORION_BOX / 2} ${-ORION_BOX / 2} ${ORION_BOX} ${ORION_BOX}`}>
    {SOLAR_WING_ANGLES.map((angle) => (
      <G key={angle} transform={`rotate(${angle})`}>
        <Rect x={1.6} y={-0.5} width={3.6} height={1} fill={ILLUSTRATION_PALETTE.solarPanel} />
      </G>
    ))}
    <Rect x={-1.5} y={-0.6} width={3} height={2.6} rx={0.3} fill={ILLUSTRATION_PALETTE.metal} />
    <Path d="M -1.8 -0.6 L 1.8 -0.6 L 1 -3 L -1 -3 Z" fill={ILLUSTRATION_PALETTE.metalHighlight} />
    <Circle cx={0} cy={-1.6} r={0.4} fill={color} />
  </Svg>
);

export const LunarFlybyIllustration = ({ size, color }: IllustrationProps) => {
  const orbit = useActiveLoop(ORBIT_TIMING);
  const unit = size / VIEWBOX;
  const orionSize = ORION_BOX * unit;

  const orionStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: (interpolate(orbit.value, TRAJECTORY_STEPS, TRAJECTORY_X) - ORION_BOX / 2) * unit },
      { translateY: (interpolate(orbit.value, TRAJECTORY_STEPS, TRAJECTORY_Y) - ORION_BOX / 2) * unit },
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
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.5} />
        ))}
        <Path
          d={TRAJECTORY_PATH}
          stroke={color}
          strokeOpacity={0.45}
          strokeWidth={0.6}
          strokeDasharray="1.2 1.6"
          fill="none"
        />
        <Circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.r + 0.8} fill={ILLUSTRATION_PALETTE.atmosphere} opacity={0.25} />
        <Circle cx={EARTH.cx} cy={EARTH.cy} r={EARTH.r} fill={COLORS.planets.earth} />
        <Ellipse cx={EARTH.cx - 2} cy={EARTH.cy - 2.4} rx={3.2} ry={2} fill={ILLUSTRATION_PALETTE.land} opacity={0.85} />
        <Ellipse cx={EARTH.cx + 3} cy={EARTH.cy + 2.6} rx={2} ry={1.4} fill={ILLUSTRATION_PALETTE.land} opacity={0.85} />
        <Circle cx={MOON.cx} cy={MOON.cy} r={MOON.r} fill={ILLUSTRATION_PALETTE.moonGroundLight} />
        {MOON_CRATERS.map((crater) => (
          <Circle key={`${crater.cx}-${crater.cy}`} cx={crater.cx} cy={crater.cy} r={crater.r} fill={MOON_SHADE} />
        ))}
      </Svg>
      <Animated.View style={[styles.orion, { width: orionSize, height: orionSize }, orionStyle]}>
        <OrionSpacecraft color={color} />
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
  orion: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
