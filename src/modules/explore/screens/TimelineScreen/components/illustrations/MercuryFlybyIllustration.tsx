import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const SUN_CENTER = { x: 4, y: 4 } as const;
const GLOW_TIMING = { duration: 2800, easing: Easing.inOut(Easing.sin) };
const DRIFT_TIMING = { duration: 4200, easing: Easing.inOut(Easing.sin) };

const STARS = [
  { x: 52, y: 10, r: 0.7 },
  { x: 58, y: 22, r: 0.6 },
  { x: 8, y: 50, r: 0.6 },
  { x: 16, y: 58, r: 0.5 },
] as const;

const CRATERS = [
  { cx: 44, cy: 46, rx: 3.2, ry: 2.4 },
  { cx: 54, cy: 42, rx: 2, ry: 1.5 },
  { cx: 38, cy: 56, rx: 2.4, ry: 1.8 },
  { cx: 50, cy: 53, rx: 4, ry: 3 },
  { cx: 60, cy: 50, rx: 1.6, ry: 1.2 },
] as const;

const PANELS = [{ x: 18.5 }, { x: 35.5 }] as const;
const PANEL_WIDTH = 10;

export const MercuryFlybyIllustration = ({ size, color }: IllustrationProps) => {
  const glow = useActiveLoop(GLOW_TIMING, true);
  const drift = useActiveLoop(DRIFT_TIMING, true);
  const scale = size / VIEWBOX;

  const glowStyle = useAnimatedStyle(() => ({
    opacity: 0.65 + glow.value * 0.35,
    transform: [{ scale: 0.94 + glow.value * 0.12 }],
  }));

  const probeStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: (drift.value - 0.5) * 4 },
      { translateY: (drift.value - 0.5) * 2 },
      { rotate: `${(drift.value - 0.5) * 6}deg` },
    ],
  }));

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Animated.View
        style={[
          StyleSheet.absoluteFill,
          { transformOrigin: [SUN_CENTER.x * scale, SUN_CENTER.y * scale, 0] },
          glowStyle,
        ]}
      >
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Defs>
            <RadialGradient id="marinerSunGlow" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0%" stopColor="#FFF4C2" stopOpacity="0.9" />
              <Stop offset="45%" stopColor="#FFC24D" stopOpacity="0.35" />
              <Stop offset="100%" stopColor={COLORS.primary} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={SUN_CENTER.x} cy={SUN_CENTER.y} r={32} fill="url(#marinerSunGlow)" />
        </Svg>
      </Animated.View>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <Defs>
          <RadialGradient id="marinerMercury" cx="20%" cy="15%" rx="85%" ry="85%">
            <Stop offset="0%" stopColor="#D8D3CC" stopOpacity="1" />
            <Stop offset="55%" stopColor="#8F8983" stopOpacity="1" />
            <Stop offset="100%" stopColor="#3E3A37" stopOpacity="1" />
          </RadialGradient>
        </Defs>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.6} />
        ))}
        <Circle cx={SUN_CENTER.x} cy={SUN_CENTER.y} r={12} fill="#FFE9A8" />
        <Circle cx={54} cy={58} r={24} fill="url(#marinerMercury)" />
        {CRATERS.map((crater) => (
          <G key={`${crater.cx}-${crater.cy}`}>
            <Ellipse cx={crater.cx} cy={crater.cy} rx={crater.rx} ry={crater.ry} fill="#5A5550" opacity={0.7} />
            <Path
              d={`M ${crater.cx - crater.rx} ${crater.cy} A ${crater.rx} ${crater.ry} 0 0 1 ${crater.cx + crater.rx} ${crater.cy}`}
              stroke="#E2DDD6"
              strokeWidth={0.5}
              opacity={0.6}
              fill="none"
            />
          </G>
        ))}
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, probeStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform="rotate(-18 32 30)">
            {PANELS.map((panel) => (
              <G key={panel.x}>
                <Rect x={panel.x} y={28} width={PANEL_WIDTH} height={4} rx={0.4} fill={ILLUSTRATION_PALETTE.solarPanel} />
                <Line
                  x1={panel.x + PANEL_WIDTH / 2}
                  y1={28}
                  x2={panel.x + PANEL_WIDTH / 2}
                  y2={32}
                  stroke={ILLUSTRATION_PALETTE.solarPanelLine}
                  strokeWidth={0.4}
                />
                <Line x1={panel.x} y1={30} x2={panel.x + PANEL_WIDTH} y2={30} stroke={ILLUSTRATION_PALETTE.solarPanelLine} strokeWidth={0.4} />
              </G>
            ))}
            <Path d="M 30 27 L 34 27 L 35.5 28.5 L 35.5 31.5 L 34 33 L 30 33 L 28.5 31.5 L 28.5 28.5 Z" fill={ILLUSTRATION_PALETTE.metal} />
            <Line x1={32} y1={33} x2={33.5} y2={37} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.6} />
            <Ellipse cx={33.8} cy={38} rx={2.6} ry={1.1} fill={ILLUSTRATION_PALETTE.dish} transform="rotate(20 33.8 38)" />
            <Line x1={32} y1={27} x2={32} y2={23} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.5} strokeLinecap="round" />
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
