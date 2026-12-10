import { createContext, useContext } from 'react';
import type { WithTimingConfig } from 'react-native-reanimated';
import { useLoopingValue } from '@/shared/animations/useLoopingValue';

const AnimationActivityContext = createContext(true);

export const AnimationActivityProvider = AnimationActivityContext.Provider;

export const useActiveLoop = (config: WithTimingConfig, shouldReverse = false) =>
  useLoopingValue(config, shouldReverse, useContext(AnimationActivityContext));
