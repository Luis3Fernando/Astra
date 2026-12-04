import React, { useCallback } from 'react';
import { View, Text, Image, Pressable, ScrollView, Linking, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import Constants from 'expo-constants';
import { Feather, Ionicons } from '@expo/vector-icons';
import Animated, { FadeIn } from 'react-native-reanimated';
import { COLORS } from '@/core/theme/colors';
import { useThemeStore } from '@/core/state/useThemeStore';
import { staggeredEntrance } from '@/shared/animations/transitions';
import { SpaceBackdrop } from '@/shared/components/space_backdrop/SpaceBackdrop';
import { OrbitingAppIcon } from './components/OrbitingAppIcon';
import { CrewCard, type CrewLink } from './components/CrewCard';
import { styles } from './AboutScreen.styles';

const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0';

const DEVELOPER_LINKS: CrewLink[] = [
  { icon: 'logo-github', label: 'GitHub', url: 'https://github.com/Luis3Fernando' },
  { icon: 'logo-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/luis-fernando3', color: '#0A66C2' },
];

const PARTNER_LINKS: CrewLink[] = [
  { icon: 'globe-outline', label: 'Sitio web', url: 'https://www.sysari.net/' },
  { icon: 'logo-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/sysari', color: '#0A66C2' },
  { icon: 'logo-instagram', label: 'Instagram', url: 'https://www.instagram.com/sysari__/', color: '#E4405F' },
];

export const AboutScreen = () => {
  const router = useRouter();
  const activeAccent = useThemeStore((state) => state.activeAccent);

  const openURL = useCallback(async (url: string) => {
    try {
      const supported = await Linking.canOpenURL(url);
      if (supported) {
        await Linking.openURL(url);
      } else {
        Alert.alert('Error', 'No se pudo abrir el enlace.');
      }
    } catch {
      Alert.alert('Error', 'Ocurrió un problema al abrir el navegador.');
    }
  }, []);

  return (
    <View style={styles.container}>
      <SpaceBackdrop />

      <View style={styles.headerBar}>
        <Pressable onPress={() => router.back()} style={styles.backButton} hitSlop={8}>
          <Feather name="chevron-left" size={22} color={COLORS.textPrimary} />
        </Pressable>
        <Text style={styles.screenTitle}>ACERCA DE</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        <Animated.View style={styles.hero} entering={FadeIn.duration(700)}>
          <OrbitingAppIcon accentColor={activeAccent} />
          <Text style={styles.appName}>ASTRA</Text>
          <Text style={[styles.appTagline, { color: activeAccent }]}>Explora el universo</Text>
          <View style={styles.versionPill}>
            <View style={[styles.versionDot, { backgroundColor: activeAccent }]} />
            <Text style={styles.versionText}>Versión {APP_VERSION}</Text>
          </View>
        </Animated.View>

        <Animated.View style={styles.section} entering={staggeredEntrance(1)}>
          <View style={styles.missionCard}>
            <Ionicons name="planet-outline" size={22} color={activeAccent} />
            <Text style={styles.missionText}>
              Astra es una ventana al sistema solar para mentes curiosas: planetas, lunas y datos
              reales para aprender explorando, a tu propio ritmo.
            </Text>
          </View>
        </Animated.View>

        <Animated.View style={styles.section} entering={staggeredEntrance(2)}>
          <CrewCard
            role="DISEÑO Y DESARROLLO"
            name="Luis Chumbes"
            description="Creador de Astra"
            accentColor={activeAccent}
            avatar={<Text style={[styles.initials, { color: activeAccent }]}>LC</Text>}
            links={DEVELOPER_LINKS}
            onOpenLink={openURL}
          />
        </Animated.View>

        <Animated.View style={styles.section} entering={staggeredEntrance(3)}>
          <CrewCard
            role="EN COLABORACIÓN CON"
            name="Sysari"
            description="Software & Innovation"
            accentColor={activeAccent}
            avatar={
              <Image
                source={require('../../../../../assets/logo_small.png')}
                style={styles.partnerLogo}
                resizeMode="contain"
              />
            }
            links={PARTNER_LINKS}
            onOpenLink={openURL}
          />
        </Animated.View>

        <Animated.View style={styles.footer} entering={staggeredEntrance(4)}>
          <Text style={styles.footerCopy}>© {new Date().getFullYear()} Astra</Text>
        </Animated.View>
      </ScrollView>
    </View>
  );
};
