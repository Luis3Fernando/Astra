import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, Line, LinearGradient, Path, RadialGradient, Rect, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from '../AnimationActivity';
import type { IllustrationProps } from './illustration.types';
import { ILLUSTRATION_PALETTE } from './illustration.palette';

const VIEWBOX = 64;
const GALAXY_VIEWBOX = 24;
const GALAXY_SLOT = { left: 0.54, top: 0.1, size: 0.36 } as const;
const GALAXY_SPIN_TIMING = { duration: 26000, easing: Easing.linear };
const FLOAT_TIMING = { duration: 3400, easing: Easing.inOut(Easing.sin) };

const STARS = [
  { x: 10, y: 10, r: 0.7 },
  { x: 24, y: 6, r: 0.5 },
  { x: 58, y: 44, r: 0.6 },
  { x: 46, y: 58, r: 0.5 },
] as const;

const PANELS = [{ y: -14 }, { y: 5 }] as const;
const PANEL_HEIGHT = 9;
const PANEL_GRID = [0.33, 0.66] as const;

const GALAXY_ARM = 'M 12 12 Q 15 7.5 19 9.5 Q 22 11.5 20.5 15.5';
const GALAXY_ARM_ROTATIONS = [0, 180] as const;

const GALAXY_DOTS = [
  { x: 17, y: 8.6, r: 0.5 },
  { x: 20.4, y: 13, r: 0.45 },
  { x: 7, y: 15.4, r: 0.5 },
  { x: 3.6, y: 11, r: 0.45 },
] as const;

export const HubbleIllustration = ({ size, color }: IllustrationProps) => {
  const spin = useActiveLoop(GALAXY_SPIN_TIMING);
  const float = useActiveLoop(FLOAT_TIMING, true);

  const galaxyStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${-spin.value * 360}deg` }],
  }));

  const telescopeStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (float.value - 0.5) * 2.4 }, { rotate: `${(float.value - 0.5) * 3}deg` }],
  }));

  return (
    <View
      style={[
        styles.frame,
        { width: size, height: size, borderRadius: size / 2, backgroundColor: `${color}10` },
      ]}
    >
      <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} style={StyleSheet.absoluteFill}>
        {STARS.map((star) => (
          <Circle key={`${star.x}-${star.y}`} cx={star.x} cy={star.y} r={star.r} fill={COLORS.textPrimary} opacity={0.6} />
        ))}
        <Circle cx={-6} cy={78} r={34} fill={COLORS.planets.earth} />
        <Ellipse cx={8} cy={52} rx={6} ry={3} fill={ILLUSTRATION_PALETTE.land} opacity={0.85} transform="rotate(-20 8 52)" />
        <Ellipse cx={20} cy={60} rx={4} ry={2.4} fill={ILLUSTRATION_PALETTE.land} opacity={0.75} />
        <Circle cx={-6} cy={78} r={35.5} stroke={ILLUSTRATION_PALETTE.atmosphere} strokeWidth={1.3} opacity={0.45} fill="none" />
      </Svg>
      <Animated.View
        style={[
          styles.galaxy,
          {
            left: size * GALAXY_SLOT.left,
            top: size * GALAXY_SLOT.top,
            width: size * GALAXY_SLOT.size,
            height: size * GALAXY_SLOT.size,
          },
          galaxyStyle,
        ]}
      >
        <Svg width="100%" height="100%" viewBox={`0 0 ${GALAXY_VIEWBOX} ${GALAXY_VIEWBOX}`}>
          <Defs>
            <RadialGradient id="hubbleGalaxyCore" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <Stop offset="35%" stopColor={color} stopOpacity="0.45" />
              <Stop offset="100%" stopColor={color} stopOpacity="0" />
            </RadialGradient>
          </Defs>
          <Circle cx={12} cy={12} r={11} fill="url(#hubbleGalaxyCore)" />
          {GALAXY_ARM_ROTATIONS.map((rotation) => (
            <Path
              key={rotation}
              d={GALAXY_ARM}
              stroke={color}
              strokeOpacity={0.85}
              strokeWidth={1.4}
              strokeLinecap="round"
              fill="none"
              transform={`rotate(${rotation} 12 12)`}
            />
          ))}
          {GALAXY_DOTS.map((dot) => (
            <Circle key={`${dot.x}-${dot.y}`} cx={dot.x} cy={dot.y} r={dot.r} fill={COLORS.textPrimary} />
          ))}
          <Circle cx={12} cy={12} r={1.6} fill="#FFFFFF" />
        </Svg>
      </Animated.View>
      <Animated.View style={[StyleSheet.absoluteFill, telescopeStyle]}>
        <Svg width={size} height={size} viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`}>
          <Defs>
            <LinearGradient id="hubbleTube" x1="0%" y1="0%" x2="0%" y2="100%">
              <Stop offset="0%" stopColor="#F4F5F8" stopOpacity="1" />
              <Stop offset="55%" stopColor={ILLUSTRATION_PALETTE.metalSheen} stopOpacity="1" />
              <Stop offset="100%" stopColor="#7E8392" stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <G transform="translate(27 37) rotate(-40)">
            {PANELS.map((panel) => (
              <G key={panel.y}>
                <Line x1={-1} y1={panel.y < 0 ? -3 : 3} x2={-1} y2={panel.y < 0 ? panel.y + PANEL_HEIGHT : panel.y} stroke={ILLUSTRATION_PALETTE.metalShade} strokeWidth={0.6} />
                <Rect x={-3} y={panel.y} width={4} height={PANEL_HEIGHT} rx={0.3} fill={ILLUSTRATION_PALETTE.solarPanel} />
                {PANEL_GRID.map((fraction) => (
                  <Line
                    key={fraction}
                    x1={-3}
                    y1={panel.y + PANEL_HEIGHT * fraction}
                    x2={1}
                    y2={panel.y + PANEL_HEIGHT * fraction}
                    stroke={ILLUSTRATION_PALETTE.solarPanelLine}
                    strokeWidth={0.35}
                  />
                ))}
              </G>
            ))}
            <Rect x={-11} y={-2.6} width={3} height={5.2} rx={0.6} fill={ILLUSTRATION_PALETTE.metalDeep} />
            <Rect x={-8.5} y={-3} width={17.5} height={6} rx={1.2} fill="url(#hubbleTube)" />
            <Line x1={-2} y1={-3} x2={-2} y2={3} stroke={ILLUSTRATION_PALETTE.metalDark} strokeWidth={0.4} />
            <Line x1={9} y1={-3} x2={12.5} y2={-6.8} stroke={ILLUSTRATION_PALETTE.metalHighlight} strokeWidth={1.1} strokeLinecap="round" />
            <Ellipse cx={9} cy={0} rx={0.8} ry={2.7} fill={ILLUSTRATION_PALETTE.window} />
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
  galaxy: {
    position: 'absolute',
  },
});
