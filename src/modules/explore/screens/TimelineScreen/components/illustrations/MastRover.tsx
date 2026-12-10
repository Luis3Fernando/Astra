import React from 'react';
import { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

export const MAST_ROVER_LENS = { x: 6.2, y: -14.2 } as const;

const WHEELS = [-8, -1, 6] as const;
const RTG_FINS = [-9.5, -10.6] as const;

interface Props extends Pick<IllustrationProps, 'color'> {
  transform: string;
}

export const MastRover = ({ transform, color }: Props) => (
  <G transform={transform}>
    <Path d="M -7 -2 L -11 -5 L -12 -3.6 L -8 -0.6 Z" fill={ILLUSTRATION_PALETTE.metalDarkest} />
    {RTG_FINS.map((x) => (
      <Line key={x} x1={x} y1={-4.6} x2={x + 1} y2={-2.1} stroke={ILLUSTRATION_PALETTE.metalDark} strokeWidth={0.35} />
    ))}
    <Path
      d="M -8 4 L -4.5 0.8 L -1 4 M -4.5 0.8 L 2.5 0.8 L 6 4"
      stroke={ILLUSTRATION_PALETTE.metalShade}
      strokeWidth={0.7}
      fill="none"
    />
    {WHEELS.map((x) => (
      <G key={x}>
        <Circle cx={x} cy={4} r={2.4} fill={ILLUSTRATION_PALETTE.engine} />
        <Circle cx={x} cy={4} r={0.8} fill={ILLUSTRATION_PALETTE.metalDark} />
      </G>
    ))}
    <Rect x={-7} y={-3} width={13} height={4} rx={0.6} fill={ILLUSTRATION_PALETTE.metal} />
    <Line x1={-7} y1={-3} x2={6} y2={-3} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={0.5} />
    <Line x1={-4} y1={-3} x2={-4} y2={-4.4} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.4} />
    <Ellipse cx={-4} cy={-4.6} rx={1.6} ry={0.6} fill={ILLUSTRATION_PALETTE.metalDeep} />
    <Path d="M 6 -1 L 9.5 1.5 L 11 -0.5" stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.9} fill="none" />
    <Circle cx={11.5} cy={-0.2} r={1.2} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Line x1={3} y1={-3} x2={3} y2={-13} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={1} />
    <Rect x={1} y={-15.5} width={6} height={2.6} rx={0.5} fill={ILLUSTRATION_PALETTE.metal} />
    <Circle cx={MAST_ROVER_LENS.x} cy={MAST_ROVER_LENS.y} r={0.9} fill={color} opacity={0.5} />
    <Circle cx={MAST_ROVER_LENS.x} cy={MAST_ROVER_LENS.y} r={0.6} fill={ILLUSTRATION_PALETTE.window} />
    <Circle cx={2.6} cy={-14.2} r={0.45} fill={ILLUSTRATION_PALETTE.window} />
  </G>
);
