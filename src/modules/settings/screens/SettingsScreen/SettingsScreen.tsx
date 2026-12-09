import React, { Fragment, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import Animated, { FadeInDown, FadeOutDown } from 'react-native-reanimated';
import { useThemeStore } from '@/core/state/useThemeStore';
import { useUserConfigStore } from '@/core/state/useUserConfigStore';
import { ConfirmResetModal } from '@/shared/components/modal/ConfirmResetModal';
import { haptics } from '@/shared/feedback/haptics';
import { useSettingsActions } from '../../hooks/useSettingsActions';
import { SettingsRow } from './components/SettingsRow';
import {
  SETTINGS_SECTIONS,
  type SettingsActionId,
  type SettingsRowData,
  type SettingsToggleId,
} from './SettingsScreen.data';
import { styles } from './SettingsScreen.styles';

const TOAST_DURATION = 2200;

export const SettingsScreen = () => {
  const router = useRouter();
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeAccent = useThemeStore((state) => state.activeAccent);
  const resetTheme = useThemeStore((state) => state.resetTheme);

  const favoritePlanetId = useUserConfigStore((state) => state.favoritePlanetId);
  const isHapticsEnabled = useUserConfigStore((state) => state.isHapticsEnabled);
  const setHapticsEnabled = useUserConfigStore((state) => state.setHapticsEnabled);
  const startWithFavoritePlanet = useUserConfigStore((state) => state.startWithFavoritePlanet);
  const setStartWithFavoritePlanet = useUserConfigStore(
    (state) => state.setStartWithFavoritePlanet
  );
  const resetAppCompletely = useUserConfigStore((state) => state.resetAppCompletely);

  const { openEmailContact, openBuyMeACoffee, navigateToAbout, replayOnboarding } =
    useSettingsActions();

  useEffect(
    () => () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    },
    []
  );

  const showToast = useCallback((message: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setToastMessage(message);
    toastTimeoutRef.current = setTimeout(() => setToastMessage(null), TOAST_DURATION);
  }, []);

  const handleToggleStartFavorite = useCallback(
    (newValue: boolean) => {
      if (newValue && !favoritePlanetId) {
        showToast('Debes tener un planeta favorito seleccionado');
        return;
      }
      setStartWithFavoritePlanet(newValue);
    },
    [favoritePlanetId, setStartWithFavoritePlanet, showToast]
  );

  const handleToggleHaptics = useCallback(
    (newValue: boolean) => {
      setHapticsEnabled(newValue);
      if (newValue) haptics.tap();
    },
    [setHapticsEnabled]
  );

  const openResetModal = useCallback(() => setIsModalVisible(true), []);
  const closeResetModal = useCallback(() => setIsModalVisible(false), []);

  const handleConfirmReset = useCallback(() => {
    setIsModalVisible(false);
    resetAppCompletely();
    resetTheme();
    router.replace('/');
  }, [resetAppCompletely, resetTheme, router]);

  const toggleValues: Record<SettingsToggleId, boolean> = {
    startWithFavoritePlanet,
    haptics: isHapticsEnabled,
  };

  const toggleHandlers = useMemo<Record<SettingsToggleId, (value: boolean) => void>>(
    () => ({
      startWithFavoritePlanet: handleToggleStartFavorite,
      haptics: handleToggleHaptics,
    }),
    [handleToggleHaptics, handleToggleStartFavorite]
  );

  const actionHandlers = useMemo<Record<SettingsActionId, () => void>>(
    () => ({
      resetApp: openResetModal,
      buyMeACoffee: openBuyMeACoffee,
      contactDeveloper: openEmailContact,
      replayOnboarding,
      about: navigateToAbout,
    }),
    [navigateToAbout, openBuyMeACoffee, openEmailContact, openResetModal, replayOnboarding]
  );

  const renderRow = (row: SettingsRowData) => {
    if (row.kind === 'toggle') {
      return (
        <SettingsRow
          row={row}
          accentColor={activeAccent}
          isToggleOn={toggleValues[row.toggle]}
          onToggle={toggleHandlers[row.toggle]}
        />
      );
    }
    if (row.kind === 'action') {
      return <SettingsRow row={row} accentColor={activeAccent} onPress={actionHandlers[row.action]} />;
    }
    return <SettingsRow row={row} accentColor={activeAccent} />;
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: activeAccent }]}>AJUSTES</Text>
      </View>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {SETTINGS_SECTIONS.map((section) => (
          <View key={section.id} style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.groupCard}>
              {section.rows.map((row, index) => (
                <Fragment key={row.id}>
                  {index > 0 && <View style={styles.rowDivider} />}
                  {renderRow(row)}
                </Fragment>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
      {toastMessage && (
        <Animated.View
          entering={FadeInDown.duration(200)}
          exiting={FadeOutDown.duration(200)}
          style={styles.toastContainer}
          pointerEvents="none"
        >
          <Text style={styles.toastText}>{toastMessage}</Text>
        </Animated.View>
      )}
      <ConfirmResetModal
        visible={isModalVisible}
        onClose={closeResetModal}
        onConfirm={handleConfirmReset}
      />
    </View>
  );
};
