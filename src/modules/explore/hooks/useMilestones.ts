import { useEffect, useState } from 'react';
import { Milestone } from '@/core/types/milestone.types';
import { milestoneRepository } from '@/data/repository/milestone.repository';
import { planetRepository } from '@/data/repository/planet.repository';

export interface PlanetLink {
  id: string;
  name: string;
  accentColor: string;
}

export type PlanetLinksById = Record<string, PlanetLink>;

export const useMilestones = () => {
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [planetsById, setPlanetsById] = useState<PlanetLinksById>({});
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const load = async () => {
      try {
        const [milestoneList, planets] = await Promise.all([
          milestoneRepository.getAll(),
          planetRepository.getAll(),
        ]);
        if (!isMounted) return;
        setMilestones(milestoneList);
        setPlanetsById(
          Object.fromEntries(
            planets.map((planet) => [
              planet.id,
              { id: planet.id, name: planet.name, accentColor: planet.accentColor },
            ])
          )
        );
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    load();
    return () => {
      isMounted = false;
    };
  }, []);

  return { milestones, planetsById, isLoading };
};
