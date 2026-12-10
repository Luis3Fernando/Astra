import React from 'react';
import { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

const SUN_GLOW_COLOR = '#FFF1CC';

interface Props {
  cx: number;
  cy: number;
  r: number;
}

export const LowSunGlow = ({ cx, cy, r }: Props) => (
  <>
    <Defs>
      <RadialGradient id="lowSunGlow" cx="50%" cy="50%" rx="50%" ry="50%">
        <Stop offset="0%" stopColor={SUN_GLOW_COLOR} stopOpacity="0.85" />
        <Stop offset="100%" stopColor={SUN_GLOW_COLOR} stopOpacity="0" />
      </RadialGradient>
    </Defs>
    <Circle cx={cx} cy={cy} r={r} fill="url(#lowSunGlow)" />
  </>
);
