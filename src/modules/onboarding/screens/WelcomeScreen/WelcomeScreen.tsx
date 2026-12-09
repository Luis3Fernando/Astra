import React from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button } from '@/shared/components/button/Button';
import { SpaceBackdrop } from '@/shared/components/space_backdrop/SpaceBackdrop';
import { useOnboardingFlow } from '../../hooks/useOnboardingFlow';
import { OnboardingNavBar } from './components/OnboardingNavBar';
import { StepIndicator } from './components/StepIndicator';
import { IntroPage } from './pages/IntroPage';
import { FeaturePage } from './pages/FeaturePage';
import { ONBOARDING_STEPS } from './WelcomeScreen.data';
import { ONBOARDING_LAYOUT, styles } from './WelcomeScreen.styles';

const PAGE_EXIT = FadeOut.duration(220);

export const WelcomeScreen = () => {
  const insets = useSafeAreaInsets();
  const { stepIndex, isFirstStep, isLastStep, goNext, goBack, skip } = useOnboardingFlow(
    ONBOARDING_STEPS.length
  );
  const step = ONBOARDING_STEPS[stepIndex];

  return (
    <View style={styles.container}>
      <SpaceBackdrop />
      <Animated.View key={step.id} style={StyleSheet.absoluteFill} exiting={PAGE_EXIT}>
        {step.kind === 'intro' ? <IntroPage /> : <FeaturePage step={step} />}
      </Animated.View>
      {!isFirstStep && <OnboardingNavBar canSkip={!isLastStep} onBack={goBack} onSkip={skip} />}
      <View style={[styles.footer, { paddingBottom: insets.bottom + ONBOARDING_LAYOUT.footerBottom }]}>
        <StepIndicator stepCount={ONBOARDING_STEPS.length} activeIndex={stepIndex} />
        <Button label={step.actionLabel} onPress={goNext} variant="primary" fontWeight="bold" />
      </View>
    </View>
  );
};
