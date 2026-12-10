import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, RadialGradient, Stop } from 'react-native-svg';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';

const VIEWBOX = 64;
const CLOUD_DRIFT_TIMING = { duration: 18000, easing: Easing.linear };
const SIGNAL_TIMING = { duration: 1400, easing: Easing.inOut(Easing.sin) };
const LANDER_TILT = 'rotate(-12 30 44)';

const CLOUDS = [
  { cx: 8, cy: 10, rx: 12, ry: 3.5, fill: '#F6DA9A', opacity: 0.55 },
  { cx: 34, cy: 7, rx: 14, ry: 3, fill: '#EEC57A', opacity: 0.5 },
  { cx: 56, cy: 14, rx: 12, ry: 3.2, fill: '#F6DA9A', opacity: 0.45 },
  { cx: 22, cy: 20, rx: 13, ry: 2.6, fill: '#E3AE5E', opacity: 0.45 },
  { cx: 48, cy: 26, rx: 10, ry: 2.2, fill: '#EEC57A', opacity: 0.35 },
] as const;

const CLOUD_TILES = [-VIEWBOX, 0, VIEWBOX, VIEWBOX * 2] as const;

const ROCKS = [
  { d: 'M 6 52 L 10 49 L 15 51 L 13 54 Z' },
  { d: 'M 44 55 L 49 51 L 55 53 L 52 57 Z' },
  { d: 'M 22 58 L 25 56 L 29 58 Z' },
] as const;

const SIGNAL_ARCS = ['M 26.5 22.5 Q 30 19.5 33.5 22.5', 'M 24 20 Q 30 15 36 20'] as const;

export const VenusLanderIllustration = ({ size, color }: IllustrationProps) => {
  const drift = useActiveLoop(CLOUD_DRIFT_TIMING);
  const signal = useActiveLoop(SIGNAL_TIMING, true);

  const cloudsStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: -drift.value * size }],
  }));

  const signalStyle = useAnimatedStyle(() => ({
    opacity: 0.15 + signal.value * 0.85,
  }));

  return (
    <View style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="veneraSky" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#B8742E" stopOpacity="1" />
            <Stop offset="100%" stopColor="#E7B465" stopOpacity="1" />
          </LinearGradient>
        </Defs>
        <Path d={`M 0 0 H ${VIEWBOX} V ${VIEWBOX} H 0 Z`} fill="url(#veneraSky)" />
      </Svg>
      <Animated.View style={[styles.clouds, { width: size * 2, height: size }, cloudsStyle]}>
        <Svg width={size * 2} height={size} viewBox={`0 0 ${VIEWBOX * 2} ${VIEWBOX}`}>
          {CLOUD_TILES.map((offset) =>
            CLOUDS.map((cloud) => (
              <Ellipse
                key={`${offset}-${cloud.cx}-${cloud.cy}`}
                cx={cloud.cx + offset}
                cy={cloud.cy}
                rx={cloud.rx}
                ry={cloud.ry}
                fill={cloud.fill}
                opacity={cloud.opacity}
              />
            ))
          )}
        </Svg>
      </Animated.View>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="veneraGround" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor="#9A5426" stopOpacity="1" />
            <Stop offset="100%" stopColor="#4A2412" stopOpacity="1" />
          </LinearGradient>
          <RadialGradient id="veneraHull" cx="35%" cy="30%" rx="70%" ry="70%">
            <Stop offset="0%" stopColor="#F4E6D2" stopOpacity="1" />
            <Stop offset="60%" stopColor="#B9AFA3" stopOpacity="1" />
            <Stop offset="100%" stopColor="#5E5650" stopOpacity="1" />
          </RadialGradient>
        </Defs>
        <Path d="M 0 46 L 10 44 L 20 46 L 30 43.5 L 42 45 L 54 43 L 64 45 L 64 64 L 0 64 Z" fill="url(#veneraGround)" />
        {ROCKS.map((rock) => (
          <Path key={rock.d} d={rock.d} fill="#3A1C0E" opacity={0.75} />
        ))}
        <G transform={LANDER_TILT}>
          <Ellipse cx={30} cy={45} rx={8} ry={1.8} fill="#2E160B" opacity={0.6} />
          <Path d="M 24 43 L 36 43 L 34 45 L 26 45 Z" fill="#8E857C" />
          <Circle cx={30} cy={37} r={6.5} fill="url(#veneraHull)" />
          <Path d="M 23.6 37 H 36.4" stroke="#7A7068" strokeWidth={0.8} />
          <Line x1={30} y1={30.5} x2={30} y2={25} stroke="#E9E1D6" strokeWidth={0.9} strokeLinecap="round" />
          <Circle cx={30} cy={24.6} r={0.9} fill="#E9E1D6" />
        </G>
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, signalStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={LANDER_TILT}>
            {SIGNAL_ARCS.map((arc) => (
              <Path key={arc} d={arc} stroke={color} strokeWidth={1.1} strokeLinecap="round" fill="none" />
            ))}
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
  clouds: {
    position: 'absolute',
    top: 0,
    left: 0,
  },
});
