import type { ComponentProps } from 'react';
import type { Ionicons } from '@expo/vector-icons';
import { COLORS } from '@/core/theme/colors';
import type { MilestoneCategory } from '@/core/types/milestone.types';

export interface CategoryMeta {
  icon: ComponentProps<typeof Ionicons>['name'];
  color: string;
}

export const CATEGORY_META: Record<MilestoneCategory, CategoryMeta> = {
  humans: { icon: 'people-outline', color: COLORS.milestones.humans },
  moon: { icon: 'moon-outline', color: COLORS.milestones.moon },
  planets: { icon: 'planet-outline', color: COLORS.milestones.planets },
  telescopes: { icon: 'telescope-outline', color: COLORS.milestones.telescopes },
  spacecraft: { icon: 'rocket-outline', color: COLORS.milestones.spacecraft },
};

export const TIMELINE_COPY = {
  title: 'LÍNEA DEL TIEMPO',
  todayLabel: 'HOY',
  todayMessage: 'Aquí estamos. Lo que sigue aún está por escribirse.',
  upcomingBadge: 'PRÓXIMAMENTE',
} as const;
