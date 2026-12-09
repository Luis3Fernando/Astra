import { useCallback, useEffect, useRef, useState } from 'react';
import { BackHandler } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserConfigStore } from '@/core/state/useUserConfigStore';
import { haptics } from '@/shared/feedback/haptics';

export const useOnboardingFlow = (stepCount: number) => {
  const [stepIndex, setStepIndex] = useState(0);
  const hasFinishedRef = useRef(false);
  const router = useRouter();
  const completeOnboarding = useUserConfigStore((state) => state.completeOnboarding);

  const isFirstStep = stepIndex === 0;
  const isLastStep = stepIndex === stepCount - 1;

  const finish = useCallback(() => {
    if (hasFinishedRef.current) return;
    hasFinishedRef.current = true;
    haptics.success();
    completeOnboarding();
    router.replace('/(tabs)');
  }, [completeOnboarding, router]);

  const goNext = useCallback(() => {
    if (isLastStep) {
      finish();
      return;
    }
    haptics.tap();
    setStepIndex((current) => Math.min(current + 1, stepCount - 1));
  }, [finish, isLastStep, stepCount]);

  const goBack = useCallback(() => {
    haptics.selection();
    setStepIndex((current) => Math.max(current - 1, 0));
  }, []);

  useEffect(() => {
    if (isFirstStep) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      goBack();
      return true;
    });
    return () => subscription.remove();
  }, [goBack, isFirstStep]);

  return { stepIndex, isFirstStep, isLastStep, goNext, goBack, skip: finish };
};
