export interface NavItem {
  name: string;
  path: string;
}

export const NAV_ITEMS: NavItem[] = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Racing', path: '/racing' },
  { name: 'Sponsors', path: '/sponsors' },
  { name: 'Media', path: '/media' },
  { name: 'Contact', path: '/contact' },
];

export const STATS = [
  { label: 'Followers', value: '88.9K', suffix: '+' },
  { label: 'Race Starts', value: '150', suffix: '+' },
  { label: 'Podiums', value: '45', suffix: '' },
  { label: 'Wins', value: '12', suffix: '' },
];

export const SPONSORS = [
  { name: 'Racar Motorsport', logo: 'https://picsum.photos/seed/racar/200/80' },
  { name: 'Partner 1', logo: 'https://picsum.photos/seed/p1/200/80' },
  { name: 'Partner 2', logo: 'https://picsum.photos/seed/p2/200/80' },
  { name: 'Partner 3', logo: 'https://picsum.photos/seed/p3/200/80' },
  { name: 'Partner 4', logo: 'https://picsum.photos/seed/p4/200/80' },
];
