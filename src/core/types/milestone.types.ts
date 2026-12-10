export type MilestoneCategory = 'humans' | 'moon' | 'planets' | 'telescopes' | 'spacecraft';

export type MilestoneStatus = 'achieved' | 'upcoming';

export interface Milestone {
  id: string;
  year: number;
  dateLabel: string;
  mission: string;
  agency: string;
  title: string;
  description: string;
  category: MilestoneCategory;
  status: MilestoneStatus;
  isHighlight: boolean;
  planetIds: string[];
}
