import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Line, Path } from 'react-native-svg';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { MarsSurface } from './MarsSurface';
import { MAST_ROVER_LENS, MastRover } from './MastRover';

const VIEWBOX = 64;
const LASER_TIMING = { duration: 3200, easing: Easing.linear };
const LASER_PULSE_STEPS = [0, 0.05, 0.1, 0.15, 0.2, 0.26, 1];
const LASER_PULSE_OPACITY = [0, 1, 0.15, 1, 0.1, 0, 0];
const ROVER = { x: 24, y: 50 } as const;
const SPARK_COLOR = '#FFF4E0';

const MOUNT_SHARP_PATH =
  'M 0 41 Q 10 38 20 36 Q 30 31 36 26 Q 42 21 48 22 Q 56 25 64 33 L 64 46 L 0 46 Z';

const STRATA_PATHS = [
  'M 28 33.5 Q 40 30 54 31',
  'M 34 28.5 Q 43 25 55 27.5',
  'M 18 37.5 Q 36 35 60 36.5',
] as const;

const TARGET_ROCK = { cx: 49, cy: 52, rx: 3.4, ry: 1.9 } as const;

const ROCKS = [
  { cx: 8, cy: 56, rx: 2.2, ry: 1.1 },
  { cx: 40, cy: 60, rx: 2.6, ry: 1.3 },
  TARGET_ROCK,
] as const;

const LASER_START = { x: ROVER.x + MAST_ROVER_LENS.x, y: ROVER.y + MAST_ROVER_LENS.y } as const;
const LASER_END = { x: TARGET_ROCK.cx - 1, y: TARGET_ROCK.cy - TARGET_ROCK.ry * 0.6 } as const;

export const CuriosityIllustration = ({ size, color }: IllustrationProps) => {
  const pulse = useActiveLoop(LASER_TIMING);

  const laserStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, LASER_PULSE_STEPS, LASER_PULSE_OPACITY),
  }));

  return (
    <View style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <MarsSurface hillsPath={MOUNT_SHARP_PATH} rocks={ROCKS} />
        {STRATA_PATHS.map((path) => (
          <Path key={path} d={path} stroke={ILLUSTRATION_PALETTE.marsRock} strokeWidth={0.5} fill="none" opacity={0.25} />
        ))}
        <MastRover transform={`translate(${ROVER.x} ${ROVER.y})`} color={color} />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, laserStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Line
            x1={LASER_START.x}
            y1={LASER_START.y}
            x2={LASER_END.x}
            y2={LASER_END.y}
            stroke={color}
            strokeWidth={0.6}
            strokeLinecap="round"
          />
          <Circle cx={LASER_END.x} cy={LASER_END.y} r={3} fill={color} opacity={0.35} />
          <Circle cx={LASER_END.x} cy={LASER_END.y} r={1.4} fill={SPARK_COLOR} />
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
