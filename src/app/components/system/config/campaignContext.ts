// src/app/components/system/Header/campaignContext.ts

export type CampaignKey =
  | 'festival'
  | 'awards-submissions'
  | 'awards-voting'
  | 'academy'
  | 'capital'
  | 'scholarship'
  | 'membership'
  | 'evergreen';

export type CampaignContext = {
  key: CampaignKey;
  start: string;
  end: string;
  cta: {
    label: string;
    href: string;
    variant: 'primary' | 'secondary';
  };
  descriptor: string;

  /** Utility bar announcement (optional) */
  announcement?: {
    message: string;
    href?: string;
  };
};

export const CAMPAIGNS: CampaignContext[] = [
  {
    key: 'festival',
    start: '2028-03-01',
    end: '2028-05-01',
    cta: {
      label: 'Festival Passes',
      href: '/festival/tickets',
      variant: 'primary',
    },
    descriptor: 'Nexus Festival • Multicultural Arts & Media',
    announcement: {
      message: 'Nexus Festival • Passes Available',
      href: '/festival/tickets',
    },
  },
  {
    key: 'awards-submissions',
    start: '2027-10-01',
    end: '2027-12-15',
    cta: {
      label: 'Submit Your Work',
      href: '/awards/submissions',
      variant: 'primary',
    },
    descriptor: 'Recognizing Excellence in Media & Culture',
    announcement: {
      message: 'IMA Awards • Submissions Open',
      href: '/awards/submissions',
    },
  },
  {
    key: 'awards-voting',
    start: '2028-01-10',
    end: '2028-02-15',
    cta: {
      label: 'Member Voting',
      href: '/awards/voting',
      variant: 'primary',
    },
    descriptor: 'IMA Awards • Member Deliberation Period',
    announcement: {
      message: 'IMA Awards • Member Voting Now Open',
      href: '/awards/voting',
    },
  },
  {
    key: 'academy',
    start: '2027-02-01',
    end: '2027-04-30',
    cta: {
      label: 'Apply to the Academy',
      href: '/academy/apply',
      variant: 'primary',
    },
    descriptor: 'Education • Training • Creative Leadership',
    announcement: {
      message: 'IMA Academy • Applications Open',
      href: '/academy/apply',
    },
  },
  {
    key: 'capital',
    start: '2027-09-01',
    end: '2027-12-31',
    cta: {
      label: 'Support the Mission',
      href: '/donate/campaign',
      variant: 'primary',
    },
    descriptor: 'Building a National Cultural Institution',
    announcement: {
      message: 'Help Build the Future of IMA',
      href: '/donate/campaign',
    },
  },
  {
    key: 'scholarship',
    start: '2027-05-01',
    end: '2027-06-30',
    cta: {
      label: 'Fund a Scholarship',
      href: '/scholarships/give',
      variant: 'primary',
    },
    descriptor: 'Investing in the Next Generation of Creators',
    announcement: {
      message: 'Scholarships • Support Emerging Creators',
      href: '/scholarships/give',
    },
  },
  {
    key: 'membership',
    start: '2026-08-01',
    end: '2026-10-31',
    cta: {
      label: 'Join IMA',
      href: '/membership',
      variant: 'primary',
    },
    descriptor: 'A Professional Membership for Creative Excellence',
    announcement: {
      message: 'IMA Membership • Applications Open',
      href: '/membership',
    },
  },
];

/* =====================================================
   RESOLVER
   ===================================================== */

function isWithinWindow(
  now: Date,
  start: string,
  end: string
): boolean {
  return now >= new Date(start) && now <= new Date(end);
}

export function getActiveCampaign(
  now: Date = new Date()
): CampaignContext {
  const active = CAMPAIGNS.find((campaign) =>
    isWithinWindow(now, campaign.start, campaign.end)
  );

  if (active) return active;

  return {
  key: 'evergreen',
  start: '',
  end: '',
  cta: {
    label: 'Donate',
    href: '/donate',
    variant: 'primary',
  },
  descriptor: 'A Global Cultural & Educational Institution',
  announcement: {
    message: 'Preserving Legacy • Educating Creators • Shaping the Future',
    href: '/about',
  },
};
}