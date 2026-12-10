import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Defs, Ellipse, Line, LinearGradient, Path, Rect, Stop } from 'react-native-svg';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { RotorBlade } from './RotorBlade';

const VIEWBOX = 64;
const SKY_TOP = '#B9682A';
const SKY_BOTTOM = '#E8A65A';
const HAZE_COLOR = '#F6C98A';
const PLAIN_COLOR = '#8A5A30';
const LAKE_COLOR = '#2E2219';
const LAKE_GLINT = '#F3D3A2';
const BACK_DUNE_COLOR = '#6B4423';
const FRONT_DUNE_COLOR = '#4E3019';
const DUNE_CREST_COLOR = '#A8703C';
const DRONE_BOX = 20;
const HUBS = [-6, 6] as const;
const HUB_Y = -4.6;
const ROTOR_LEVELS = [HUB_Y - 0.6, HUB_Y + 0.4] as const;
const ROTOR_HALF_WIDTH = 3;
const HOP_START = { x: 13, y: 42.7 } as const;
const HOP_END = { x: 50, y: 42 } as const;
const HOP_HEIGHT = 12;
const HOP_TIMING = { duration: 6400, easing: Easing.linear };
const ROTOR_TIMING = { duration: 150, easing: Easing.linear };
const FLIGHT_WINDOW = [0.15, 0.75];
const VISIBILITY_STEPS = [0, 0.05, 0.85, 0.95, 1];
const VISIBILITY_OPACITY = [0, 1, 1, 0, 0];

const HAZE_BANDS = [
  { cx: 22, cy: 14, rx: 24, ry: 2.4 },
  { cx: 44, cy: 24, rx: 26, ry: 2 },
  { cx: 18, cy: 32, rx: 20, ry: 1.6 },
] as const;

const PLAIN_PATH = 'M 0 40 Q 32 37.5 64 40 L 64 64 L 0 64 Z';
const BACK_DUNE_PATH = 'M 0 44 Q 14 41 24 45 Q 34 48 46 43 Q 56 40 64 43 L 64 64 L 0 64 Z';
const FRONT_DUNE_PATH = 'M 0 54 Q 20 49 36 53 T 64 52 L 64 64 L 0 64 Z';

const DUNE_CRESTS = [
  'M 4 43.2 Q 13 41.4 20 43.4',
  'M 46 43 Q 54 40.6 62 42.4',
  'M 8 52.6 Q 20 49.6 30 51.6',
] as const;

const DroneBody = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <Svg width="100%" height="100%" viewBox={`${-DRONE_BOX / 2} ${-DRONE_BOX / 2} ${DRONE_BOX} ${DRONE_BOX}`}>
    {HUBS.map((x) => (
      <Line key={x} x1={x * 0.6} y1={-2.6} x2={x} y2={HUB_Y} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.6} />
    ))}
    <Line x1={-4} y1={0} x2={4} y2={0} stroke={ILLUSTRATION_PALETTE.metalDark} strokeWidth={0.6} strokeLinecap="round" />
    <Line x1={-3} y1={-1} x2={-3.4} y2={0} stroke={ILLUSTRATION_PALETTE.metalDark} strokeWidth={0.5} />
    <Line x1={3} y1={-1} x2={3.4} y2={0} stroke={ILLUSTRATION_PALETTE.metalDark} strokeWidth={0.5} />
    <Rect x={-4.6} y={-3.4} width={9.2} height={2.6} rx={1.2} fill={ILLUSTRATION_PALETTE.metal} />
    <Rect x={-4.6} y={-2} width={9.2} height={1.2} rx={0.5} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Rect x={-6} y={-2.8} width={1.6} height={1.4} rx={0.3} fill={ILLUSTRATION_PALETTE.metalDarkest} />
    <Ellipse cx={0.6} cy={-3.8} rx={1.6} ry={0.55} fill={ILLUSTRATION_PALETTE.dish} />
    <Ellipse cx={3} cy={-2.6} rx={0.4} ry={0.4} fill={color} />
  </Svg>
);

