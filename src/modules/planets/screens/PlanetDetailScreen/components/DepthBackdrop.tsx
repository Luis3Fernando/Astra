import React from 'react';
import { Dimensions, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  type SharedValue,
} from 'react-native-reanimated';
import { StarFieldOverlay } from '../../PlanetListScreen/components/OrbitSelector/StarFieldOverlay';

const { height: PAGE_HEIGHT } = Dimensions.get('window');
const STAR_PARALLAX = 0.08;

interface Props {
  scrollY: SharedValue<number>;
  accentColor: string;
}

/**
 * The sky behind the detail pages. Scrolling down feels like descending
 * towards the planet: the stars drift slower than the content, a dark veil
 * closes in and a faint glow of the planet's colour rises from below.
 */
export const DepthBackdrop = ({ scrollY, accentColor }: Props) => {
  const skyStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: -scrollY.value * STAR_PARALLAX }],
  }));

  const veilStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [0, PAGE_HEIGHT, PAGE_HEIGHT * 2],
      [0, 0.55, 0.9],
      Extrapolation.CLAMP
    ),
  }));

  const glowStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [0, PAGE_HEIGHT, PAGE_HEIGHT * 2],
      [0, 1, 0.7],
      Extrapolation.CLAMP
    ),
  }));

  return (
    <>
      <Animated.View style={[StyleSheet.absoluteFill, skyStyle]} pointerEvents="none">
        <StarFieldOverlay />
      </Animated.View>

      <Animated.View style={[StyleSheet.absoluteFill, veilStyle]} pointerEvents="none">
        <LinearGradient
          colors={['rgba(5, 4, 9, 0.3)', 'rgba(5, 4, 9, 0.8)', '#050409']}
          locations={[0, 0.55, 1]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View style={[styles.glow, glowStyle]} pointerEvents="none">
        <LinearGradient
          colors={[`${accentColor}00`, `${accentColor}1A`]}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  glow: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: PAGE_HEIGHT * 0.45,
  },
});
