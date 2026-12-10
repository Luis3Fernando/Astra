import React from 'react';
import { Circle, Ellipse, G, Line, Path, Rect } from 'react-native-svg';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const DISH_COLOR = '#F2F3F6';

interface Props {
  transform: string;
  opacity?: number;
}

export const VoyagerProbe = ({ transform, opacity = 1 }: Props) => (
  <G transform={transform} opacity={opacity}>
    <Line x1={0} y1={4} x2={-17} y2={18} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.5} />
    <Line x1={1} y1={5} x2={10} y2={11} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.8} />
    <Rect x={9} y={10} width={4} height={2.2} rx={0.8} fill={ILLUSTRATION_PALETTE.metalDarkest} />
    <Line x1={-1} y1={5} x2={-8} y2={10} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.8} />
    <Rect x={-10} y={9.5} width={3} height={2.4} rx={0.4} fill={ILLUSTRATION_PALETTE.metalDark} />
    <Path d="M -2.6 2.5 L 2.6 2.5 L 3.4 4.4 L 2.6 6.4 L -2.6 6.4 L -3.4 4.4 Z" fill={ILLUSTRATION_PALETTE.metal} />
    <Ellipse cx={0} cy={0} rx={9} ry={3.6} fill={DISH_COLOR} />
    <Ellipse cx={0} cy={0.4} rx={7} ry={2.5} fill="#DDE0E7" />
    <Line x1={0} y1={0} x2={0} y2={-4.5} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.6} />
    <Circle cx={0} cy={-4.8} r={0.7} fill={ILLUSTRATION_PALETTE.metalShade} />
  </G>
);
