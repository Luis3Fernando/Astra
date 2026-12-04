import React, { useMemo, useEffect } from 'react';
import { StyleSheet, Dimensions, View } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withTiming,
  withDelay,
  Easing,
} from 'react-native-reanimated';
import { SpaceBackdrop } from '@/shared/components/space_backdrop/SpaceBackdrop';

const { width, height } = Dimensions.get('window');
const STAR_COLORS = ['#FFFFFF', '#FFD8A8', '#67E8F9', '#F472B6'];

interface StarData {
  id: number;
  cx: number;
  cy: number;
  r: number;
  color: string;
  minOpacity: number;
  maxOpacity: number;
  duration: number;
  delay: number;
}

const TwinkleStar = ({ star }: { star: StarData }) => {
  const opacity = useSharedValue(star.minOpacity);

  useEffect(() => {
    opacity.value = withDelay(
      star.delay,
      withRepeat(
        withSequence(
          withTiming(star.maxOpacity, {
            duration: star.duration,
            easing: Easing.inOut(Easing.quad),
          }),
          withTiming(star.minOpacity, {
            duration: star.duration,
            easing: Easing.inOut(Easing.quad),
          })
        ),
        -1,
        true
      )
    );
  }, [star, opacity]);

  // Plain views animate opacity natively; animated SVG props would force the
  // whole <Svg> to redraw every frame, competing with the wheel scroll.
  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        styles.star,
        {
          left: star.cx - star.r,
          top: star.cy - star.r,
          width: star.r * 2,
          height: star.r * 2,
          borderRadius: star.r,
          backgroundColor: star.color,
        },
        animatedStyle,
      ]}
    />
  );
};

export const StarFieldOverlay = () => {
  const stars = useMemo<StarData[]>(() => {
    const totalStars = 24;
    return Array.from({ length: totalStars }, (_, index) => {
      const isTop = index < totalStars / 2;
      const cy = isTop
        ? Math.random() * 150 + 30
        : height - (Math.random() * 170 + 90);

      return {
        id: index,
        cx: Math.random() * width,
        cy,
        r: Math.random() * 0.9 + 0.6,
        color: STAR_COLORS[Math.floor(Math.random() * STAR_COLORS.length)],
        minOpacity: Math.random() * 0.15 + 0.05,
        maxOpacity: Math.random() * 0.4 + 0.6,
        duration: Math.random() * 2000 + 2200,
        delay: Math.random() * 2500,
      };
    });
  }, []);

  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <SpaceBackdrop />
      {stars.map((star) => (
        <TwinkleStar key={star.id} star={star} />
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  star: {
    position: 'absolute',
  },
});