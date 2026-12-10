import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, G, Line, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { JupiterPlanet } from './JupiterPlanet';
import { VoyagerProbe } from './VoyagerProbe';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const RECORD_VIEWBOX = 24;
const RECORD_SLOT = { left: 0.52, top: 0.58, size: 0.36 } as const;
const RECORD_SPIN_TIMING = { duration: 16000, easing: Easing.linear };
const FLOAT_TIMING = { duration: 3800, easing: Easing.inOut(Easing.sin) };

const STARS = [
  { x: 10, y: 8, r: 0.7 },
  { x: 36, y: 6, r: 0.6 },
  { x: 6, y: 52, r: 0.6 },
  { x: 30, y: 58, r: 0.5 },
  { x: 60, y: 34, r: 0.5 },
] as const;

const JUPITER = { cx: 56, cy: 11, r: 7.5 } as const;

const RECORD_GROOVES = [10.5, 9, 7.5, 6] as const;

const ENGRAVED_RAYS = [
  { x2: 4, y2: 3 },
  { x2: 5.5, y2: 6.5 },
  { x2: 7.5, y2: 4.5 },
  { x2: 3, y2: 7 },
] as const;

export const VoyagerIllustration = ({ size, color }: IllustrationProps) => {
  const spin = useActiveLoop(RECORD_SPIN_TIMING);
  const float = useActiveLoop(FLOAT_TIMING, true);

  const recordStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${spin.value * 360}deg` }],
  }));

  const probesStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (float.value - 0.5) * 2.5 }, { translateX: (float.value - 0.5) * 1.5 }],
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
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.65} />
        ))}
        <JupiterPlanet cx={JUPITER.cx} cy={JUPITER.cy} r={JUPITER.r} />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, probesStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <VoyagerProbe transform="translate(46 30) rotate(-8) scale(0.38)" opacity={0.75} />
          <VoyagerProbe transform="translate(24 22) rotate(-10)" />
        </Svg>
      </Animated.View>
      <Animated.View
        style={[
          styles.record,
          {
            left: size * RECORD_SLOT.left,
            top: size * RECORD_SLOT.top,
            width: size * RECORD_SLOT.size,
            height: size * RECORD_SLOT.size,
          },
          recordStyle,
        ]}
      >
        <Svg width="100%" height="100%" viewBox={`0 0 ${RECORD_VIEWBOX} ${RECORD_VIEWBOX}`}>
          <Defs>
            <RadialGradient id="goldenRecord" cx="40%" cy="35%" rx="70%" ry="70%">
              <Stop offset="0%" stopColor="#FFE8A3" stopOpacity="1" />
              <Stop offset="55%" stopColor={ILLUSTRATION_PALETTE.gold} stopOpacity="1" />
              <Stop offset="100%" stopColor="#8A5F14" stopOpacity="1" />
            </RadialGradient>
          </Defs>
          <Circle cx={12} cy={12} r={11.5} fill="url(#goldenRecord)" />
          {RECORD_GROOVES.map((radius) => (
            <Circle key={radius} cx={12} cy={12} r={radius} stroke="#8A5F14" strokeOpacity={0.35} strokeWidth={0.4} fill="none" />
          ))}
          <G transform="translate(4.5 4.5)">
            {ENGRAVED_RAYS.map((ray) => (
              <Line
                key={`${ray.x2}-${ray.y2}`}
                x1={0}
                y1={0}
                x2={ray.x2}
                y2={ray.y2}
                stroke="#7A520F"
                strokeWidth={0.45}
                strokeLinecap="round"
              />
            ))}
          </G>
          <Circle cx={12} cy={12} r={2.8} fill="#F6D27A" />
          <Circle cx={12} cy={12} r={0.7} fill={COLORS.background} />
        </Svg>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
  record: {
    position: 'absolute',
  },
});
