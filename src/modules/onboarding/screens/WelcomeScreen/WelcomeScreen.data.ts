import type { ComponentType } from 'react';
import { SolarSystemScene } from './components/SolarSystemScene';
import { SaturnScene } from './components/SaturnScene';

export interface IntroStep {
  kind: 'intro';
  id: string;
  actionLabel: string;
}

export interface FeatureStep {
  kind: 'feature';
  id: string;
  actionLabel: string;
  title: string;
  description: string;
  Visual: ComponentType;
}

export type OnboardingStep = IntroStep | FeatureStep;

export const ONBOARDING_STEPS: OnboardingStep[] = [
  {
    kind: 'intro',
    id: 'welcome',
    actionLabel: 'Comenzar viaje',
  },
  {
    kind: 'feature',
    id: 'learn',
    actionLabel: 'Siguiente',
    title: 'Aprende',
    description: 'Descubre cómo es cada planeta del sistema solar con datos curiosos y vistas increíbles.',
    Visual: SolarSystemScene,
  },
  {
    kind: 'feature',
    id: 'explore',
    actionLabel: 'Empezar ahora',
    title: 'Comienza',
    description: 'Todo el sistema solar al alcance de tus manos, con información verificada e interactiva.',
    Visual: SaturnScene,
  },
];
