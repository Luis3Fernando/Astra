import { createContext, useContext, useState } from 'react';
import type { WithTimingConfig } from 'react-native-reanimated';
import { useLoopingValue } from '@/shared/animations/useLoopingValue';

const AnimationActivityContext = createContext(true);

export const AnimationActivityProvider = AnimationActivityContext.Provider;

export const useActiveLoop = (config: WithTimingConfig, shouldReverse = false) =>
  useLoopingValue(config, shouldReverse, useContext(AnimationActivityContext));

export const useHasBeenActive = () => {
  const isActive = useContext(AnimationActivityContext);
  const [hasBeenActive, setHasBeenActive] = useState(isActive);
  if (isActive && !hasBeenActive) setHasBeenActive(true);
  return hasBeenActive || isActive;
};
