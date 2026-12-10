import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';
import { TIMELINE_LAYOUT } from '../TimelineScreen.styles';

const LINE_WIDTH = 2;
const DASH_LENGTH = 6;
const DASH_STEP = 12;
const DRAW_ANCHOR = 0.6;

export interface LineGeometry {
  top: number;
  solidHeight: number;
  dashedHeight: number;
}

interface Props {
  geometry: LineGeometry;
  color: string;
  scrollY: SharedValue<number>;
  viewportHeight: SharedValue<number>;
}

export const TimelineLine = ({ geometry, color, scrollY, viewportHeight }: Props) => {
  const { top, solidHeight, dashedHeight } = geometry;
  const dashCount = Math.max(Math.floor(dashedHeight / DASH_STEP), 0);

  const progressStyle = useAnimatedStyle(() => {
    const drawnTo = scrollY.value + viewportHeight.value * DRAW_ANCHOR - top;
    return {
      transform: [
        { scaleY: interpolate(drawnTo, [0, solidHeight], [0, 1], Extrapolation.CLAMP) },
      ],
    };
  });

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <View style={[styles.track, { top, height: solidHeight }]} />
      <Animated.View
        style={[styles.track, styles.progress, { top, height: solidHeight, backgroundColor: color }, progressStyle]}
      />
      <View style={[styles.dashes, { top: top + solidHeight, height: dashedHeight }]}>
        {Array.from({ length: dashCount }, (_, index) => (
          <View key={index} style={[styles.dash, { backgroundColor: `${color}66` }]} />
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  track: {
    position: 'absolute',
    left: TIMELINE_LAYOUT.lineX - LINE_WIDTH / 2,
    width: LINE_WIDTH,
    borderRadius: LINE_WIDTH / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
  },
  progress: {
    transformOrigin: 'top',
  },
  dashes: {
    position: 'absolute',
    left: TIMELINE_LAYOUT.lineX - LINE_WIDTH / 2,
    width: LINE_WIDTH,
    paddingTop: DASH_STEP - DASH_LENGTH,
    gap: DASH_STEP - DASH_LENGTH,
    overflow: 'hidden',
  },
  dash: {
    width: LINE_WIDTH,
    height: DASH_LENGTH,
    borderRadius: LINE_WIDTH / 2,
  },
});
