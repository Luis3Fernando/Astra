import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, G, Line, Path, Rect } from 'react-native-svg';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { MarsSurface } from './MarsSurface';

const VIEWBOX = 64;
const LOOK_TIMING = { duration: 3600, easing: Easing.inOut(Easing.sin) };
const GLINT_TIMING = { duration: 2400, easing: Easing.inOut(Easing.sin) };
const LOOK_DEGREES = 12;
const HEAD_PIVOT = { x: 2, y: -10 } as const;
const NEAR_ROVER = { x: 22, y: 46, scale: 1.15 } as const;
const FAR_ROVER = { x: 49, y: 41.5, scale: 0.55 } as const;
const SPHERULE_COLOR = '#6F86A6';
const SPHERULE_GLINT = '#C9D6E8';

const HILLS_PATH = 'M 0 41 Q 16 36 30 39 Q 46 35 64 38.5 L 64 46 L 0 46 Z';

const ROCKS = [
  { cx: 8, cy: 54, rx: 2.4, ry: 1.3 },
  { cx: 56, cy: 52, rx: 2.8, ry: 1.5 },
  { cx: 26, cy: 61, rx: 2, ry: 1 },
] as const;

const SPHERULES = [
  { cx: 36, cy: 55, r: 0.9 },
  { cx: 38.6, cy: 56.4, r: 0.7 },
  { cx: 41, cy: 54.8, r: 1 },
  { cx: 43.4, cy: 57, r: 0.75 },
  { cx: 39.4, cy: 58.6, r: 0.85 },
  { cx: 45.6, cy: 55.6, r: 0.65 },
] as const;

const WHEELS = [-7, 0, 7] as const;

const roverTransform = (rover: { x: number; y: number; scale: number }) =>
  `translate(${rover.x} ${rover.y}) scale(${rover.scale})`;

interface RoverBodyProps {
  transform: string;
  opacity?: number;
}

const RoverBody = ({ transform, opacity = 1 }: RoverBodyProps) => (
  <G transform={transform} opacity={opacity}>
    <Path d="M -7 5 L -3.5 2.6 L 0 5 M -3.5 2.6 L 3.5 2.6 L 7 5" stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.6} fill="none" />
    {WHEELS.map((x) => (
      <Circle key={x} cx={x} cy={5} r={1.8} fill={ILLUSTRATION_PALETTE.engine} />
    ))}
    <Rect x={-4.5} y={-1} width={9} height={3.6} rx={0.5} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Path d="M -10 -1.6 L 10 -1.6 L 8.5 -0.2 L -8.5 -0.2 Z" fill={ILLUSTRATION_PALETTE.solarPanel} />
    <Line x1={-10} y1={-1.6} x2={10} y2={-1.6} stroke={ILLUSTRATION_PALETTE.solarPanelLine} strokeWidth={0.4} />
    <Line x1={HEAD_PIVOT.x} y1={-1.6} x2={HEAD_PIVOT.x} y2={HEAD_PIVOT.y} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.8} />
    <Line x1={-3} y1={-1.6} x2={-3.8} y2={-6.4} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.4} />
  </G>
);

const CameraHead = () => (
  <>
    <Rect x={HEAD_PIVOT.x - 2} y={HEAD_PIVOT.y - 1.6} width={4} height={1.8} rx={0.4} fill={ILLUSTRATION_PALETTE.metal} />
    <Circle cx={HEAD_PIVOT.x - 1} cy={HEAD_PIVOT.y - 0.7} r={0.45} fill={ILLUSTRATION_PALETTE.window} />
    <Circle cx={HEAD_PIVOT.x + 1} cy={HEAD_PIVOT.y - 0.7} r={0.45} fill={ILLUSTRATION_PALETTE.window} />
  </>
);

export const TwinRoversIllustration = ({ size, color }: IllustrationProps) => {
  const look = useActiveLoop(LOOK_TIMING, true);
  const glint = useActiveLoop(GLINT_TIMING, true);
  const scale = size / VIEWBOX;
  const pivotX = (NEAR_ROVER.x + HEAD_PIVOT.x * NEAR_ROVER.scale) * scale;
  const pivotY = (NEAR_ROVER.y + HEAD_PIVOT.y * NEAR_ROVER.scale) * scale;

  const headStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${(look.value - 0.5) * 2 * LOOK_DEGREES}deg` }],
  }));

  const glintStyle = useAnimatedStyle(() => ({
    opacity: 0.3 + glint.value * 0.7,
  }));

  return (
    <View style={[styles.frame, { width: size, height: size, borderRadius: size / 2 }]}>
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        <MarsSurface hillsPath={HILLS_PATH} rocks={ROCKS} />
        {SPHERULES.map((sphere) => (
          <Circle key={`${sphere.cx}-${sphere.cy}`} cx={sphere.cx} cy={sphere.cy} r={sphere.r} fill={SPHERULE_COLOR} />
        ))}
        <RoverBody transform={roverTransform(FAR_ROVER)} opacity={0.85} />
        <G transform={roverTransform(FAR_ROVER)} opacity={0.85}>
          <CameraHead />
        </G>
        <RoverBody transform={roverTransform(NEAR_ROVER)} />
        <Circle
          cx={NEAR_ROVER.x - 3.8 * NEAR_ROVER.scale}
          cy={NEAR_ROVER.y - 6.6 * NEAR_ROVER.scale}
          r={0.55}
          fill={color}
        />
      </Svg>
      <Animated.View style={[StyleSheet.absoluteFill, glintStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          {SPHERULES.map((sphere) => (
            <Circle
              key={`${sphere.cx}-${sphere.cy}`}
              cx={sphere.cx - sphere.r * 0.3}
              cy={sphere.cy - sphere.r * 0.3}
              r={sphere.r * 0.35}
              fill={SPHERULE_GLINT}
            />
          ))}
        </Svg>
      </Animated.View>
      <Animated.View
        style={[StyleSheet.absoluteFill, { transformOrigin: [pivotX, pivotY, 0] }, headStyle]}
      >
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <G transform={roverTransform(NEAR_ROVER)}>
            <CameraHead />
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
