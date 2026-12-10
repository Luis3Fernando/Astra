import React from 'react';
import { Defs, Ellipse, LinearGradient, Path, Stop } from 'react-native-svg';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

export interface MoonCrater {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

interface Props {
  groundPath: string;
  craters: readonly MoonCrater[];
}

export const MoonSurface = ({ groundPath, craters }: Props) => (
  <>
    <Defs>
      <LinearGradient id="lunarGround" x1="0%" y1="0%" x2="0%" y2="100%">
        <Stop offset="0%" stopColor={ILLUSTRATION_PALETTE.moonGroundLight} stopOpacity="1" />
        <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.moonGroundDeep} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    <Path d={groundPath} fill="url(#lunarGround)" />
    {craters.map((crater) => (
      <Ellipse
        key={`${crater.cx}-${crater.cy}`}
        cx={crater.cx}
        cy={crater.cy}
        rx={crater.rx}
        ry={crater.ry}
        fill={ILLUSTRATION_PALETTE.moonCrater}
        opacity={0.6}
      />
    ))}
  </>
);
