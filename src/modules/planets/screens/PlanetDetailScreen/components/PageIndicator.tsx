import React from 'react';
import { Dimensions, StyleSheet, View } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';

const { height: PAGE_HEIGHT } = Dimensions.get('window');
const DOT_SIZE = 4;
const ACTIVE_DOT_HEIGHT = 18;
const INACTIVE_COLOR = 'rgba(255, 255, 255, 0.25)';

interface DotProps {
  index: number;
  scrollY: SharedValue<number>;
  accentColor: string;
}

const Dot = ({ index, scrollY, accentColor }: DotProps) => {
  const style = useAnimatedStyle(() => {
    // 1 when this page is centred, easing to 0 as it scrolls a page away.
    const focus = Math.max(0, 1 - Math.abs(scrollY.value / PAGE_HEIGHT - index));
    return {
      height: DOT_SIZE + (ACTIVE_DOT_HEIGHT - DOT_SIZE) * focus,
      backgroundColor: interpolateColor(focus, [0, 1], [INACTIVE_COLOR, accentColor]),
    };
  });

  return <Animated.View style={[styles.dot, style]} />;
};

interface Props {
  pageCount: number;
  scrollY: SharedValue<number>;
  accentColor: string;
}

/** Vertical page dots that stretch and recolour with the finger. */
export const PageIndicator = ({ pageCount, scrollY, accentColor }: Props) => (
  <View style={styles.container} pointerEvents="none">
    {Array.from({ length: pageCount }, (_, index) => (
      <Dot key={index} index={index} scrollY={scrollY} accentColor={accentColor} />
    ))}
  </View>
);

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 12,
    top: '45%',
    zIndex: 25,
    gap: 6,
    alignItems: 'center',
  },
  dot: {
    width: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
  },
});
