export const ROLES = {
  ADMIN: 'admin',
  COACH: 'coach',
  MEDICAL: 'medical',
  OWNER: 'owner',
  AUDIENCE: 'audience'
} as const;

export const ROLE_LABELS = {
  [ROLES.ADMIN]: 'Administrator',
  [ROLES.COACH]: 'Coach',
  [ROLES.MEDICAL]: 'Medical Staff',
  [ROLES.OWNER]: 'Club Owner',
  [ROLES.AUDIENCE]: 'Fan / Audience'
} as const;

export const COLORS = {
  primary: '#F97316',
  secondary: '#16A34A',
  accent: '#FACC15',
  white: '#FFFFFF',
  black: '#000000',
  muted: '#666666'
} as const;

export const ROLE_ROUTES = {
  [ROLES.ADMIN]: '/dashboard/admin',
  [ROLES.COACH]: '/dashboard/coach',
  [ROLES.MEDICAL]: '/dashboard/medical',
  [ROLES.OWNER]: '/dashboard/owner',
  [ROLES.AUDIENCE]: '/dashboard/fan'
} as const;

export const DUMMY_PLAYERS = [
  { id: 1, name: 'LeBron James', number: 23, position: 'Forward', team: 'Warriors', rating: 9.2 },
  { id: 2, name: 'Giannis Antetokounmpo', number: 34, position: 'Center', team: 'Bucks', rating: 9.1 },
  { id: 3, name: 'Kevin Durant', number: 7, position: 'Forward', team: 'Suns', rating: 9.0 }
];

export const DUMMY_TEAMS = [
  { id: 1, name: 'Golden State Warriors', city: 'San Francisco', wins: 65, losses: 17 },
  { id: 2, name: 'Boston Celtics', city: 'Boston', wins: 64, losses: 18 },
  { id: 3, name: 'Denver Nuggets', city: 'Denver', wins: 61, losses: 21 }
];
