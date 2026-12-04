import * as Haptics from 'expo-haptics';
import { useUserConfigStore } from '@/core/state/useUserConfigStore';

const isEnabled = () => useUserConfigStore.getState().isHapticsEnabled;

const ignore = () => {};

export const haptics = {
  selection: () => {
    if (!isEnabled()) return;
    Haptics.selectionAsync().catch(ignore);
  },
  tap: () => {
    if (!isEnabled()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(ignore);
  },
  success: () => {
    if (!isEnabled()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(ignore);
  },
};
