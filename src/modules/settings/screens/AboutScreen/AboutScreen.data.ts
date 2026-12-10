import { COLORS } from '@/core/theme/colors';
import type { CrewMember } from './components/CrewCard';

export const CREW_MEMBERS: CrewMember[] = [
  {
    id: 'developer',
    role: 'DISEÑO Y DESARROLLO',
    name: 'Luis Chumbes',
    description: 'Desarrollador de software',
    avatar: { kind: 'initials', value: 'LC' },
    links: [
      { icon: 'logo-github', label: 'GitHub', url: 'https://github.com/Luis3Fernando' },
      { icon: 'code-slash-outline', label: 'Código de Astra', url: 'https://github.com/Luis3Fernando/Astra' },
      { icon: 'logo-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/in/luis-fernando3', color: COLORS.brands.linkedin },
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
      { icon: 'logo-linkedin', label: 'LinkedIn', url: 'https://www.linkedin.com/company/sysari', color: COLORS.brands.linkedin },
      { icon: 'logo-instagram', label: 'Instagram', url: 'https://www.instagram.com/sysari__/', color: COLORS.brands.instagram },
    ],
  },
];
