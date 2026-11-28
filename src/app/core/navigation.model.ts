export type NavSectionId = 'about' | 'expertise' | 'work' | 'approach' | 'contact';

export interface NavItem {
  readonly id: Exclude<NavSectionId, 'contact'>;
  readonly index: string;
  readonly label: string;
  readonly href: string;
  readonly chapterLabel: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  {
    id: 'about',
    index: '01',
    label: 'About',
    href: '#about',
    chapterLabel: '02 / Who We Are — Editorial Manifesto',
  },
  {
    id: 'expertise',
    index: '02',
    label: 'Expertise',
    href: '#expertise',
    chapterLabel: '02 / Expertise — Systems & Product Engineering',
  },
  {
    id: 'work',
    index: '03',
    label: 'Work',
    href: '#explore',
    chapterLabel: '03 / Work — Selected Digital Platforms',
  },
  {
    id: 'approach',
    index: '04',
    label: 'Approach',
    href: '#explore',
    chapterLabel: '04 / Approach — Assembly, Test, Launch, Operations',
  },
] as const;
