import { Milestone } from '@/core/types/milestone.types';

export interface IMilestoneRepository {
  getAll(): Promise<Milestone[]>;
}
