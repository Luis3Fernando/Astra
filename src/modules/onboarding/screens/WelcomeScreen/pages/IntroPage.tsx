import React from 'react';
import { Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, { Easing, FadeIn, useAnimatedStyle } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '@/core/theme/colors';
import { staggeredEntrance } from '@/shared/animations/transitions';
import { useLoopingValue } from '@/shared/animations/useLoopingValue';
import { SpaceHorizon } from '../components/SpaceHorizon';
import { ONBOARDING_LAYOUT } from '../WelcomeScreen.styles';
import { styles } from './IntroPage.styles';

const CHEVRON_BOB = { duration: 900, easing: Easing.inOut(Easing.quad) };
const CHEVRON_TRAVEL = 6;
const HINT_ENTRANCE = FadeIn.duration(600).delay(900);

export const IntroPage = () => {
  const insets = useSafeAreaInsets();
  const bob = useLoopingValue(CHEVRON_BOB, true);

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: bob.value * CHEVRON_TRAVEL }],
  }));

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: insets.top + ONBOARDING_LAYOUT.pageTop,
          paddingBottom: insets.bottom + ONBOARDING_LAYOUT.pageBottom,
        },
      ]}
    >
      <SpaceHorizon />
      <View style={styles.header}>
        <Animated.Text style={styles.title} entering={staggeredEntrance(0)}>
          ASTRA
        </Animated.Text>
        <Animated.Text style={styles.description} entering={staggeredEntrance(2)}>
          Un viaje interactivo por los planetas, sus atmósferas y los secretos del sistema solar.
        </Animated.Text>
      </View>
      <Animated.View style={styles.hint} entering={HINT_ENTRANCE}>
        <Text style={styles.hintText}>Explorar</Text>
        <Animated.View style={chevronStyle}>
          <Feather name="chevron-down" size={16} color={COLORS.textPrimary} />
        </Animated.View>
      </Animated.View>
    </View>
  );
};
