import React from 'react';
import { Circle, Ellipse } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { chordHalfWidth } from './illustration.geometry';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const BANDS = [
  { offset: -0.33, color: ILLUSTRATION_PALETTE.jupiterBand },
  { offset: 0.07, color: ILLUSTRATION_PALETTE.jupiterBandDeep },
  { offset: 0.4, color: ILLUSTRATION_PALETTE.jupiterBand },
] as const;

const BAND_THICKNESS = 0.093;
const LIMB_WIDTH = 0.2;

interface Props {
  cx: number;
  cy: number;
  r: number;
  hasGreatSpot?: boolean;
}

export const JupiterPlanet = ({ cx, cy, r, hasGreatSpot = false }: Props) => (
  <>
    <Circle cx={cx} cy={cy} r={r} fill={ILLUSTRATION_PALETTE.jupiterBase} />
    {BANDS.map((band) => (
      <Ellipse
        key={band.offset}
        cx={cx}
        cy={cy + band.offset * r}
        rx={chordHalfWidth(r, band.offset * r)}
        ry={BAND_THICKNESS * r}
        fill={band.color}
        opacity={0.8}
      />
    ))}
    {hasGreatSpot && (
      <Ellipse cx={cx + r * 0.3} cy={cy + r * 0.24} rx={r * 0.18} ry={r * 0.1} fill={ILLUSTRATION_PALETTE.jupiterSpot} />
    )}
    <Circle
      cx={cx}
      cy={cy}
      r={r * (1 - LIMB_WIDTH / 2)}
      stroke={COLORS.background}
      strokeOpacity={0.35}
      strokeWidth={r * LIMB_WIDTH}
      fill="none"
    />
  </>
);
