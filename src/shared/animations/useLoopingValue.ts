import { useEffect } from 'react';
import {
  cancelAnimation,
  useSharedValue,
  withRepeat,
  withTiming,
  type WithTimingConfig,
} from 'react-native-reanimated';

export const useLoopingValue = (config: WithTimingConfig, shouldReverse = false, isActive = true) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (!isActive) return;
    progress.value = 0;
    progress.value = withRepeat(withTiming(1, config), -1, shouldReverse);
    return () => cancelAnimation(progress);
  }, [config, isActive, progress, shouldReverse]);

  return progress;
};
