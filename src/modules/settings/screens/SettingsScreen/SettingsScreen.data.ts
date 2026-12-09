import type { ComponentProps } from 'react';
import type { Feather, Ionicons } from '@expo/vector-icons';
import Constants from 'expo-constants';

const APP_VERSION = Constants.expoConfig?.version ?? '1.0.0';

export type SettingsIcon =
  | { set: 'feather'; name: ComponentProps<typeof Feather>['name'] }
  | { set: 'ionicons'; name: ComponentProps<typeof Ionicons>['name'] };

export type SettingsTone = 'accent' | 'danger' | 'muted';

export type SettingsToggleId = 'startWithFavoritePlanet' | 'haptics';

export type SettingsActionId =
  | 'resetApp'
  | 'buyMeACoffee'
  | 'contactDeveloper'
  | 'replayOnboarding'
  | 'about';

interface SettingsRowBase {
  id: string;
  label: string;
  icon: SettingsIcon;
  tone: SettingsTone;
}

export interface SettingsToggleRow extends SettingsRowBase {
  kind: 'toggle';
  toggle: SettingsToggleId;
}

export interface SettingsActionRow extends SettingsRowBase {
  kind: 'action';
  action: SettingsActionId;
  trailing: 'chevron' | 'external';
}

export interface SettingsValueRow extends SettingsRowBase {
  kind: 'value';
  value: string;
}

export type SettingsRowData = SettingsToggleRow | SettingsActionRow | SettingsValueRow;

export interface SettingsSection {
  id: string;
  title: string;
  rows: SettingsRowData[];
}

export const SETTINGS_SECTIONS: SettingsSection[] = [
  {
    id: 'preferences',
    title: 'PREFERENCIAS',
    rows: [
      {
        id: 'start-with-favorite',
        kind: 'toggle',
        toggle: 'startWithFavoritePlanet',
        label: 'Iniciar con planeta favorito',
        icon: { set: 'feather', name: 'star' },
        tone: 'accent',
      },
      {
        id: 'haptics',
        kind: 'toggle',
        toggle: 'haptics',
        label: 'Vibración',
        icon: { set: 'feather', name: 'smartphone' },
        tone: 'accent',
      },
      {
        id: 'reset',
        kind: 'action',
        action: 'resetApp',
        trailing: 'chevron',
        label: 'Restablecer',
        icon: { set: 'feather', name: 'rotate-ccw' },
        tone: 'danger',
      },
    ],
  },
  {
    id: 'support',
    title: 'SOPORTE Y FEEDBACK',
    rows: [
      {
        id: 'buy-me-a-coffee',
        kind: 'action',
        action: 'buyMeACoffee',
        trailing: 'external',
        label: 'Invítame un café',
        icon: { set: 'feather', name: 'coffee' },
        tone: 'accent',
      },
      {
        id: 'contact',
        kind: 'action',
        action: 'contactDeveloper',
        trailing: 'external',
        label: 'Contactar al desarrollador',
        icon: { set: 'feather', name: 'mail' },
        tone: 'accent',
      },
    ],
  },
  {
    id: 'system',
    title: 'SISTEMA',
    rows: [
      {
        id: 'replay-onboarding',
        kind: 'action',
        action: 'replayOnboarding',
        trailing: 'chevron',
        label: 'Ver introducción de nuevo',
        icon: { set: 'feather', name: 'play-circle' },
        tone: 'accent',
      },
      {
        id: 'about',
        kind: 'action',
        action: 'about',
        trailing: 'chevron',
        label: 'Acerca de Astra',
        icon: { set: 'ionicons', name: 'information-circle-outline' },
        tone: 'accent',
      },
      {
        id: 'version',
        kind: 'value',
        value: APP_VERSION,
        label: 'Versión',
        icon: { set: 'feather', name: 'code' },
        tone: 'muted',
      },
    ],
  },
];
