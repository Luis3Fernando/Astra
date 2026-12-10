import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { MarsSurface } from './MarsSurface';
import { MastRover } from './MastRover';
import { RotorBlade } from './RotorBlade';

const VIEWBOX = 64;
const ROVER_TRANSFORM = 'translate(19 49) scale(0.85)';
const HELICOPTER = { x: 46, y: 52 } as const;
const ROTOR_Y = -7.2;
const LIFT_HEIGHT = 10;
const DUST_COLOR = '#E8B48C';
const FLIGHT_TIMING = { duration: 5200, easing: Easing.linear };
const ROTOR_TIMING = { duration: 160, easing: Easing.linear };
const FLIGHT_STEPS = [0, 0.15, 0.45, 0.6, 0.75, 1];
const FLIGHT_LIFT = [0, 0, 1, 1, 0, 0];
const DUST_STEPS = [0, 0.12, 0.2, 0.32, 0.66, 0.75, 0.86, 1];
const DUST_OPACITY = [0, 0, 0.6, 0, 0, 0.6, 0, 0];

const JEZERO_HILLS_PATH = 'M 0 40 Q 12 37 22 38.5 L 34 36 Q 48 33 64 37.5 L 64 46 L 0 46 Z';

const DELTA_STREAKS = [
  'M 38 42.5 Q 44 44 52 47',
  'M 42 42.2 Q 50 43.5 60 45.5',
  'M 34 43 Q 38 45 42 48',
] as const;

const ROCKS = [
  { cx: 8, cy: 57, rx: 2, ry: 1 },
  { cx: 32, cy: 60, rx: 2.4, ry: 1.2 },
] as const;

const LEG_SIDES = [-1, 1] as const;
const ROTORS = [ROTOR_Y, ROTOR_Y - 1.4] as const;

const HelicopterBody = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <G transform={`translate(${HELICOPTER.x} ${HELICOPTER.y})`}>
    {LEG_SIDES.map((side) => (
      <Line key={side} x1={side} y1={-3} x2={side * 3} y2={0} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.4} />
    ))}
    <Rect x={-1.5} y={-4.8} width={3} height={2.2} rx={0.4} fill={ILLUSTRATION_PALETTE.metal} />
    <Rect x={-1.5} y={-3.4} width={3} height={0.8} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Line x1={0} y1={-4.8} x2={0} y2={ROTOR_Y - 2.4} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.5} />
    <Rect x={-1.6} y={ROTOR_Y - 2.9} width={3.2} height={0.6} fill={ILLUSTRATION_PALETTE.solarPanel} />
    <Ellipse cx={0} cy={-3.7} rx={0.35} ry={0.35} fill={color} />
  </G>
);

const RotorBlades = () => (
  <G transform={`translate(${HELICOPTER.x} ${HELICOPTER.y})`}>
    {ROTORS.map((y) => (
      <RotorBlade key={y} x={0} y={y} halfWidth={6} />
    ))}
  </G>
);

export const IngenuityIllustration = ({ size, color }: IllustrationProps) => {
  const flight = useActiveLoop(FLIGHT_TIMING);
  const rotor = useActiveLoop(ROTOR_TIMING, true);
  const unit = size / VIEWBOX;
  const liftDistance = LIFT_HEIGHT * unit;
  const rotorOrigin = [HELICOPTER.x * unit, (HELICOPTER.y + ROTOR_Y) * unit, 0];
  const dustOrigin = [HELICOPTER.x * unit, HELICOPTER.y * unit, 0];

  const helicopterStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -interpolate(flight.value, FLIGHT_STEPS, FLIGHT_LIFT) * liftDistance }],
  }));

  const rotorStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: 0.25 + rotor.value * 0.75 }],
  }));

  const shadowStyle = useAnimatedStyle(() => {
    const lift = interpolate(flight.value, FLIGHT_STEPS, FLIGHT_LIFT);
    return {
      opacity: 0.4 - lift * 0.2,
      transform: [{ scale: 1 - lift * 0.4 }],
    };
  });

  const dustStyle = useAnimatedStyle(() => {
    const dust = interpolate(flight.value, DUST_STEPS, DUST_OPACITY);
    return {
      opacity: dust,
      transform: [{ scaleX: 1 + dust }],
    };
  });

  return (
    <View style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <MarsSurface hillsPath={JEZERO_HILLS_PATH} rocks={ROCKS} />
        {DELTA_STREAKS.map((path) => (
          <Path
            key={path}
            d={path}
            stroke={ILLUSTRATION_PALETTE.marsRockHighlight}
            strokeWidth={0.6}
            fill="none"
            opacity={0.35}
          />
        ))}
        <MastRover transform={ROVER_TRANSFORM} color={color} />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: dustOrigin }, shadowStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Ellipse cx={HELICOPTER.x} cy={HELICOPTER.y + 0.4} rx={3.6} ry={0.8} fill={ILLUSTRATION_PALETTE.marsRock} />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: dustOrigin }, dustStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Ellipse cx={HELICOPTER.x} cy={HELICOPTER.y - 0.6} rx={5} ry={1.6} fill={DUST_COLOR} />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, helicopterStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
          <HelicopterBody color={color} />
        </Svg>
        <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: rotorOrigin }, rotorStyle]}>
          <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
            <RotorBlades />
          </Svg>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
});
