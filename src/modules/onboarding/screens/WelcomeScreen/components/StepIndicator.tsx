import React, { memo, useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Easing,
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { COLORS } from '@/core/theme/colors';

const DOT_SIZE = 6;
const ACTIVE_SCALE = 1.5;
const INACTIVE_COLOR = 'rgba(255, 255, 255, 0.22)';
const DOT_TIMING = { duration: 320, easing: Easing.out(Easing.cubic) };

interface DotProps {
  isActive: boolean;
}

const Dot = memo(({ isActive }: DotProps) => {
  const focus = useSharedValue(isActive ? 1 : 0);

  useEffect(() => {
    focus.value = withTiming(isActive ? 1 : 0, DOT_TIMING);
  }, [focus, isActive]);

  const dotStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(focus.value, [0, 1], [INACTIVE_COLOR, COLORS.primary]),
    transform: [{ scale: 1 + (ACTIVE_SCALE - 1) * focus.value }],
  }));

  return <Animated.View style={[styles.dot, dotStyle]} />;
});

interface Props {
  stepCount: number;
  activeIndex: number;
}

export const StepIndicator = ({ stepCount, activeIndex }: Props) => (
  <View
    style={styles.container}
    accessible
    accessibilityLabel={`Paso ${activeIndex + 1} de ${stepCount}`}
  >
    {Array.from({ length: stepCount }, (_, index) => (
      <Dot key={index} isActive={index === activeIndex} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    height: DOT_SIZE * ACTIVE_SCALE,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
});
