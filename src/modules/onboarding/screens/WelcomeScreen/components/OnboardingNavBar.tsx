import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';
import { Feather } from '@expo/vector-icons';
import Animated, { FadeIn, FadeOut } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS } from '@/core/theme/colors';
import { FONTS, FONT_SIZES } from '@/core/theme/typography';
import { SPACING } from '@/core/constants/layout.constants';
import { ONBOARDING_LAYOUT } from '../WelcomeScreen.styles';

const FADE_IN = FadeIn.duration(300);
const FADE_OUT = FadeOut.duration(200);

interface Props {
  canSkip: boolean;
  onBack: () => void;
  onSkip: () => void;
}

export const OnboardingNavBar = ({ canSkip, onBack, onSkip }: Props) => {
  const insets = useSafeAreaInsets();

  return (
    <Animated.View
      style={[styles.container, { top: insets.top + ONBOARDING_LAYOUT.navBarOffset }]}
      entering={FADE_IN}
      exiting={FADE_OUT}
    >
      <Pressable
        style={({ pressed }) => [styles.backButton, pressed && styles.pressed]}
        onPress={onBack}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Volver"
      >
        <Feather name="arrow-left" size={18} color={COLORS.textPrimary} />
      </Pressable>
      {canSkip && (
        <Animated.View entering={FADE_IN} exiting={FADE_OUT}>
          <Pressable onPress={onSkip} hitSlop={12} accessibilityRole="button">
            {({ pressed }) => (
              <Text style={[styles.skipText, pressed && styles.skipTextPressed]}>Omitir</Text>
            )}
          </Pressable>
        </Animated.View>
      )}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: SPACING.lg,
    right: SPACING.lg,
    height: ONBOARDING_LAYOUT.navBarHeight,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    zIndex: 3,
  },
  backButton: {
    width: ONBOARDING_LAYOUT.navBarHeight,
    height: ONBOARDING_LAYOUT.navBarHeight,
    borderRadius: ONBOARDING_LAYOUT.navBarHeight / 2,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.surfaceBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  pressed: {
    opacity: 0.7,
    transform: [{ scale: 0.95 }],
  },
  skipText: {
    fontFamily: FONTS.semiBold,
    color: COLORS.textSecondary,
    fontSize: FONT_SIZES.sm,
  },
  skipTextPressed: {
    color: COLORS.textPrimary,
  },
});
