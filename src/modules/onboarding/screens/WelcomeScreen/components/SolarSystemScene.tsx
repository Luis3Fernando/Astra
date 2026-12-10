import React, { useMemo } from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import Animated, { Easing, FadeIn, ZoomIn, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, G, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useLoopingValue } from '@/shared/animations/useLoopingValue';

const { width } = Dimensions.get('window');
const SIZE = width * 0.9;
const CENTER = SIZE / 2;

interface OrbitingBody {
  x: number;
  y: number;
  r: number;
  color: string;
  ringColor?: string;
}

interface Orbit {
  radius: number;
  stroke: string;
  opacity: number;
  period: number;
  bodies: OrbitingBody[];
}

const ORBITS: Orbit[] = [
  {
    radius: 46,
    stroke: '#3D4B34',
    opacity: 0.6,
    period: 38000,
    bodies: [{ x: 0, y: -46, r: 4, color: '#E58E26' }],
  },
  {
    radius: 80,
    stroke: '#2D3728',
    opacity: 0.6,
    period: 62000,
    bodies: [
      { x: 78, y: -18, r: 6, color: '#E15B64' },
      { x: -60, y: 52, r: 5, color: '#4BCFFA' },
    ],
  },
  {
    radius: 116,
    stroke: '#222A1E',
    opacity: 0.5,
    period: 96000,
    bodies: [
      { x: -110, y: -36, r: 7, color: '#F8B195' },
      { x: 40, y: -108, r: 9, color: '#3498DB' },
      { x: 114, y: 20, r: 4, color: '#F39C12' },
    ],
  },
  {
    radius: 150,
    stroke: '#1A2017',
    opacity: 0.4,
    period: 140000,
    bodies: [
      { x: -95, y: 115, r: 10, color: '#D2B4DE', ringColor: '#A569BD' },
      { x: -50, y: -138, r: 5, color: '#74B9FF' },
    ],
  },
];

const SCENE_ENTRANCE = FadeIn.duration(700).delay(100);
const SUN_ENTRANCE = ZoomIn.duration(600).delay(200).easing(Easing.out(Easing.back(1.4)));

interface OrbitLayerProps {
  orbit: Orbit;
}

const OrbitLayer = ({ orbit }: OrbitLayerProps) => {
  const revolution = useMemo(() => ({ duration: orbit.period, easing: Easing.linear }), [orbit.period]);
  const turn = useLoopingValue(revolution);

  const rotationStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${turn.value * 360}deg` }],
  }));

  return (
    <Animated.View style={[StyleSheet.absoluteFill, rotationStyle]}>
      <Svg width={SIZE} height={SIZE}>
        {orbit.bodies.map((body) => (
          <G key={`${body.x}-${body.y}`} transform={`translate(${CENTER + body.x}, ${CENTER + body.y})`}>
            <Circle cx={0} cy={0} r={body.r} fill={body.color} />
            {body.ringColor && (
              <Circle cx={0} cy={0} r={body.r * 1.5} stroke={body.ringColor} strokeWidth="2" fill="none" opacity="0.7" />
            )}
          </G>
        ))}
      </Svg>
    </Animated.View>
  );
};

export const SolarSystemScene = () => (
  <Animated.View style={styles.stage} entering={SCENE_ENTRANCE}>
    <Svg width={SIZE} height={SIZE}>
      <Defs>
        <RadialGradient id="orbitGlow" cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0%" stopColor="#1B281B" stopOpacity="0.8" />
          <Stop offset="50%" stopColor="#0F1710" stopOpacity="0.4" />
          <Stop offset="100%" stopColor={COLORS.background} stopOpacity="0" />
        </RadialGradient>
      </Defs>
      <Circle cx={CENTER} cy={CENTER} r={CENTER * 0.45} fill="url(#orbitGlow)" />
      {ORBITS.map((orbit) => (
        <Circle
          key={orbit.radius}
          cx={CENTER}
          cy={CENTER}
          r={orbit.radius}
          stroke={orbit.stroke}
          strokeWidth="1"
          fill="none"
          opacity={orbit.opacity}
        />
      ))}
    </Svg>
    {ORBITS.map((orbit) => (
      <OrbitLayer key={orbit.radius} orbit={orbit} />
    ))}
    <Animated.View style={styles.sun} entering={SUN_ENTRANCE}>
      <Svg width={28} height={28}>
        <Defs>
          <RadialGradient id="sunGlow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor="#FFF4A3" stopOpacity="1" />
            <Stop offset="50%" stopColor="#FF9E2C" stopOpacity="0.8" />
            <Stop offset="100%" stopColor={COLORS.primary} stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <Circle cx={14} cy={14} r={14} fill="url(#sunGlow)" />
        <Circle cx={14} cy={14} r={6} fill="#FFFAD9" />
      </Svg>
    </Animated.View>
  </Animated.View>
);

const styles = StyleSheet.create({
  stage: {
    width: SIZE,
    height: SIZE,
    alignSelf: 'center',
  },
  sun: {
    position: 'absolute',
    top: CENTER - 14,
    left: CENTER - 14,
  },
});
