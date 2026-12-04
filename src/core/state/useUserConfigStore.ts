import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface UserConfigState {
  hasCompletedOnboarding: boolean;
  isHapticsEnabled: boolean;
  favoritePlanetId: string | null;
  lastSelectedPlanetId: string | null;
  startWithFavoritePlanet: boolean;
  completeOnboarding: () => void;
  resetOnboarding: () => void;
  toggleFavoritePlanet: (planetId: string) => boolean;
  setLastSelectedPlanetId: (planetId: string) => void;
  setHapticsEnabled: (enabled: boolean) => void;
  setStartWithFavoritePlanet: (enabled: boolean) => void;
  resetAllSettings: () => void;
  resetAppCompletely: () => void;
}

export const useUserConfigStore = create<UserConfigState>()(
  persist(
    (set, get) => ({
      hasCompletedOnboarding: false,
      isHapticsEnabled: true,
      favoritePlanetId: null,
      lastSelectedPlanetId: null,
      startWithFavoritePlanet: false,
      completeOnboarding: () => set({ hasCompletedOnboarding: true }),
      resetOnboarding: () => set({ hasCompletedOnboarding: false }),
      toggleFavoritePlanet: (planetId: string) => {
        const currentFavorite = get().favoritePlanetId;
        const isNowFavorite = currentFavorite !== planetId;
        set({
          favoritePlanetId: isNowFavorite ? planetId : null,
          startWithFavoritePlanet: isNowFavorite ? get().startWithFavoritePlanet : false,
        });
        return isNowFavorite;
      },
      setLastSelectedPlanetId: (planetId: string) =>
        set({ lastSelectedPlanetId: planetId }),
      setHapticsEnabled: (enabled: boolean) => set({ isHapticsEnabled: enabled }),
      setStartWithFavoritePlanet: (enabled: boolean) =>
        set({ startWithFavoritePlanet: enabled }),
      resetAllSettings: () =>
        set({
          isHapticsEnabled: true,
          favoritePlanetId: null,
          lastSelectedPlanetId: null,
          startWithFavoritePlanet: false,
        }),
      resetAppCompletely: () =>
        set({
          hasCompletedOnboarding: true,
          isHapticsEnabled: true,
          favoritePlanetId: null,
          lastSelectedPlanetId: null,
          startWithFavoritePlanet: false,
        }),
    }),
    {
      name: 'astra-user-config',
      storage: createJSONStorage(() => AsyncStorage),
      version: 1,
      // v1 replaced the unused sound effects toggle with haptics.
      migrate: (persistedState, version) => {
        const state = persistedState as Record<string, unknown>;
        if (version < 1) {
          const { isAudioEnabled: _removed, ...rest } = state;
          return rest as unknown as UserConfigState;
        }
        return state as unknown as UserConfigState;
      },
    }
  )
);