import React, { memo } from 'react';
import type { SharedValue } from 'react-native-reanimated';
import type { Milestone } from '@/core/types/milestone.types';
import type { PlanetLink } from '../../../hooks/useMilestones';
import { CATEGORY_META } from '../TimelineScreen.data';
import { MilestoneCard } from './MilestoneCard';
import { TimelineNode, type NodeVariant } from './TimelineNode';
import { TimelineRow } from './TimelineRow';

const nodeVariantFor = (milestone: Milestone): NodeVariant => {
  if (milestone.status === 'upcoming') return 'upcoming';
  return milestone.isHighlight ? 'highlight' : 'default';
};

interface Props {
  milestone: Milestone;
  planets: PlanetLink[];
  offsetY: number | undefined;
  scrollY: SharedValue<number>;
  viewportHeight: SharedValue<number>;
  onRowLayout: (key: string, y: number) => void;
  onPlanetPress: (planetId: string) => void;
}

export const MilestoneRow = memo(
  ({ milestone, planets, offsetY, scrollY, viewportHeight, onRowLayout, onPlanetPress }: Props) => {
    const color = CATEGORY_META[milestone.category].color;

    return (
      <TimelineRow
        rowKey={milestone.id}
        offsetY={offsetY}
        scrollY={scrollY}
        viewportHeight={viewportHeight}
        onRowLayout={onRowLayout}
        node={<TimelineNode variant={nodeVariantFor(milestone)} color={color} />}
      >
        <MilestoneCard
          milestone={milestone}
          color={color}
          planets={planets}
          onPlanetPress={onPlanetPress}
        />
      </TimelineRow>
    );
  }
);
