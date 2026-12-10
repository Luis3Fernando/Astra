import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, interpolate, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const COMET_COLOR = '#4E4A46';
const COMET_HIGHLIGHT = '#7A746C';
const COMET_SHADOW = '#36332F';
const GAS_COLOR = '#CFE6FF';
const DESCENT_TIMING = { duration: 6400, easing: Easing.linear };
const GAS_TIMING = { duration: 3000, easing: Easing.inOut(Easing.sin) };
const DESCENT_STEPS = [0, 0.1, 0.6, 0.85, 1];
const DESCENT_TRAVEL = [0, 0.18, 1, 1, 1];
const DESCENT_OPACITY = [0, 1, 1, 1, 0];
const DESCENT_START = { x: 17, y: 25 } as const;
const DESCENT_END = { x: 40, y: 34.4 } as const;
const ROSETTA_TRANSFORM = 'translate(16 19) rotate(-8) scale(0.7)';

const COMET_LOBES = [
  { cx: 37, cy: 47, rx: 13, ry: 8.5, rotation: 0 },
  { cx: 29, cy: 43.5, rx: 5, ry: 4, rotation: 0 },
  { cx: 23, cy: 38.5, rx: 7.5, ry: 6, rotation: -20 },
] as const;

const COMET_HIGHLIGHTS = [
  { cx: 33, cy: 42.5, rx: 7, ry: 2.6 },
  { cx: 21, cy: 35.5, rx: 4, ry: 1.8 },
] as const;

const COMET_ROCKS = [
  { cx: 44, cy: 49, r: 1 },
  { cx: 31, cy: 51, r: 0.8 },
  { cx: 25, cy: 41, r: 0.7 },
  { cx: 47, cy: 44, r: 0.6 },
] as const;

const GAS_WISPS = [
  { d: 'M 45 41 Q 55 34 66 23 L 66 33 Q 57 39 48 45 Z', opacity: 0.18 },
  { d: 'M 47 43 Q 57 39 66 34 L 66 39 Q 58 42 49 46 Z', opacity: 0.12 },
] as const;

const STARS = [
  { x: 40, y: 10, r: 0.6 },
  { x: 52, y: 16, r: 0.5 },
  { x: 8, y: 34, r: 0.5 },
  { x: 30, y: 6, r: 0.4 },
] as const;

const PANEL_SIDES = [-1, 1] as const;
const PANEL_GRID = [7, 10, 13] as const;
const PHILAE_LEGS = [-2.6, 0, 2.6] as const;

const RosettaProbe = () => (
  <G transform={ROSETTA_TRANSFORM}>
    {PANEL_SIDES.map((side) => (
      <G key={side}>
        <Line x1={side * 2.5} y1={0} x2={side * 4} y2={0} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.6} />
        <Rect x={side > 0 ? 4 : -15} y={-1.3} width={11} height={2.6} fill={ILLUSTRATION_PALETTE.solarPanel} />
        {PANEL_GRID.map((x) => (
          <Line
            key={x}
            x1={side * x}
            y1={-1.3}
            x2={side * x}
            y2={1.3}
            stroke={ILLUSTRATION_PALETTE.solarPanelLine}
            strokeWidth={0.3}
          />
        ))}
      </G>
    ))}
    <Rect x={-2.5} y={-2.2} width={5} height={4.4} rx={0.4} fill={ILLUSTRATION_PALETTE.gold} />
    <Rect x={-2.5} y={0.8} width={5} height={1.4} fill={ILLUSTRATION_PALETTE.goldShade} />
    <Line x1={0} y1={-2.2} x2={0} y2={-3.6} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.5} />
    <Ellipse cx={0} cy={-4} rx={2.4} ry={0.9} fill={ILLUSTRATION_PALETTE.dish} />
  </G>
);

const PhilaeLander = ({ color }: Pick<IllustrationProps, 'color'>) => (
  <G transform={`translate(${DESCENT_START.x} ${DESCENT_START.y})`}>
    {PHILAE_LEGS.map((x) => (
      <G key={x}>
        <Line x1={x * 0.4} y1={1} x2={x} y2={2.6} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.4} />
        <Circle cx={x} cy={2.7} r={0.35} fill={ILLUSTRATION_PALETTE.metalShade} />
      </G>
    ))}
    <Rect x={-1.8} y={-1.4} width={3.6} height={2.6} rx={0.3} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Rect x={-1.8} y={-1.4} width={3.6} height={1} fill={ILLUSTRATION_PALETTE.solarPanel} />
    <Circle cx={0} cy={-2} r={0.4} fill={color} />
  </G>
);

export const CometLandingIllustration = ({ size, color }: IllustrationProps) => {
  const descent = useActiveLoop(DESCENT_TIMING);
  const gas = useActiveLoop(GAS_TIMING, true);
  const unit = size / VIEWBOX;
  const travelX = (DESCENT_END.x - DESCENT_START.x) * unit;
  const travelY = (DESCENT_END.y - DESCENT_START.y) * unit;

  const philaeStyle = useAnimatedStyle(() => {
    const travel = interpolate(descent.value, DESCENT_STEPS, DESCENT_TRAVEL);
    return {
      opacity: interpolate(descent.value, DESCENT_STEPS, DESCENT_OPACITY),
      transform: [{ translateX: travel * travelX }, { translateY: travel * travelY }],
    };
  });

  const gasStyle = useAnimatedStyle(() => ({
    opacity: 0.55 + gas.value * 0.45,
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
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.55} />
        ))}
        <RosettaProbe />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, gasStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          {GAS_WISPS.map((wisp) => (
            <Path key={wisp.d} d={wisp.d} fill={GAS_COLOR} opacity={wisp.opacity} />
          ))}
        </Svg>
      </Animated.View>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        {COMET_LOBES.map((lobe) => (
          <Ellipse
            key={`${lobe.cx}-${lobe.cy}`}
            cx={lobe.cx}
            cy={lobe.cy}
            rx={lobe.rx}
            ry={lobe.ry}
            fill={COMET_COLOR}
            transform={`rotate(${lobe.rotation} ${lobe.cx} ${lobe.cy})`}
          />
        ))}
        {COMET_HIGHLIGHTS.map((highlight) => (
          <Ellipse
            key={`${highlight.cx}-${highlight.cy}`}
            cx={highlight.cx}
            cy={highlight.cy}
            rx={highlight.rx}
            ry={highlight.ry}
            fill={COMET_HIGHLIGHT}
            opacity={0.45}
          />
        ))}
        {COMET_ROCKS.map((rock) => (
          <Circle key={`${rock.cx}-${rock.cy}`} cx={rock.cx} cy={rock.cy} r={rock.r} fill={COMET_SHADOW} />
        ))}
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, philaeStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <PhilaeLander color={color} />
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
