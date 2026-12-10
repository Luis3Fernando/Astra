import { IMilestoneRepository } from './milestone.repository.interface';
import { Milestone } from '@/core/types/milestone.types';
import { MILESTONES_DATA } from '../static/milestones.data';

const byYear = (a: Milestone, b: Milestone) => a.year - b.year;

export class MilestoneRepository implements IMilestoneRepository {
  async getAll(): Promise<Milestone[]> {
    return Promise.resolve([...MILESTONES_DATA].sort(byYear));
  }
}

export const milestoneRepository = new MilestoneRepository();
