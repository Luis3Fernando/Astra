import React from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { staggeredEntrance } from '@/shared/animations/transitions';
import { ONBOARDING_LAYOUT } from '../WelcomeScreen.styles';
import type { FeatureStep } from '../WelcomeScreen.data';
import { styles } from './FeaturePage.styles';

interface Props {
  step: FeatureStep;
}

export const FeaturePage = ({ step }: Props) => {
  const insets = useSafeAreaInsets();
  const { Visual } = step;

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
      <View style={styles.visual}>
        <Visual />
      </View>
      <View style={styles.copy}>
        <Animated.Text style={styles.title} entering={staggeredEntrance(1)}>
          {step.title}
        </Animated.Text>
        <Animated.Text style={styles.description} entering={staggeredEntrance(2)}>
          {step.description}
        </Animated.Text>
      </View>
    </View>
  );
};
