import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, Extrapolation, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, RadialGradient, Rect, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const STATION_TRANSFORM = 'translate(32 25) rotate(-8)';
const DRIFT_TIMING = { duration: 4200, easing: Easing.inOut(Easing.sin) };
const BLINK_TIMING = { duration: 2400, easing: Easing.linear };
const BLINK_WINDOW = [0, 0.15, 0.5, 0.65] as const;
const WINDOW_LIGHT = '#FFD27A';

const STARS = [
  { x: 8, y: 10, r: 0.7 },
  { x: 54, y: 8, r: 0.6 },
  { x: 60, y: 30, r: 0.5 },
  { x: 4, y: 34, r: 0.5 },
] as const;

const ARRAY_COLUMNS = [-21, -15.5, 15.5, 21] as const;
const ARRAY_WINGS = [
  { y: -11.4, height: 9.6 },
  { y: 1.8, height: 9.6 },
] as const;
const ARRAY_WIDTH = 4.2;
const ARRAY_GRID = [0.33, 0.66] as const;

const RADIATORS = [{ x: -10.5 }, { x: 7.5 }] as const;

export const SpaceStationIllustration = ({ size, color }: IllustrationProps) => {
  const drift = useActiveLoop(DRIFT_TIMING, true);
  const blink = useActiveLoop(BLINK_TIMING);

  const stationStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (drift.value - 0.5) * 2.2 }, { rotate: `${(drift.value - 0.5) * 3}deg` }],
  }));

  const lightStyle = useAnimatedStyle(() => ({
    opacity: interpolate(blink.value, [...BLINK_WINDOW], [0.25, 1, 1, 0.25], Extrapolation.CLAMP),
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
          <RadialGradient id="issEarth" cx="50%" cy="8%" rx="70%" ry="70%">
            <Stop offset="0%" stopColor={ILLUSTRATION_PALETTE.oceanLight} stopOpacity="1" />
            <Stop offset="45%" stopColor={COLORS.planets.earth} stopOpacity="1" />
            <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.oceanDeep} stopOpacity="1" />
          </RadialGradient>
        </Defs>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.6} />
        ))}
        <Circle cx={32} cy={96} r={50} fill="url(#issEarth)" />
        <Ellipse cx={20} cy={52} rx={7} ry={2.4} fill={ILLUSTRATION_PALETTE.land} opacity={0.8} transform="rotate(-12 20 52)" />
        <Ellipse cx={44} cy={56} rx={5} ry={2} fill={ILLUSTRATION_PALETTE.land} opacity={0.7} transform="rotate(10 44 56)" />
        <Circle cx={32} cy={96} r={51.5} stroke={ILLUSTRATION_PALETTE.atmosphere} strokeWidth={1.3} opacity={0.45} fill="none" />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, stationStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={STATION_TRANSFORM}>
            {ARRAY_COLUMNS.map((x) =>
              ARRAY_WINGS.map((wing) => (
                <G key={`${x}-${wing.y}`}>
                  <Rect
                    x={x - ARRAY_WIDTH / 2}
                    y={wing.y}
                    width={ARRAY_WIDTH}
                    height={wing.height}
                    rx={0.3}
                    fill={ILLUSTRATION_PALETTE.gold}
                  />
                  {ARRAY_GRID.map((fraction) => (
                    <Line
                      key={fraction}
                      x1={x - ARRAY_WIDTH / 2}
                      y1={wing.y + wing.height * fraction}
                      x2={x + ARRAY_WIDTH / 2}
                      y2={wing.y + wing.height * fraction}
                      stroke={ILLUSTRATION_PALETTE.goldShade}
                      strokeWidth={0.35}
                    />
                  ))}
                  <Line x1={x} y1={wing.y} x2={x} y2={wing.y + wing.height} stroke={ILLUSTRATION_PALETTE.goldShade} strokeWidth={0.35} />
                </G>
              ))
            )}
            <Rect x={-23} y={-0.9} width={46} height={1.8} rx={0.4} fill={ILLUSTRATION_PALETTE.metalShade} />
            {RADIATORS.map((radiator) => (
              <Rect
                key={radiator.x}
                x={radiator.x}
                y={1.2}
                width={3}
                height={5.2}
                rx={0.3}
                fill={ILLUSTRATION_PALETTE.dish}
              />
            ))}
            <Rect x={-6.5} y={-3.6} width={13} height={3.2} rx={1.4} fill={ILLUSTRATION_PALETTE.metal} />
            <Rect x={-1.9} y={-9.5} width={3.8} height={19} rx={1.5} fill={ILLUSTRATION_PALETTE.metalHighlight} />
            <Line x1={-1.9} y1={-5.5} x2={1.9} y2={-5.5} stroke={ILLUSTRATION_PALETTE.metalDark} strokeWidth={0.4} />
            <Line x1={-1.9} y1={4.5} x2={1.9} y2={4.5} stroke={ILLUSTRATION_PALETTE.metalDark} strokeWidth={0.4} />
            <Circle cx={0} cy={11.2} r={1.5} fill={ILLUSTRATION_PALETTE.metalDeep} />
            <Circle cx={0.6} cy={-7.4} r={0.75} fill={ILLUSTRATION_PALETTE.window} />
          </G>
        </Svg>
        <Animated.View style={[StyleSheet.absoluteFill, lightStyle]}>
          <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
            <G transform={STATION_TRANSFORM}>
              <Circle cx={0.6} cy={-7.4} r={1.6} fill={WINDOW_LIGHT} opacity={0.35} />
              <Circle cx={0.6} cy={-7.4} r={0.7} fill={WINDOW_LIGHT} />
            </G>
          </Svg>
        </Animated.View>
      </Animated.View>
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
});
