import React, { memo, useCallback } from 'react';
import { Image, Pressable, View } from 'react-native';
import Animated, {
  SharedValue,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  interpolate,
  interpolateColor,
  Extrapolation,
} from 'react-native-reanimated';
import { Planet } from '@/core/types/planet.types';
import { COLORS } from '@/core/theme/colors';
import { SPRINGS } from '@/shared/animations/transitions';
import { styles, ITEM_HEIGHT } from './PlanetWheelItem.styles';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const FLOAT_DISTANCE = 3;
const PRESSED_SCALE = 0.96;

interface Props {
  planet: Planet;
  index: number;
  scrollY: SharedValue<number>;
  floatPhase: SharedValue<number>;
  onPress: (planetId: string) => void;
}

const PlanetWheelItemComponent = ({ planet, index, scrollY, floatPhase, onPress }: Props) => {
  const pressed = useSharedValue(0);
  const center = index * ITEM_HEIGHT;
  const accent = planet.accentColor;

  const handlePress = useCallback(() => onPress(planet.id), [onPress, planet.id]);
  const handlePressIn = useCallback(() => {
    pressed.value = withSpring(1, SPRINGS.press);
  }, [pressed]);
  const handlePressOut = useCallback(() => {
    pressed.value = withSpring(0, SPRINGS.press);
  }, [pressed]);

  const animatedContainerStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - (1 - PRESSED_SCALE) * pressed.value }],
  }));

  const animatedBorderCapsuleStyle = useAnimatedStyle(() => ({
    opacity: interpolate(
      scrollY.value,
      [center - ITEM_HEIGHT, center, center + ITEM_HEIGHT],
      [0, 1, 0],
      Extrapolation.CLAMP
    ),
  }));

  const animatedTextStyle = useAnimatedStyle(() => {
    const inputRange = [center - ITEM_HEIGHT, center, center + ITEM_HEIGHT];
    return {
      opacity: interpolate(scrollY.value, inputRange, [0.4, 1, 0.4], Extrapolation.CLAMP),
      color: interpolateColor(scrollY.value, inputRange, [COLORS.textMuted, accent, COLORS.textMuted]),
      transform: [
        { scale: interpolate(scrollY.value, inputRange, [0.9, 1.05, 0.9], Extrapolation.CLAMP) },
      ],
    };
  });

  const animatedImageStyle = useAnimatedStyle(() => {
    const focus = interpolate(
      scrollY.value,
      [center - ITEM_HEIGHT, center, center + ITEM_HEIGHT],
      [0, 1, 0],
      Extrapolation.CLAMP
    );
    // Only the centred planet drifts; neighbours stay still while they fade in.
    const drift = (floatPhase.value - 0.5) * 2 * FLOAT_DISTANCE * focus;
    return {
      opacity: focus,
      transform: [{ translateY: drift }, { scale: focus }],
    };
  });

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[styles.pressableContainer, animatedContainerStyle]}
    >
      <Animated.View
        style={[
          styles.capsuleBorder,
          { borderColor: accent, backgroundColor: `${accent}12` },
          animatedBorderCapsuleStyle,
        ]}
      />
      <View style={styles.rowContent}>
        <Animated.Text style={[styles.planetName, animatedTextStyle]}>
          {planet.name.toUpperCase()}
        </Animated.Text>
        <Animated.View style={[styles.imageContainer, animatedImageStyle]}>
          <Image source={planet.image} style={styles.planetImage} resizeMode="contain" />
        </Animated.View>
      </View>
    </AnimatedPressable>
  );
};

export const PlanetWheelItem = memo(PlanetWheelItemComponent);
