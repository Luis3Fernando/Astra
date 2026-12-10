import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import type { Milestone } from '@/core/types/milestone.types';
import { COLORS } from '@/core/theme/colors';
import { FONTS, FONT_SIZES } from '@/core/theme/typography';
import { BORDER_RADIUS, SPACING } from '@/core/constants/layout.constants';
import type { PlanetLink } from '../../../hooks/useMilestones';
import { TIMELINE_COPY } from '../TimelineScreen.data';
import { MilestoneIllustration } from './illustrations/MilestoneIllustration';

const ILLUSTRATION_SIZE = 56;

interface Props {
  milestone: Milestone;
  color: string;
  planets: PlanetLink[];
  onPlanetPress: (planetId: string) => void;
}

export const MilestoneCard = ({ milestone, color, planets, onPlanetPress }: Props) => {
  const isUpcoming = milestone.status === 'upcoming';

  return (
    <View style={[styles.card, isUpcoming && styles.cardUpcoming]}>
      <View style={styles.header}>
        <View style={isUpcoming && styles.illustrationUpcoming}>
          <MilestoneIllustration milestone={milestone} size={ILLUSTRATION_SIZE} color={color} />
        </View>
        <View style={styles.headerText}>
          <Text style={[styles.year, { color }]}>{isUpcoming ? milestone.dateLabel : milestone.year}</Text>
          <Text style={styles.meta} numberOfLines={2}>
            {isUpcoming ? milestone.mission : `${milestone.dateLabel} · ${milestone.mission}`}
          </Text>
          <Text style={styles.agency}>{milestone.agency}</Text>
        </View>
      </View>
      {isUpcoming && (
        <View style={[styles.badge, { borderColor: `${color}66` }]}>
          <Text style={[styles.badgeText, { color }]}>{TIMELINE_COPY.upcomingBadge}</Text>
        </View>
      )}
      <Text style={styles.title}>{milestone.title}</Text>
      <Text style={styles.description}>{milestone.description}</Text>
      {planets.length > 0 && (
        <View style={styles.planets}>
          {planets.map((planet) => (
            <Pressable
              key={planet.id}
              onPress={() => onPlanetPress(planet.id)}
              style={({ pressed }) => [
                styles.planetChip,
                { borderColor: `${planet.accentColor}55` },
                pressed && styles.pressed,
              ]}
              accessibilityRole="button"
              accessibilityLabel={`Ver ${planet.name}`}
            >
              <View style={[styles.planetDot, { backgroundColor: planet.accentColor }]} />
              <Text style={styles.planetName}>{planet.name}</Text>
              <Ionicons name="chevron-forward" size={12} color={COLORS.textSecondary} />
            </Pressable>
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    padding: SPACING.md,
    gap: 10,
    borderRadius: BORDER_RADIUS.lg,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.06)',
    backgroundColor: 'rgba(20, 19, 26, 0.92)',
  },
  cardUpcoming: {
    borderStyle: 'dashed',
    borderColor: 'rgba(255, 255, 255, 0.14)',
    backgroundColor: 'rgba(20, 19, 26, 0.6)',
  },
  illustrationUpcoming: {
    opacity: 0.8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  headerText: {
    flex: 1,
    gap: 2,
  },
  year: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.lg,
    letterSpacing: 0.5,
  },
  meta: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textPrimary,
  },
  agency: {
    fontFamily: FONTS.regular,
    fontSize: 11,
    color: COLORS.textSecondary,
  },
  badge: {
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderRadius: BORDER_RADIUS.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontFamily: FONTS.semiBold,
    fontSize: 9,
    letterSpacing: 1.2,
  },
  title: {
    fontFamily: FONTS.bold,
    fontSize: FONT_SIZES.md,
    color: COLORS.textPrimary,
  },
  description: {
    fontFamily: FONTS.regular,
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
  planets: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: SPACING.sm,
  },
  planetChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: BORDER_RADIUS.full,
    borderWidth: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.97 }],
  },
  planetDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  planetName: {
    fontFamily: FONTS.semiBold,
    fontSize: FONT_SIZES.xs,
    color: COLORS.textPrimary,
  },
});
