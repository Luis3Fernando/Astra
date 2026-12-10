import { useMemo } from 'react';
import { Milestone } from '@/core/types/milestone.types';

export const TODAY_ENTRY_KEY = 'today';

export type TimelineEntry =
  | { kind: 'milestone'; key: string; milestone: Milestone }
  | { kind: 'today'; key: string };

export interface TimelineSection {
  key: string;
  label: string;
  entryKey: string;
}

const toEntry = (milestone: Milestone): TimelineEntry => ({
  kind: 'milestone',
  key: milestone.id,
  milestone,
});

const decadeOf = (year: number) => Math.floor(year / 10) * 10;

const buildDecadeSections = (achieved: Milestone[]): TimelineSection[] =>
  achieved.reduce<TimelineSection[]>((sections, milestone) => {
    const decade = decadeOf(milestone.year);
    const key = `decade-${decade}`;
    if (sections.some((section) => section.key === key)) return sections;
    return [...sections, { key, label: `${decade}`, entryKey: milestone.id }];
  }, []);

export const useTimelineEntries = (milestones: Milestone[]) =>
  useMemo(() => {
    const achieved = milestones.filter((milestone) => milestone.status === 'achieved');
    const upcoming = milestones.filter((milestone) => milestone.status === 'upcoming');

    const entries: TimelineEntry[] = [
      ...achieved.map(toEntry),
      { kind: 'today', key: TODAY_ENTRY_KEY },
      ...upcoming.map(toEntry),
    ];

    const sections: TimelineSection[] = [
      ...buildDecadeSections(achieved),
      { key: TODAY_ENTRY_KEY, label: 'Hoy', entryKey: TODAY_ENTRY_KEY },
      ...(upcoming.length > 0
        ? [{ key: 'upcoming', label: 'Próx.', entryKey: upcoming[0].id }]
        : []),
    ];

    return { entries, sections };
  }, [milestones]);
