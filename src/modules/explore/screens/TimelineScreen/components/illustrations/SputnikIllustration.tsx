import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, Line, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const ORBIT_TIMING = { duration: 9000, easing: Easing.linear };
const BOB_TIMING = { duration: 2400, easing: Easing.inOut(Easing.sin) };
const SATELLITE_SLOT = { top: -0.025, left: 0.275, size: 0.36 } as const;

const ANTENNAS = [
  { x2: 2, y2: 30 },
  { x2: 5, y2: 40 },
  { x2: 10, y2: 22 },
  { x2: 14, y2: 34 },
] as const;

export const SputnikIllustration = ({ size, color }: IllustrationProps) => {
  const orbit = useActiveLoop(ORBIT_TIMING);
  const bob = useActiveLoop(BOB_TIMING, true);

  const orbitStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${orbit.value * 360}deg` }],
  }));

  const satelliteStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (bob.value - 0.5) * 3 }, { rotate: `${(bob.value - 0.5) * 8}deg` }],
  }));

  return (
    <View style={{ width: size, height: size }}>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="sputnikEarth" cx="40%" cy="35%" rx="65%" ry="65%">
            <Stop offset="0%" stopColor={COLORS.planets.earth} stopOpacity="0.9" />
            <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.oceanDeep} stopOpacity="1" />
          </RadialGradient>
        </Defs>
        <Circle cx={32} cy={32} r={30} fill={`${color}10`} />
        <Ellipse cx={32} cy={32} rx={25} ry={25} stroke={`${color}40`} strokeWidth={1} strokeDasharray="2 4" fill="none" />
        <Circle cx={32} cy={32} r={10} fill="url(#sputnikEarth)" />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, orbitStyle]}>
        <Animated.View
          style={[
            styles.satelliteSlot,
            {
              top: size * SATELLITE_SLOT.top,
              left: size * SATELLITE_SLOT.left,
              width: size * SATELLITE_SLOT.size,
              height: size * SATELLITE_SLOT.size,
            },
            satelliteStyle,
          ]}
        >
          <Svg width="100%" height="100%" viewBox="0 0 24 24">
            <Defs>
              <RadialGradient id="sputnikHull" cx="35%" cy="30%" rx="70%" ry="70%">
                <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
                <Stop offset="55%" stopColor={ILLUSTRATION_PALETTE.metal} stopOpacity="1" />
                <Stop offset="100%" stopColor="#6B6F7D" stopOpacity="1" />
              </RadialGradient>
            </Defs>
            {ANTENNAS.map((antenna) => (
              <Line
                key={`${antenna.x2}-${antenna.y2}`}
                x1={14}
                y1={10}
                x2={antenna.x2 - 2}
                y2={antenna.y2 * 0.6}
                stroke={ILLUSTRATION_PALETTE.metalHighlight}
                strokeWidth={0.9}
                strokeLinecap="round"
              />
            ))}
            <Circle cx={15} cy={9} r={5.5} fill="url(#sputnikHull)" />
          </Svg>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  satelliteSlot: {
    position: 'absolute',
  },
});
