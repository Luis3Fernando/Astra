import * as Haptics from 'expo-haptics';
import { useUserConfigStore } from '@/core/state/useUserConfigStore';

const isEnabled = () => useUserConfigStore.getState().isHapticsEnabled;

// Haptics are a nicety: an unsupported device or a disabled system setting
// must never surface as an error.
const ignore = () => {};

export const haptics = {
  /** Light tick for moving through a list or wheel. */
  selection: () => {
    if (!isEnabled()) return;
    Haptics.selectionAsync().catch(ignore);
  },
  /** Soft tap for pressing a button or opening something. */
  tap: () => {
    if (!isEnabled()) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light).catch(ignore);
  },
  /** Confirmation when a longer action completes. */
  success: () => {
    if (!isEnabled()) return;
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(ignore);
  },
};
