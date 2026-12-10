import React, { type ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, type SharedValue, useAnimatedStyle, type WithTimingConfig } from 'react-native-reanimated';
import Svg, { Circle, Ellipse, G, Path, Rect } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ringFrontHalfPath } from './illustration.geometry';
import { ILLUSTRATION_PALETTE } from './illustration.palette';
import { JupiterPlanet } from './JupiterPlanet';

const VIEWBOX = 64;
const JUPITER = { cx: 32, cy: 32, r: 11 } as const;
const ORBIT_TILT = -12;
const ORBIT_FLATTENING = 0.32;
const PROBE_ORBIT = { rx: 5, ry: 1.8 } as const;
const PROBE_BOX = 8;
const PROBE_TIMING = { duration: 3000, easing: Easing.linear };

interface Orbit {
  rx: number;
  ry: number;
}

interface MoonConfig {
  name: string;
  orbit: Orbit;
  radius: number;
  color: string;
  timing: WithTimingConfig;
}

const moonOrbit = (rx: number): Orbit => ({ rx, ry: rx * ORBIT_FLATTENING });

const EUROPA: MoonConfig = {
  name: 'europa',
  orbit: moonOrbit(16),
  radius: 1.8,
  color: ILLUSTRATION_PALETTE.iceMoon,
  timing: { duration: 6000, easing: Easing.linear },
};

const GANYMEDE: MoonConfig = {
  name: 'ganymede',
  orbit: moonOrbit(22),
  radius: 2.8,
  color: '#A39A8C',
  timing: { duration: 10000, easing: Easing.linear },
};

const CALLISTO: MoonConfig = {
  name: 'callisto',
  orbit: moonOrbit(27),
  radius: 2.4,
  color: '#6E655C',
  timing: { duration: 15000, easing: Easing.linear },
};

const MOONS = [EUROPA, GANYMEDE, CALLISTO] as const;

const STARS = [
  { x: 14, y: 14, r: 0.6 },
  { x: 50, y: 10, r: 0.5 },
  { x: 54, y: 52, r: 0.6 },
  { x: 12, y: 50, r: 0.4 },
] as const;

const PROBE_WINGS = [-1, 1] as const;

const TILT_RADIANS = (ORBIT_TILT * Math.PI) / 180;

const orbitPoint = (progress: number, orbit: Orbit, centerX: number, centerY: number) => {
  'worklet';
  const angle = progress * Math.PI * 2;
  const along = orbit.rx * Math.cos(angle);
  const across = orbit.ry * Math.sin(angle);
  return {
    x: centerX + along * Math.cos(TILT_RADIANS) - across * Math.sin(TILT_RADIANS),
    y: centerY + along * Math.sin(TILT_RADIANS) + across * Math.cos(TILT_RADIANS),
    along,
    isBehind: across < 0,
  };
};

const visibleOutsideOccluder = (along: number, isBehind: boolean, occluderRadius: number, bodyRadius: number) => {
  'worklet';
  if (!isBehind) return 1;
  return Math.min(Math.max((Math.abs(along) - occluderRadius + bodyRadius) / (bodyRadius * 2), 0), 1);
};

interface OrbitingBodyProps {
  boxSize: number;
  unit: number;
  animatedStyle: ReturnType<typeof useAnimatedStyle>;
  children: ReactNode;
}

const OrbitingBody = ({ boxSize, unit, animatedStyle, children }: OrbitingBodyProps) => (
  <Animated.View style={[styles.body, { width: boxSize * unit, height: boxSize * unit }, animatedStyle]}>
    <Svg width="100%" height="100%" viewBox={`${-boxSize / 2} ${-boxSize / 2} ${boxSize} ${boxSize}`}>
      {children}
    </Svg>
  </Animated.View>
);

interface MoonProps {
  moon: MoonConfig;
  unit: number;
  progress: SharedValue<number>;
}

const OrbitingMoon = ({ moon, unit, progress }: MoonProps) => {
  const boxSize = moon.radius * 2 + 1;

  const moonStyle = useAnimatedStyle(() => {
    const point = orbitPoint(progress.value, moon.orbit, JUPITER.cx, JUPITER.cy);
    return {
      opacity: visibleOutsideOccluder(point.along, point.isBehind, JUPITER.r, moon.radius),
      transform: [
        { translateX: (point.x - boxSize / 2) * unit },
        { translateY: (point.y - boxSize / 2) * unit },
      ],
    };
  });

  return (
    <OrbitingBody boxSize={boxSize} unit={unit} animatedStyle={moonStyle}>
      <Circle cx={0} cy={0} r={moon.radius} fill={moon.color} />
      <Circle cx={-moon.radius * 0.3} cy={-moon.radius * 0.3} r={moon.radius * 0.45} fill={COLORS.textPrimary} opacity={0.2} />
    </OrbitingBody>
  );
};

