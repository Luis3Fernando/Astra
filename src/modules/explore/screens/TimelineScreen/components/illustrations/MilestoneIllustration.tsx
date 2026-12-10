import React, { type ComponentType } from 'react';
import { StyleSheet, View } from 'react-native';
import type { Milestone } from '@/core/types/milestone.types';
import { AsteroidImpactIllustration } from './AsteroidImpactIllustration';
import { BlackHoleIllustration } from './BlackHoleIllustration';
import { CassiniIllustration } from './CassiniIllustration';
import { CategoryEmblem } from './CategoryEmblem';
import { CometLandingIllustration } from './CometLandingIllustration';
import { CuriosityIllustration } from './CuriosityIllustration';
import { EuropaClipperIllustration } from './EuropaClipperIllustration';
import { FarSideSampleIllustration } from './FarSideSampleIllustration';
import { HubbleIllustration } from './HubbleIllustration';
import { IcyMoonsIllustration } from './IcyMoonsIllustration';
import { IngenuityIllustration } from './IngenuityIllustration';
import { JamesWebbIllustration } from './JamesWebbIllustration';
import { InterstellarIllustration } from './InterstellarIllustration';
import { LunarFlybyIllustration } from './LunarFlybyIllustration';
import { LunarReturnIllustration } from './LunarReturnIllustration';
import { LunarSouthPoleIllustration } from './LunarSouthPoleIllustration';
import { MarsLanderIllustration } from './MarsLanderIllustration';
import { MercuryFlybyIllustration } from './MercuryFlybyIllustration';
import { MoonLandingIllustration } from './MoonLandingIllustration';
import { PathfinderIllustration } from './PathfinderIllustration';
import { PlutoFlybyIllustration } from './PlutoFlybyIllustration';
import { SeagullOrbitsIllustration } from './SeagullOrbitsIllustration';
import { SpaceStationIllustration } from './SpaceStationIllustration';
import { SpacewalkIllustration } from './SpacewalkIllustration';
import { SputnikIllustration } from './SputnikIllustration';
import { TitanDroneIllustration } from './TitanDroneIllustration';
import { TwinRoversIllustration } from './TwinRoversIllustration';
import { UranusFlybyIllustration } from './UranusFlybyIllustration';
import { VenusLanderIllustration } from './VenusLanderIllustration';
import { VostokIllustration } from './VostokIllustration';
import { VoyagerIllustration } from './VoyagerIllustration';
import type { IllustrationProps } from './illustration.types';
import { useHasBeenActive } from '../AnimationActivity';

const ILLUSTRATIONS: Partial<Record<string, ComponentType<IllustrationProps>>> = {
  'sputnik-1': SputnikIllustration,
  'vostok-1': VostokIllustration,
  'vostok-6': SeagullOrbitsIllustration,
  'voskhod-2': SpacewalkIllustration,
  'apollo-11': MoonLandingIllustration,
  'venera-7': VenusLanderIllustration,
  'mariner-10': MercuryFlybyIllustration,
  'viking-1': MarsLanderIllustration,
  'voyager-launch': VoyagerIllustration,
  'voyager-uranus': UranusFlybyIllustration,
  hubble: HubbleIllustration,
  'mars-pathfinder': PathfinderIllustration,
  iss: SpaceStationIllustration,
  'spirit-opportunity': TwinRoversIllustration,
  cassini: CassiniIllustration,
  curiosity: CuriosityIllustration,
  'voyager-interstellar': InterstellarIllustration,
  philae: CometLandingIllustration,
  'new-horizons': PlutoFlybyIllustration,
  'black-hole-image': BlackHoleIllustration,
  perseverance: IngenuityIllustration,
  'james-webb': JamesWebbIllustration,
  dart: AsteroidImpactIllustration,
  'chandrayaan-3': LunarSouthPoleIllustration,
  'change-6': FarSideSampleIllustration,
  'artemis-2': LunarFlybyIllustration,
  'artemis-landing': LunarReturnIllustration,
  dragonfly: TitanDroneIllustration,
  'europa-clipper': EuropaClipperIllustration,
  juice: IcyMoonsIllustration,
};

interface Props extends IllustrationProps {
  milestone: Milestone;
}

export const MilestoneIllustration = ({ milestone, size, color }: Props) => {
  const hasBeenVisible = useHasBeenActive();
  const Illustration = ILLUSTRATIONS[milestone.id];
  if (!hasBeenVisible) {
    return <View style={[styles.placeholder, { width: size, height: size, backgroundColor: `${color}10` }]} />;
  }
  if (Illustration) return <Illustration size={size} color={color} />;
  return <CategoryEmblem size={size} color={color} category={milestone.category} />;
};

const styles = StyleSheet.create({
  placeholder: {
    borderRadius: 999,
  },
});
