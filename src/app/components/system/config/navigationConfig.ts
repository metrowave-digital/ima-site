// src/app/components/system/Header/navigationConfig.ts

export type NavItem = {
  label: string;
  href?: string;
  children?: NavItem[];
  memberOnly?: boolean;
};

export type HeaderCTA = {
  label: string;
  href: string;
  variant: 'primary' | 'secondary';
};

export type FooterSection = {
  title: string;
  items: NavItem[];
};

export const NAVIGATION: NavItem[] = [
  { label: 'About', href: '/about' },

  {
    label: 'Programs',
    children: [
      { label: 'IMA Academy', href: '/programs/academy' },
      { label: 'Museum of Multicultural Media', href: '/programs/museum' },
      { label: 'IMA Studios', href: '/programs/studios' },
      { label: 'Education & Workforce', href: '/programs/education' },
    ],
  },

  {
    label: 'Festival',
    children: [
      { label: 'Festival Overview', href: '/festival/overview' },
      { label: 'Film', href: '/festival/film' },
      { label: 'Theatre', href: '/festival/theatre' },
      { label: 'New Media', href: '/festival/new-media' },
      { label: 'Live Events', href: '/festival/live-events' },
    ],
  },

  {
    label: 'Awards',
    children: [
      { label: 'Nexus Awards', href: '/awards/nexus-awards' },
      { label: 'Hall of Fame', href: '/awards/hall-of-fame' },
      { label: 'Submissions', href: '/awards/submissions' },
      { label: 'Voting', href: '/awards/voting', memberOnly: true },
    ],
  },

  { label: 'News', href: '/news' },
];

export const FOOTER_NAV: FooterSection[] = [
  {
    title: 'Organization',
    items: [
      { label: 'About IMA', href: '/about' },
      { label: 'Leadership & Governance', href: '/about/governance' },
      { label: 'Membership', href: '/membership' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    title: 'Programs',
    items: [
      { label: 'IMA Academy', href: '/programs/academy' },
      { label: 'Museum', href: '/programs/museum' },
      { label: 'IMA Studios', href: '/programs/studios' },
      { label: 'Education & Workforce', href: '/programs/education' },
    ],
  },
  {
    title: 'Festival & Awards',
    items: [
      { label: 'Nexus Festival', href: '/festival/overview' },
      { label: 'Nexus Awards', href: '/awards/nexus-awards' },
      { label: 'Hall of Fame', href: '/awards/hall-of-fame' },
      { label: 'Submissions', href: '/awards/submissions' },
    ],
  },
];

export const FOOTER_LEGAL: NavItem[] = [
  { label: 'Privacy Policy', href: '/legal/privacy' },
  { label: 'Terms of Use', href: '/legal/terms' },
  { label: 'Accessibility', href: '/legal/accessibility' },
];

export function getHeaderCTA(): HeaderCTA {
  const now = new Date();
  const isFestivalSeason =
    now >= new Date('2028-03-01') && now <= new Date('2028-05-01');

  return isFestivalSeason
    ? { label: 'Festival Passes', href: '/festival/tickets', variant: 'primary' }
    : { label: 'Donate', href: '/donate', variant: 'primary' };
}