import React, { memo } from 'react';
import { StyleSheet } from 'react-native';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  G,
  RadialGradient,
  Stop,
} from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import {
  SESSION_BACKDROP,
  CRUX_STARS,
  CENTAURI_POINTERS,
  type CrossStar,
  type DistantSun,
  type MilkyWayBand,
  type NebulaCloud,
  type SouthernCross,
} from './spaceBackdrop.variants';

const MilkyWay = ({ band }: { band: MilkyWayBand }) => (
  <G opacity={band.opacity} transform={`translate(${band.x}, ${band.y}) rotate(${band.angle})`}>
    <Ellipse cx={0} cy={0} rx={band.length / 2} ry={band.thickness / 2} fill="url(#mwGlow)" />
    <Ellipse cx={0} cy={0} rx={band.length * 0.38} ry={band.thickness * 0.2} fill="url(#mwCore)" />
    <Ellipse
      cx={band.length * 0.04}
      cy={band.thickness * 0.04}
      rx={band.length * 0.3}
      ry={band.thickness * 0.06}
      fill="url(#mwDust)"
    />
    {SESSION_BACKDROP.bandStars.map((star, i) => (
      <Circle key={i} cx={star.x} cy={star.y} r={star.r} fill="#FFFFFF" opacity={star.opacity} />
    ))}
  </G>
);

const Sun = ({ sun }: { sun: DistantSun }) => {
  // Two faint lens-flare ghosts along the line towards the screen centre.
  const dx = SESSION_BACKDROP.width / 2 - sun.x;
  const dy = SESSION_BACKDROP.height / 2 - sun.y;
  return (
    <G opacity={sun.opacity}>
      <Circle cx={sun.x} cy={sun.y} r={sun.radius} fill="url(#sunHalo)" />
      <Circle cx={sun.x} cy={sun.y} r={4.5} fill="#FFF9EC" />
      <Circle cx={sun.x + dx * 0.35} cy={sun.y + dy * 0.35} r={9} fill="#FFD08A" opacity={0.06} />
      <Circle cx={sun.x + dx * 0.55} cy={sun.y + dy * 0.55} r={4} fill="#FFD08A" opacity={0.08} />
    </G>
  );
};

const Nebula = ({ cloud, index }: { cloud: NebulaCloud; index: number }) => (
  <G transform={`translate(${cloud.x}, ${cloud.y}) rotate(${cloud.rotation})`}>
    <Ellipse cx={0} cy={0} rx={cloud.rx} ry={cloud.ry} fill={`url(#neb${index})`} />
    <Ellipse
      cx={cloud.rx * 0.3}
      cy={-cloud.ry * 0.25}
      rx={cloud.rx * 0.55}
      ry={cloud.ry * 0.6}
      fill={`url(#neb${index})`}
    />
  </G>
);

// Just a touch brighter than the surrounding stars: recognisable if you look
// for it, never drawn or labelled.
const ConstellationStar = ({ star, scale }: { star: CrossStar; scale: number }) => (
  <G>
    <Circle cx={star.x * scale} cy={star.y * scale} r={star.size * 2} fill={star.color} opacity={0.08} />
    <Circle cx={star.x * scale} cy={star.y * scale} r={star.size * 0.75} fill={star.color} opacity={0.8} />
  </G>
);

const Crux = ({ cross }: { cross: SouthernCross }) => {
  const { scale } = cross;
  return (
    <G opacity={0.85}>
      <G transform={`translate(${cross.x}, ${cross.y}) rotate(${cross.rotation})`}>
        {cross.showCoalsack && (
          <Ellipse
            cx={-0.52 * scale}
            cy={1.05 * scale}
            rx={0.34 * scale}
            ry={0.24 * scale}
            fill={COLORS.background}
            opacity={0.65}
          />
        )}
        {CRUX_STARS.map((star) => (
          <ConstellationStar key={star.id} star={star} scale={scale} />
        ))}
        {cross.showPointers &&
          CENTAURI_POINTERS.map((star) => (
            <ConstellationStar key={star.id} star={star} scale={scale} />
          ))}
      </G>
    </G>
  );
};

/**
 * The static layer of the sky. It draws once per mount and never animates,
 * so it adds no per-frame cost while the screens above it scroll.
 */
const SpaceSceneComponent = () => {
  const { variant, width, height } = SESSION_BACKDROP;

  return (
    <Svg width={width} height={height} style={StyleSheet.absoluteFill} pointerEvents="none">
      <Defs>
        <RadialGradient id="mwGlow" cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor="#C7CEFF" stopOpacity={0.16} />
          <Stop offset="0.5" stopColor="#9AA5E6" stopOpacity={0.07} />
          <Stop offset="1" stopColor="#9AA5E6" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="mwCore" cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor="#FFE9CC" stopOpacity={0.14} />
          <Stop offset="1" stopColor="#FFE9CC" stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="mwDust" cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor={COLORS.background} stopOpacity={0.55} />
          <Stop offset="1" stopColor={COLORS.background} stopOpacity={0} />
        </RadialGradient>
        <RadialGradient id="sunHalo" cx="50%" cy="50%" rx="50%" ry="50%">
          <Stop offset="0" stopColor="#FFF4D6" stopOpacity={0.6} />
          <Stop offset="0.06" stopColor="#FFD08A" stopOpacity={0.32} />
          <Stop offset="0.3" stopColor="#FF9F43" stopOpacity={0.08} />
          <Stop offset="1" stopColor="#FF9F43" stopOpacity={0} />
        </RadialGradient>
        {variant.nebulae.map((cloud, i) => (
          <RadialGradient key={i} id={`neb${i}`} cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0" stopColor={cloud.color} stopOpacity={cloud.opacity} />
            <Stop offset="0.55" stopColor={cloud.color} stopOpacity={cloud.opacity * 0.4} />
            <Stop offset="1" stopColor={cloud.color} stopOpacity={0} />
          </RadialGradient>
        ))}
      </Defs>

      {variant.milkyWay && <MilkyWay band={variant.milkyWay} />}
      {variant.nebulae.map((cloud, i) => (
        <Nebula key={i} cloud={cloud} index={i} />
      ))}
      {variant.sun && <Sun sun={variant.sun} />}
      {variant.southernCross && <Crux cross={variant.southernCross} />}
    </Svg>
  );
};

export const SpaceScene = memo(SpaceSceneComponent);
