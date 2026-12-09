export const CURRENT_YEAR = new Date().getFullYear();

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
];

export const SITE_CONFIG = {
  name: 'Sitter Journey',
  tagline: 'Full-Time Traveler',
  missionStart: 'May 2025',
  email: 'sitterjourney@gmail.com',
  emailParts: {
    user: 'sitterjourney',
    domain: 'gmail.com',
  },
  googleAnalyticsId: 'G-R0920QKYXK',
  socials: {
    instagram: 'https://instagram.com/sitterjourney',
    facebook: 'https://facebook.com/sitterjourney',
    tiktok: 'https://tiktok.com/@sitterjourney',
    pinterest: 'https://pinterest.com/sitterjourney',
  },
};

const TRAVEL_SCOPE = 'across the globe';

export const SITE_COPY = {
  travelScope: TRAVEL_SCOPE,
  siteTitle: 'Sitter Journey | House Sitting Blog & Slow Travel',
  siteDescription:
    'A house sitting blog sharing real stories, budget math, pet care guides, and TrustedHousesitters tips from full-time solo travel.',
  home: {
    title: 'Sitter Journey | House Sitting Blog & Slow Travel',
    description:
      'Explore a real house sitting blog with full-time travel stories, budget math, pet care guides, and practical tips for sitters and homeowners.',
    schemaDescription: `A house sitting blog following Yulia ${TRAVEL_SCOPE} with real budget math, pet care guides, and slow travel tips.`,
  },
  blog: {
    eyebrow: 'House Sitting Blog',
    heading: 'Guides & Stories.',
    subtitle: 'House sitting tips, checklists, stories, and lessons from my own experience.',
    seoTitle: 'House Sitting Blog: Guides & Tips | Sitter Journey',
    ogTitle: 'House Sitting Blog: Guides, Checklists & Stories',
    description:
      'Read practical house sitting blog posts covering how to get your first sit, TrustedHousesitters tips, budget math, and homeowner checklists.',
    schemaName: 'Sitter Journey House Sitting Blog',
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Common Questions.',
    subtitle: 'My insights on getting started, profile tips, prepping your home, and memberships.',
    seoTitle: 'House Sitting FAQ for Sitters & Owners | Sitter Journey',
    ogTitle: 'House Sitting FAQ for Sitters & Homeowners',
    description:
      'Answers to common questions about house sitting for sitters and homeowners: landing your first stay, memberships, prepping your home, and vetting sitters.',
  },
  resources: {
    eyebrow: 'Resources',
    heading: 'Apps and Services I Use.',
    subtitle: 'I only recommend what I actually use myself on my travels and adventures.',
    seoTitle: 'Resources: Apps & Services I Use | Sitter Journey',
    ogTitle: 'Resources: Apps & Services I Use',
    schemaName: 'Resources: Apps and Services I Use | Sitter Journey',
    description:
      'A curated list of the apps, memberships, and services I use for house sitting and travel. Includes verified discounts.',
  },
  about: {
    title: 'About Yulia: Full-Time House Sitter | Sitter Journey',
    ogTitle: 'About Yulia: Full-Time House Sitter & Traveler',
    description:
      'Learn more about my journey as a solo house sitter, how I travel full-time, and what living this way actually looks like.',
  },
} as const;
