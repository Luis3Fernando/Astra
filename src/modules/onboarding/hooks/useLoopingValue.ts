import { useEffect } from 'react';
import {
  cancelAnimation,
  useSharedValue,
  withRepeat,
  withTiming,
  type WithTimingConfig,
} from 'react-native-reanimated';

export const useLoopingValue = (config: WithTimingConfig, shouldReverse = false) => {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = withRepeat(withTiming(1, config), -1, shouldReverse);
    return () => cancelAnimation(progress);
  }, [config, progress, shouldReverse]);

  return progress;
};
