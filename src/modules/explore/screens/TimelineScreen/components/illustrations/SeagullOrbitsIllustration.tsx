import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, Path, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const CENTER = { x: 32, y: 36 } as const;
const ORBIT_TILTS = [0, 60, -60] as const;
const ORBIT_SPIN_TIMING = { duration: 30000, easing: Easing.linear };
const FLAP_TIMING = { duration: 850, easing: Easing.inOut(Easing.sin) };
const GLIDE_TIMING = { duration: 3200, easing: Easing.inOut(Easing.sin) };
const GULL_SLOT = { left: 0.1, top: 0.06, size: 0.34 } as const;

const STARS = [
  { x: 50, y: 10, r: 0.8 },
  { x: 56, y: 52, r: 0.6 },
  { x: 9, y: 44, r: 0.7 },
  { x: 44, y: 58, r: 0.5 },
] as const;

export const SeagullOrbitsIllustration = ({ size, color }: IllustrationProps) => {
  const spin = useActiveLoop(ORBIT_SPIN_TIMING);
  const flap = useActiveLoop(FLAP_TIMING, true);
  const glide = useActiveLoop(GLIDE_TIMING, true);

  const orbitsStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value * 360}deg` }],
  }));

  const gullStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: (glide.value - 0.5) * 4 },
      { translateY: (glide.value - 0.5) * -2 },
      { scaleY: 0.55 + flap.value * 0.5 },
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
        <Defs>
          <RadialGradient id="chaikaEarth" cx="38%" cy="32%" rx="70%" ry="70%">
            <Stop offset="0%" stopColor={ILLUSTRATION_PALETTE.oceanLight} stopOpacity="1" />
            <Stop offset="55%" stopColor={COLORS.planets.earth} stopOpacity="1" />
            <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.oceanDeep} stopOpacity="1" />
          </RadialGradient>
        </Defs>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.7} />
        ))}
        <Circle cx={CENTER.x} cy={CENTER.y} r={9} fill="url(#chaikaEarth)" />
        <Ellipse cx={CENTER.x - 2} cy={CENTER.y - 2} rx={3.5} ry={2.2} fill={ILLUSTRATION_PALETTE.land} opacity={0.85} />
        <Ellipse cx={CENTER.x + 3} cy={CENTER.y + 4} rx={2} ry={1.4} fill={ILLUSTRATION_PALETTE.land} opacity={0.75} />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, orbitsStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          {ORBIT_TILTS.map((tilt) => (
            <Ellipse
              key={tilt}
              cx={CENTER.x}
              cy={CENTER.y}
              rx={23}
              ry={8}
              stroke={color}
              strokeOpacity={0.45}
              strokeWidth={0.9}
              strokeDasharray="2 2.5"
              fill="none"
              transform={`rotate(${tilt} ${CENTER.x} ${CENTER.y})`}
            />
          ))}
          <Circle cx={CENTER.x + 23} cy={CENTER.y} r={2.6} fill={ILLUSTRATION_PALETTE.metalHighlight} />
          <Circle cx={CENTER.x + 23.6} cy={CENTER.y - 0.6} r={0.8} fill={ILLUSTRATION_PALETTE.window} />
        </Svg>
      </Animated.View>
      <Animated.View
        style={[
          styles.gull,
          {
            left: size * GULL_SLOT.left,
            top: size * GULL_SLOT.top,
            width: size * GULL_SLOT.size,
            height: size * GULL_SLOT.size,
          },
          gullStyle,
        ]}
      >
        <Svg width="100%" height="100%" viewBox="0 0 24 24">
          <Path
            d="M 2 13 Q 7 6 12 12 Q 17 6 22 13"
            stroke={COLORS.textPrimary}
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
            fill="none"
          />
        </Svg>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
  gull: {
    position: 'absolute',
  },
});
