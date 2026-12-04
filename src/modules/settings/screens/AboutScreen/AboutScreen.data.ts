import type { CrewMember } from './components/CrewCard';

export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'developer',
    role: 'DISEÑO Y DESARROLLO',
    name: 'Luis Chumbes',
    description: 'Creador de Astra',
    avatar: { kind: 'initials', value: 'LC' },
    links: [
      { icon: 'logo-github', label: 'GitHub', url: 'https://github.com/Luis3Fernando' },
      { icon: 'logo-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/luis-fernando3', color: '#0A66C2' },
    ],
  },
  {
    id: 'sysari',
    role: 'EN COLABORACIÓN CON',
    name: 'Sysari',
    description: 'Software & Innovation',
    avatar: { kind: 'image', source: require('../../../../../assets/logo_small.png') },
    links: [
      { icon: 'globe-outline', label: 'Sitio web', url: 'https://www.sysari.net/' },
      { icon: 'logo-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/sysari', color: '#0A66C2' },
      { icon: 'logo-instagram', label: 'Instagram', url: 'https://www.instagram.com/sysari__/', color: '#E4405F' },
    ],
  },
];
