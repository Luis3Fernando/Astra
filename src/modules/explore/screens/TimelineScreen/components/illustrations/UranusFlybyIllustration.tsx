import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Path, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ringFrontHalfPath } from './illustration.geometry';
import { VoyagerProbe } from './VoyagerProbe';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const PLANET = { cx: 28, cy: 34, r: 12 } as const;
const AXIS_TILT = 82;
const SYSTEM_TRANSFORM = `translate(${PLANET.cx} ${PLANET.cy}) rotate(${AXIS_TILT})`;
const RING_COLOR = '#D6F3FF';
const PASS_TIMING = { duration: 4600, easing: Easing.inOut(Easing.sin) };
const TWINKLE_TIMING = { duration: 2600, easing: Easing.inOut(Easing.sin) };

const RINGS = [
  { rx: 20, ry: 4.6, opacity: 0.55, width: 0.9 },
  { rx: 17, ry: 3.9, opacity: 0.35, width: 0.6 },
] as const;

const MOONS = [
  { angle: 0.35, rx: 27, ry: 6.2, r: 1.4 },
  { angle: 2.6, rx: 25, ry: 5.8, r: 1.2 },
  { angle: 3.6, rx: 29, ry: 6.6, r: 1.5 },
  { angle: 5.4, rx: 23, ry: 5.4, r: 1.1 },
  { angle: 1.6, rx: 24, ry: 5.6, r: 0.9 },
] as const;

const STARS = [
  { x: 52, y: 52, r: 0.7 },
  { x: 8, y: 14, r: 0.6 },
  { x: 58, y: 40, r: 0.5 },
  { x: 12, y: 56, r: 0.6 },
] as const;

export const UranusFlybyIllustration = ({ size, color }: IllustrationProps) => {
  const pass = useActiveLoop(PASS_TIMING, true);
  const twinkle = useActiveLoop(TWINKLE_TIMING, true);

  const probeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: (pass.value - 0.5) * 5 }, { translateY: (pass.value - 0.5) * -2 }],
  }));

  const moonsStyle = useAnimatedStyle(() => ({
    opacity: 0.55 + twinkle.value * 0.45,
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
          <RadialGradient id="uranusBody" cx="35%" cy="30%" rx="75%" ry="75%">
            <Stop offset="0%" stopColor="#D2F6FF" stopOpacity="1" />
            <Stop offset="50%" stopColor={COLORS.planets.uranus} stopOpacity="1" />
            <Stop offset="100%" stopColor="#24647D" stopOpacity="1" />
          </RadialGradient>
        </Defs>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.6} />
        ))}
        <G transform={SYSTEM_TRANSFORM}>
          {RINGS.map((ring) => (
            <Ellipse
              key={ring.rx}
              cx={0}
              cy={0}
              rx={ring.rx}
              ry={ring.ry}
              stroke={RING_COLOR}
              strokeOpacity={ring.opacity}
              strokeWidth={ring.width}
              fill="none"
            />
          ))}
        </G>
        <Circle cx={PLANET.cx} cy={PLANET.cy} r={PLANET.r} fill="url(#uranusBody)" />
        <G transform={SYSTEM_TRANSFORM}>
          {RINGS.map((ring) => (
            <Path
              key={ring.rx}
              d={ringFrontHalfPath(ring.rx, ring.ry)}
              stroke={RING_COLOR}
              strokeOpacity={ring.opacity + 0.2}
              strokeWidth={ring.width}
              fill="none"
            />
          ))}
        </G>
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, moonsStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={SYSTEM_TRANSFORM}>
            {MOONS.map((moon) => (
              <Circle
                key={moon.angle}
                cx={moon.rx * Math.cos(moon.angle)}
                cy={moon.ry * Math.sin(moon.angle)}
                r={moon.r}
                fill={ILLUSTRATION_PALETTE.metal}
              />
            ))}
          </G>
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, probeStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <VoyagerProbe transform="translate(50 20) rotate(-14) scale(0.48)" />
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
