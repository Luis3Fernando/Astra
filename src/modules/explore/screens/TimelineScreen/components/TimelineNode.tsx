import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle } from 'react-native-reanimated';
import { COLORS } from '@/core/theme/colors';
import { useActiveLoop } from './AnimationActivity';
import { TIMELINE_LAYOUT } from '../TimelineScreen.styles';

export type NodeVariant = 'default' | 'highlight' | 'upcoming' | 'today';

const NODE_SIZE: Record<NodeVariant, number> = {
  default: 10,
  highlight: 14,
  upcoming: 10,
  today: 16,
};

const HALO_SIZE = 34;
const PULSE_TIMING = { duration: 1800, easing: Easing.inOut(Easing.sin) };

interface HaloProps {
  color: string;
}

const PulsingHalo = ({ color }: HaloProps) => {
  const pulse = useActiveLoop(PULSE_TIMING, true);

  const haloStyle = useAnimatedStyle(() => ({
    opacity: 0.15 + pulse.value * 0.25,
    transform: [{ scale: 0.7 + pulse.value * 0.4 }],
  }));

  return <Animated.View style={[styles.halo, { backgroundColor: color }, haloStyle]} />;
};

interface Props {
  variant: NodeVariant;
  color: string;
}

export const TimelineNode = ({ variant, color }: Props) => {
  const size = NODE_SIZE[variant];
  const isHollow = variant === 'upcoming';
  const hasGlow = variant === 'highlight';

  return (
    <View style={styles.slot}>
      {variant === 'today' && <PulsingHalo color={color} />}
      {hasGlow && <View style={[styles.glow, { backgroundColor: color }]} />}
      <View
        style={[
          styles.node,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: color,
            backgroundColor: isHollow ? COLORS.background : color,
          },
        ]}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  slot: {
    marginTop: TIMELINE_LAYOUT.nodeCenterY - HALO_SIZE / 2,
    width: HALO_SIZE,
    height: HALO_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  node: {
    borderWidth: 2,
  },
  glow: {
    position: 'absolute',
    width: 24,
    height: 24,
    borderRadius: 12,
    opacity: 0.18,
  },
  halo: {
    position: 'absolute',
    width: HALO_SIZE,
    height: HALO_SIZE,
    borderRadius: HALO_SIZE / 2,
  },
});