const HubRotors = ({ x }: { x: number }) => (
  <Svg width="100%" height="100%" viewBox={`${-DRONE_BOX / 2} ${-DRONE_BOX / 2} ${DRONE_BOX} ${DRONE_BOX}`}>
    {ROTOR_LEVELS.map((y) => (
      <RotorBlade key={y} x={x} y={y} halfWidth={ROTOR_HALF_WIDTH} />
    ))}
  </Svg>
);

interface SpinningHubProps {
  x: number;
  boxSize: number;
  rotorStyle: ReturnType<typeof useAnimatedStyle>;
}

const SpinningHub = ({ x, boxSize, rotorStyle }: SpinningHubProps) => {
  const unit = boxSize / DRONE_BOX;
  const origin = [(x + DRONE_BOX / 2) * unit, (HUB_Y + DRONE_BOX / 2) * unit, 0];

  return (
    <Animated.View style={[StyleSheet.absoluteFill, { transformOrigin: origin }, rotorStyle]}>
      <HubRotors x={x} />
    </Animated.View>
  );
};

export const TitanDroneIllustration = ({ size, color }: IllustrationProps) => {
  const hop = useActiveLoop(HOP_TIMING);
  const rotor = useActiveLoop(ROTOR_TIMING, true);
  const unit = size / VIEWBOX;
  const droneSize = DRONE_BOX * unit;

  const droneStyle = useAnimatedStyle(() => {
    const t = interpolate(hop.value, FLIGHT_WINDOW, [0, 1], Extrapolation.CLAMP);
    const x = HOP_START.x + (HOP_END.x - HOP_START.x) * t;
    const y = HOP_START.y + (HOP_END.y - HOP_START.y) * t - Math.sin(Math.PI * t) * HOP_HEIGHT;
    return {
      opacity: interpolate(hop.value, VISIBILITY_STEPS, VISIBILITY_OPACITY),
      transform: [{ translateX: (x - DRONE_BOX / 2) * unit }, { translateY: (y - DRONE_BOX / 2) * unit }],
    };
  });

  const rotorStyle = useAnimatedStyle(() => ({
    transform: [{ scaleX: 0.3 + rotor.value * 0.7 }],
  }));

  return (
    <View style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="titanSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={SKY_TOP} stopOpacity="1" />
            <Stop offset="100%" stopColor={SKY_BOTTOM} stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Path d={`M 0 0 H ${VIEWBOX} V ${VIEWBOX} H 0 Z`} fill="url(#titanSky)" />
        {HAZE_BANDS.map((band) => (
          <Ellipse key={band.cy} cx={band.cx} cy={band.cy} rx={band.rx} ry={band.ry} fill={HAZE_COLOR} opacity={0.22} />
        ))}
        <Path d={PLAIN_PATH} fill={PLAIN_COLOR} />
        <Ellipse cx={34} cy={40.6} rx={9} ry={1.4} fill={LAKE_COLOR} />
        <Line x1={30} y1={40.3} x2={36} y2={40.3} stroke={LAKE_GLINT} strokeWidth={0.4} strokeLinecap="round" opacity={0.7} />
        <Path d={BACK_DUNE_PATH} fill={BACK_DUNE_COLOR} />
        <Path d={FRONT_DUNE_PATH} fill={FRONT_DUNE_COLOR} />
        {DUNE_CRESTS.map((path) => (
          <Path key={path} d={path} stroke={DUNE_CREST_COLOR} strokeWidth={0.5} fill="none" opacity={0.6} />
        ))}
      </Svg>
      <Animated.View style={[styles.drone, { width: droneSize, height: droneSize }, droneStyle]}>
        <DroneBody color={color} />
        {HUBS.map((x) => (
          <SpinningHub key={x} x={x} boxSize={droneSize} rotorStyle={rotorStyle} />
        ))}
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
  drone: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
