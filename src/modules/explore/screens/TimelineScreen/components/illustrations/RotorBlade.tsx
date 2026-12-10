import React from 'react';
import { Ellipse, G, Line } from 'react-native-svg';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

interface Props {
  x: number;
  y: number;
  halfWidth: number;
}

export const RotorBlade = ({ x, y, halfWidth }: Props) => (
  <G>
    <Ellipse cx={x} cy={y} rx={halfWidth} ry={halfWidth / 12} fill={ILLUSTRATION_PALETTE.metalHighlight} opacity={0.3} />
    <Line
      x1={x - halfWidth}
      y1={y}
      x2={x + halfWidth}
      y2={y}
      stroke={ILLUSTRATION_PALETTE.metalShade}
      strokeWidth={0.45}
      strokeLinecap="round"
    />
  </G>
);