interface ProbeProps extends Pick<IllustrationProps, 'color'> {
  unit: number;
  moonProgress: SharedValue<number>;
  probeProgress: SharedValue<number>;
}

const JuiceProbe = ({ color, unit, moonProgress, probeProgress }: ProbeProps) => {
  const probeStyle = useAnimatedStyle(() => {
    const moon = orbitPoint(moonProgress.value, GANYMEDE.orbit, JUPITER.cx, JUPITER.cy);
    const probe = orbitPoint(probeProgress.value, PROBE_ORBIT, moon.x, moon.y);
    const hiddenByMoon = visibleOutsideOccluder(probe.along, probe.isBehind, GANYMEDE.radius, 0.8);
    const hiddenByPlanet = visibleOutsideOccluder(moon.along, moon.isBehind, JUPITER.r, GANYMEDE.radius + PROBE_ORBIT.rx);
    return {
      opacity: Math.min(hiddenByMoon, hiddenByPlanet),
      transform: [
        { translateX: (probe.x - PROBE_BOX / 2) * unit },
        { translateY: (probe.y - PROBE_BOX / 2) * unit },
      ],
    };
  });

  return (
    <OrbitingBody boxSize={PROBE_BOX} unit={unit} animatedStyle={probeStyle}>
      {PROBE_WINGS.map((side) => (
        <G key={side}>
          <Rect x={side > 0 ? 0.8 : -3.8} y={-0.35} width={3} height={0.7} fill={ILLUSTRATION_PALETTE.solarPanelLine} />
          <Rect x={side * 2.3 - 0.35} y={-1.3} width={0.7} height={2.6} fill={ILLUSTRATION_PALETTE.solarPanelLine} />
        </G>
      ))}
      <Rect x={-0.8} y={-0.8} width={1.6} height={1.6} rx={0.2} fill={ILLUSTRATION_PALETTE.gold} />
      <Circle cx={0} cy={0} r={0.35} fill={color} />
    </OrbitingBody>
  );
};

export const IcyMoonsIllustration = ({ size, color }: IllustrationProps) => {
  const europa = useActiveLoop(EUROPA.timing);
  const ganymede = useActiveLoop(GANYMEDE.timing);
  const callisto = useActiveLoop(CALLISTO.timing);
  const probe = useActiveLoop(PROBE_TIMING);
  const unit = size / VIEWBOX;
  const moonProgresses = [europa, ganymede, callisto] as const;
  const orbitTransform = `translate(${JUPITER.cx} ${JUPITER.cy}) rotate(${ORBIT_TILT})`;

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.5} />
        ))}
        <G transform={orbitTransform}>
          {MOONS.map((moon) => (
            <Ellipse
              key={moon.name}
              cx={0}
              cy={0}
              rx={moon.orbit.rx}
              ry={moon.orbit.ry}
              stroke={color}
              strokeOpacity={0.25}
              strokeWidth={0.4}
              strokeDasharray="1 1.6"
              fill="none"
            />
          ))}
        </G>
        <JupiterPlanet cx={JUPITER.cx} cy={JUPITER.cy} r={JUPITER.r} hasGreatSpot />
        <G transform={orbitTransform}>
          {MOONS.map((moon) => (
            <Path
              key={moon.name}
              d={ringFrontHalfPath(moon.orbit.rx, moon.orbit.ry)}
              stroke={color}
              strokeOpacity={0.35}
              strokeWidth={0.4}
              strokeDasharray="1 1.6"
              fill="none"
            />
          ))}
        </G>
      </Svg>
      {MOONS.map((moon, index) => (
        <OrbitingMoon key={moon.name} moon={moon} unit={unit} progress={moonProgresses[index]} />
      ))}
      <JuiceProbe color={color} unit={unit} moonProgress={ganymede} probeProgress={probe} />
    </View>
  );
};

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
  },
  body: {
    position: 'absolute',
    left: 0,
    top: 0,
  },
});
