import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, Path, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const EARTH_VIEWBOX = 72;
const EARTH_RADIUS = EARTH_VIEWBOX / 2;
const EARTH_CENTER = { x: 32, y: 80 } as const;
const SPIN_TIMING = { duration: 24000, easing: Easing.linear };
const BOB_TIMING = { duration: 2600, easing: Easing.inOut(Easing.sin) };

const STARS = [
  { x: 12, y: 14, r: 0.7 },
  { x: 50, y: 10, r: 0.9 },
  { x: 56, y: 22, r: 0.6 },
  { x: 8, y: 30, r: 0.6 },
  { x: 22, y: 6, r: 0.5 },
] as const;

const CONTINENTS = [
  { cx: 36, cy: 9, rx: 9, ry: 4, rotation: -10 },
  { cx: 62, cy: 30, rx: 4, ry: 8, rotation: 20 },
  { cx: 50, cy: 58, rx: 8, ry: 5, rotation: 35 },
  { cx: 14, cy: 54, rx: 6, ry: 9, rotation: -25 },
  { cx: 10, cy: 22, rx: 5, ry: 4, rotation: 10 },
] as const;

const ANTENNAS = [
  { x2: -4, y2: -16 },
  { x2: 4, y2: -16 },
] as const;

export const VostokIllustration = ({ size, color }: IllustrationProps) => {
  const spin = useActiveLoop(SPIN_TIMING);
  const bob = useActiveLoop(BOB_TIMING, true);
  const scale = size / VIEWBOX;
  const earthSize = EARTH_VIEWBOX * scale;

  const earthStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value * 360}deg` }],
  }));

  const craftStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (bob.value - 0.5) * 2.5 }, { rotate: `${(bob.value - 0.5) * 6}deg` }],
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
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.7} />
        ))}
      </Svg>
      <Animated.View
        style={[
          styles.earth,
          {
            width: earthSize,
            height: earthSize,
            left: (EARTH_CENTER.x - EARTH_RADIUS) * scale,
            top: (EARTH_CENTER.y - EARTH_RADIUS) * scale,
          },
          earthStyle,
        ]}
      >
        <Svg width={earthSize} height={earthSize} viewBox={`0 0 ${EARTH_VIEWBOX} ${EARTH_VIEWBOX}`}>
          <Circle cx={EARTH_RADIUS} cy={EARTH_RADIUS} r={EARTH_RADIUS} fill={COLORS.planets.earth} />
          {CONTINENTS.map((land) => (
            <Ellipse
              key={`${land.cx}-${land.cy}`}
              cx={land.cx}
              cy={land.cy}
              rx={land.rx}
              ry={land.ry}
              fill={ILLUSTRATION_PALETTE.land}
              opacity={0.85}
              transform={`rotate(${land.rotation} ${land.cx} ${land.cy})`}
            />
          ))}
        </Svg>
      </Animated.View>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="vostokShade" cx="50%" cy="15%" rx="60%" ry="60%">
            <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0" />
            <Stop offset="100%" stopColor={COLORS.background} stopOpacity="0.55" />
          </RadialGradient>
        </Defs>
        <Circle cx={EARTH_CENTER.x} cy={EARTH_CENTER.y} r={EARTH_RADIUS} fill="url(#vostokShade)" />
        <Circle
          cx={EARTH_CENTER.x}
          cy={EARTH_CENTER.y}
          r={EARTH_RADIUS + 1.5}
          stroke={ILLUSTRATION_PALETTE.atmosphere}
          strokeWidth={1.5}
          opacity={0.45}
          fill="none"
        />
        <Path d="M 44 32 Q 52 34 59 39" stroke={`${color}66`} strokeWidth={1} strokeDasharray="1.5 3" strokeLinecap="round" fill="none" />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, craftStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Defs>
            <RadialGradient id="vostokHull" cx="35%" cy="30%" rx="70%" ry="70%">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
              <Stop offset="60%" stopColor={ILLUSTRATION_PALETTE.metalSheen} stopOpacity="1" />
              <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.metalDarkest} stopOpacity="1" />
            </RadialGradient>
          </Defs>
          <G transform="translate(31 25) rotate(-65)">
            {ANTENNAS.map((antenna) => (
              <Line
                key={antenna.x2}
                x1={0}
                y1={-10}
                x2={antenna.x2}
                y2={antenna.y2}
                stroke={ILLUSTRATION_PALETTE.metalHighlight}
                strokeWidth={0.8}
                strokeLinecap="round"
              />
            ))}
            <Path d="M -5 1 L 5 1 L 7.5 11 L -7.5 11 Z" fill={ILLUSTRATION_PALETTE.metalDeep} />
            <Path d="M -6 5 L 6 5 L 6.6 7.5 L -6.6 7.5 Z" fill={ILLUSTRATION_PALETTE.metalShade} />
            <Path d="M -2.5 11 L 2.5 11 L 3.5 14 L -3.5 14 Z" fill={ILLUSTRATION_PALETTE.engine} />
            <Circle cx={0} cy={-4} r={7} fill="url(#vostokHull)" />
            <Circle cx={2.6} cy={-5} r={1.9} fill={ILLUSTRATION_PALETTE.window} />
            <Circle cx={3.1} cy={-5.6} r={0.6} fill="#FFFFFF" opacity={0.9} />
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
  earth: {
    position: 'absolute',
  },
});
