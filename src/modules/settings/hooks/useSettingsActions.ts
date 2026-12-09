import { useCallback } from 'react';
import { Alert, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { useUserConfigStore } from '@/core/state/useUserConfigStore';
import { haptics } from '@/shared/feedback/haptics';

const CONTACT_EMAIL = 'luisfernando3chr@gmail.com';
const CONTACT_SUBJECT = encodeURIComponent('Astra App - Contacto');
const CONTACT_URL = `mailto:${CONTACT_EMAIL}?subject=${CONTACT_SUBJECT}`;
const BUY_ME_A_COFFEE_URL = 'https://buymeacoffee.com/louis3l3';

const openExternalUrl = async (url: string, unsupportedMessage: string) => {
  try {
    const canOpen = await Linking.canOpenURL(url);
    if (canOpen) {
      await Linking.openURL(url);
    } else {
      Alert.alert('Error', unsupportedMessage);
    }
  } catch {
    Alert.alert('Error', 'Ocurrió un problema al abrir el enlace.');
  }
};

export const useSettingsActions = () => {
  const router = useRouter();

  const openEmailContact = useCallback(
    () => openExternalUrl(CONTACT_URL, 'No se encontró un cliente de correo configurado.'),
    []
  );

  const openBuyMeACoffee = useCallback(
    () => openExternalUrl(BUY_ME_A_COFFEE_URL, 'No se pudo abrir el navegador.'),
    []
  );

  const navigateToAbout = useCallback(() => {
    router.push('/settings/about');
  }, [router]);

  const replayOnboarding = useCallback(() => {
    haptics.tap();
    useUserConfigStore.getState().resetOnboarding();
    router.replace('/(onboarding)');
  }, [router]);

  return {
    openEmailContact,
    openBuyMeACoffee,
    navigateToAbout,
    replayOnboarding,
  };
};
