import { useCallback } from 'react';
import { useRouter } from 'expo-router';
import { useUserConfigStore } from '@/core/state/useUserConfigStore';
import { haptics } from '@/shared/feedback/haptics';

export const useSettingsActions = () => {
  const router = useRouter();

  const navigateToAbout = useCallback(() => {
    router.push('/settings/about');
  }, [router]);

  const replayOnboarding = useCallback(() => {
    haptics.tap();
    useUserConfigStore.getState().resetOnboarding();
    router.replace('/(onboarding)');
  }, [router]);

  return {
    navigateToAbout,
    replayOnboarding,
  };
};
