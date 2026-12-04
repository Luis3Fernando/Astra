import React, { ReactNode, useCallback } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { COLORS } from '@/core/theme/colors';
import { FONTS } from '@/core/theme/typography';
import { SPRINGS } from '@/shared/animations/transitions';
import { haptics } from '@/shared/feedback/haptics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export interface CrewLink {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  url: string;
  color?: string;
}

interface CrewLinkButtonProps {
  link: CrewLink;
  onOpen: (url: string) => void;
}

const CrewLinkButton = ({ link, onOpen }: CrewLinkButtonProps) => {
  const pressed = useSharedValue(0);

  const style = useAnimatedStyle(() => ({
    transform: [{ scale: 1 - 0.06 * pressed.value }],
  }));

  const handlePress = useCallback(() => {
    haptics.tap();
    onOpen(link.url);
  }, [link.url, onOpen]);

  return (
    <AnimatedPressable
      accessibilityRole="link"
      accessibilityLabel={link.label}
      onPress={handlePress}
      onPressIn={() => {
        pressed.value = withSpring(1, SPRINGS.press);
      }}
      onPressOut={() => {
        pressed.value = withSpring(0, SPRINGS.press);
      }}
      style={[styles.linkButton, style]}
    >
      <Ionicons name={link.icon} size={15} color={link.color ?? COLORS.textPrimary} />
      <Text style={styles.linkLabel}>{link.label}</Text>
    </AnimatedPressable>
  );
};

interface Props {
  role: string;
  name: string;
  description: string;
  avatar: ReactNode;
  accentColor: string;
  links: CrewLink[];
  onOpenLink: (url: string) => void;
}

/** A credit card for a person or partner behind the app. */
export const CrewCard = ({ role, name, description, avatar, accentColor, links, onOpenLink }: Props) => (
  <View style={styles.card}>
    <View style={[styles.accentLine, { backgroundColor: accentColor }]} />
    <View style={styles.identityRow}>
      <View style={[styles.avatar, { borderColor: `${accentColor}55` }]}>{avatar}</View>
      <View style={styles.identityText}>
        <Text style={[styles.role, { color: accentColor }]}>{role}</Text>
        <Text style={styles.name}>{name}</Text>
        <Text style={styles.description}>{description}</Text>
      </View>
    </View>
    <View style={styles.linksRow}>
      {links.map((link) => (
        <CrewLinkButton key={link.url} link={link} onOpen={onOpenLink} />
      ))}
    </View>
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'rgba(20, 19, 27, 0.82)',
    borderRadius: 24,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.07)',
    padding: 18,
    gap: 16,
    overflow: 'hidden',
  },
  accentLine: {
    position: 'absolute',
    top: 0,
    left: 24,
    right: 24,
    height: 1,
    opacity: 0.6,
  },
  identityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
  },
  avatar: {
    width: 54,
    height: 54,
    borderRadius: 18,
    borderWidth: 1,
    backgroundColor: 'rgba(11, 10, 16, 0.9)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  identityText: {
    flex: 1,
  },
  role: {
    fontFamily: FONTS.semiBold,
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 3,
  },
  name: {
    fontFamily: FONTS.bold,
    fontSize: 18,
    color: COLORS.textPrimary,
  },
  description: {
    fontFamily: FONTS.regular,
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 1,
  },
  linksRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 14,
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.08)',
  },
  linkLabel: {
    fontFamily: FONTS.semiBold,
    fontSize: 11,
    color: COLORS.textSecondary,
  },
});
