import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import Svg, { Circle, Defs, Ellipse, G, LinearGradient, RadialGradient, Stop } from 'react-native-svg';
import { COLORS } from '@/core/theme/colors';
import { ENTERING, TIMINGS } from '@/shared/animations/transitions';
import { useLoopingValue } from '@/shared/animations/useLoopingValue';

const { width } = Dimensions.get('window');
const SIZE = width * 0.9;
const CENTER = SIZE / 2;
const RING_TILT = `rotate(-18 ${CENTER} ${CENTER})`;
const FLOAT_DISTANCE = 8;

const SPARKLES = [
  { x: -110, y: -65, r: 1.2, color: '#FFFFFF', opacity: 0.8 },
  { x: -55, y: -120, r: 0.8, color: '#67E8F9', opacity: 0.7 },
  { x: 95, y: -90, r: 1.4, color: '#FFFFFF', opacity: 0.9 },
  { x: 120, y: -20, r: 1, color: '#F472B6', opacity: 0.75 },
  { x: -125, y: 45, r: 0.9, color: '#FFFFFF', opacity: 0.6 },
  { x: -75, y: 105, r: 1.3, color: '#67E8F9', opacity: 0.8 },
  { x: 105, y: 70, r: 1, color: '#FFFFFF', opacity: 0.7 },
  { x: 55, y: 120, r: 0.8, color: '#F472B6', opacity: 0.65 },
] as const;

export const SaturnScene = () => {
  const float = useLoopingValue(TIMINGS.float, true);

  const floatStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: (float.value - 0.5) * FLOAT_DISTANCE }],
  }));

  return (
    <Animated.View style={styles.stage} entering={ENTERING.planetRise}>
      <Animated.View style={floatStyle}>
        <Svg width={SIZE} height={SIZE}>
          <Defs>
            <RadialGradient id="nebulaGlow" cx="50%" cy="50%" rx="50%" ry="50%">
              <Stop offset="0%" stopColor="#2D113B" stopOpacity="0.9" />
              <Stop offset="45%" stopColor="#160820" stopOpacity="0.5" />
              <Stop offset="100%" stopColor={COLORS.background} stopOpacity="0" />
            </RadialGradient>
            <LinearGradient id="saturnBody" x1="15%" y1="15%" x2="85%" y2="85%">
              <Stop offset="0%" stopColor="#FFC837" stopOpacity="1" />
              <Stop offset="35%" stopColor="#FF8008" stopOpacity="1" />
              <Stop offset="75%" stopColor="#C4421A" stopOpacity="1" />
              <Stop offset="100%" stopColor="#3E0F0A" stopOpacity="1" />
            </LinearGradient>
            <LinearGradient id="ringGlow" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#E879F9" stopOpacity="0.95" />
              <Stop offset="50%" stopColor="#C026D3" stopOpacity="0.6" />
              <Stop offset="100%" stopColor="#4A044E" stopOpacity="0.1" />
            </LinearGradient>
            <LinearGradient id="moonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor="#FFA07A" stopOpacity="1" />
              <Stop offset="100%" stopColor="#7C2D12" stopOpacity="1" />
            </LinearGradient>
          </Defs>
          <Circle cx={CENTER} cy={CENTER} r={CENTER * 0.9} fill="url(#nebulaGlow)" />
          {SPARKLES.map((sparkle) => (
            <Circle
              key={`${sparkle.x}-${sparkle.y}`}
              cx={CENTER + sparkle.x}
              cy={CENTER + sparkle.y}
              r={sparkle.r}
              fill={sparkle.color}
              opacity={sparkle.opacity}
            />
          ))}
          <G transform={RING_TILT}>
            <Ellipse cx={CENTER} cy={CENTER} rx={84} ry={22} stroke="url(#ringGlow)" strokeWidth={14} fill="none" opacity="0.45" />
            <Ellipse cx={CENTER} cy={CENTER} rx={80} ry={19} stroke="#F0ABFC" strokeWidth="3" fill="none" opacity="0.9" />
          </G>
          <Circle cx={CENTER} cy={CENTER} r={52} fill="url(#saturnBody)" />
          <G transform={RING_TILT}>
            <Ellipse cx={CENTER} cy={CENTER} rx={80} ry={19} stroke="#FAE8FF" strokeWidth="2.5" fill="none" opacity="0.95" strokeDasharray="125 145" />
          </G>
          <Circle cx={CENTER + 55} cy={CENTER + 60} r={10} fill="url(#moonGrad)" />
        </Svg>
      </Animated.View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  stage: {
    width: SIZE,
    height: SIZE,
    alignSelf: 'center',
  },
});
