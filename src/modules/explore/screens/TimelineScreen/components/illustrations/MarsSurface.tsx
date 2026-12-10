import React from 'react';
import { Defs, Ellipse, G, LinearGradient, Path, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const GROUND_PATH = 'M 0 43 Q 20 40.5 40 42.5 T 64 41.5 L 64 64 L 0 64 Z';

export interface MarsRock {
  cx: number;
  cy: number;
  rx: number;
  ry: number;
}

interface Props {
  hillsPath: string;
  rocks: readonly MarsRock[];
}

export const MarsSurface = ({ hillsPath, rocks }: Props) => (
  <>
    <Defs>
      <LinearGradient id="marsSky" x1="0%" y1="0%" x2="0%" y2="100%">
        <Stop offset="0%" stopColor={ILLUSTRATION_PALETTE.marsSkyTop} stopOpacity="1" />
        <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.marsSkyBottom} stopOpacity="1" />
      </LinearGradient>
      <LinearGradient id="marsGround" x1="0%" y1="0%" x2="0%" y2="100%">
        <Stop offset="0%" stopColor={COLORS.planets.mars} stopOpacity="0.85" />
        <Stop offset="100%" stopColor={ILLUSTRATION_PALETTE.marsGroundDeep} stopOpacity="1" />
      </LinearGradient>
    </Defs>
    <Path d={`M 0 0 H ${VIEWBOX} V ${VIEWBOX} H 0 Z`} fill="url(#marsSky)" />
    <Path d={hillsPath} fill={ILLUSTRATION_PALETTE.marsHills} opacity={0.65} />
    <Path d={GROUND_PATH} fill="url(#marsGround)" />
    {rocks.map((rock) => (
      <G key={`${rock.cx}-${rock.cy}`}>
        <Ellipse cx={rock.cx} cy={rock.cy} rx={rock.rx} ry={rock.ry} fill={ILLUSTRATION_PALETTE.marsRock} />
        <Ellipse
          cx={rock.cx - rock.rx * 0.2}
          cy={rock.cy - rock.ry * 0.35}
          rx={rock.rx * 0.55}
          ry={rock.ry * 0.35}
          fill={ILLUSTRATION_PALETTE.marsRockHighlight}
          opacity={0.55}
        />
      </G>
    ))}
  </>
);
