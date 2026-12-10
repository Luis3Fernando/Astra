import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const TETHER_ANCHOR = { x: 30, y: 20 } as const;
const SWING_TIMING = { duration: 3400, easing: Easing.inOut(Easing.sin) };
const SWING_DEGREES = 7;
const SUIT_COLOR = '#EEF0F5';

const STARS = [
  { x: 52, y: 10, r: 0.8 },
  { x: 58, y: 24, r: 0.6 },
  { x: 8, y: 40, r: 0.7 },
  { x: 20, y: 52, r: 0.5 },
] as const;

const LIMBS = [
  { x1: -4, y1: -2, x2: -7.5, y2: -6.5 },
  { x1: 4, y1: -2, x2: 8, y2: 1 },
  { x1: -2, y1: 5, x2: -3.5, y2: 10.5 },
  { x1: 2, y1: 5, x2: 4.5, y2: 10 },
] as const;

export const SpacewalkIllustration = ({ size, color }: IllustrationProps) => {
  const swing = useActiveLoop(SWING_TIMING, true);
  const scale = size / VIEWBOX;

  const swingStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${(swing.value - 0.5) * 2 * SWING_DEGREES}deg` }],
  }));

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="voskhodEarth" cx="30%" cy="20%" rx="75%" ry="75%">
            <Stop offset="0%" stopColor={ILLUSTRATION_PALETTE.oceanLight} stopOpacity="1" />
            <Stop offset="50%" stopColor={COLORS.planets.earth} stopOpacity="1" />
            <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.oceanDeep} stopOpacity="1" />
          </RadialGradient>
          <RadialGradient id="voskhodHull" cx="35%" cy="30%" rx="70%" ry="70%">
            <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <Stop offset="60%" stopColor={ILLUSTRATION_PALETTE.metalSheen} stopOpacity="1" />
            <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.metalDarkest} stopOpacity="1" />
          </RadialGradient>
        </Defs>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.7} />
        ))}
        <Circle cx={72} cy={88} r={40} fill="url(#voskhodEarth)" />
        <Circle cx={72} cy={88} r={41.5} stroke={ILLUSTRATION_PALETTE.atmosphere} strokeWidth={1.2} opacity={0.45} fill="none" />
        <Path d="M 6 26 L 13 15 L 14 27 Z" fill={ILLUSTRATION_PALETTE.metalDeep} />
        <Line x1={16} y1={13} x2={11} y2={6} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.8} strokeLinecap="round" />
        <Circle cx={18} cy={20} r={7} fill="url(#voskhodHull)" />
        <Rect x={23} y={17} width={7} height={6} rx={1.5} fill={ILLUSTRATION_PALETTE.metalShade} />
        <Ellipse cx={30} cy={20} rx={1.2} ry={3} fill={ILLUSTRATION_PALETTE.engine} />
      </Svg>
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { transformOrigin: [TETHER_ANCHOR.x * scale, TETHER_ANCHOR.y * scale, 0] },
          swingStyle,
        ]}
      >
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Path
            d={`M ${TETHER_ANCHOR.x} ${TETHER_ANCHOR.y} C 38 17, 33 31, 38.4 36`}
            stroke={color}
            strokeWidth={1}
            strokeLinecap="round"
            fill="none"
          />
          <G transform="translate(44 38) rotate(20)">
            <Rect x={-6.5} y={-3} width={3} height={7} rx={1} fill={ILLUSTRATION_PALETTE.metalShade} />
            {LIMBS.map((limb) => (
              <Line
                key={`${limb.x2}-${limb.y2}`}
                x1={limb.x1}
                y1={limb.y1}
                x2={limb.x2}
                y2={limb.y2}
                stroke={SUIT_COLOR}
                strokeWidth={2.6}
                strokeLinecap="round"
              />
            ))}
            <Rect x={-4} y={-4} width={8} height={9.5} rx={3} fill={SUIT_COLOR} />
            <Circle cx={0} cy={-7.5} r={4} fill={SUIT_COLOR} />
            <Ellipse cx={0.8} cy={-7.5} rx={2.6} ry={2} fill={ILLUSTRATION_PALETTE.window} />
            <Circle cx={1.8} cy={-8.2} r={0.6} fill="#FFFFFF" opacity={0.9} />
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
});
