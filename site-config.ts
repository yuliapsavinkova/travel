import { sits_completed } from './types';

export const CURRENT_YEAR = new Date().getFullYear();

export const NAV_ITEMS = [
  { label: 'Home', href: '/' },
  { label: 'Blog', href: '/blog' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Resources', href: '/resources' },
  { label: 'About', href: '/about' },
];

export const SITE_STATS = {
  statesCount: '28',
  countriesCount: '42',
  sitsCompleted: String(sits_completed),
  clientRating: '5.0',
  satisfactionRate: '100%',
};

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
  siteTitle: 'Sitter Journey | House Sitting & Full-Time Travel',
  siteDescription:
    'Real stories, budget math, and my insights from experience with house sitting, slow travel, and pet care by Yulia.',
  home: {
    title: 'Sitter Journey | House Sitting & Slow Travel Across the Globe',
    description: `Follow my journey as a solo female traveler and house sitter. I share my insights from experience on traveling ${TRAVEL_SCOPE}, saving on accommodation, and caring for pets.`,
    schemaDescription: `Follow my journey as a solo female traveler and house sitter ${TRAVEL_SCOPE}.`,
  },
  blog: {
    eyebrow: 'Blog',
    heading: 'House Sitting Guides.',
    subtitle: 'House sitting tips, checklists, stories, and lessons from my own experience.',
    seoTitle: 'Blog: House Sitting Tips & Stories | Sitter Journey',
    schemaName: 'Blog: House Sitting Tips & Stories',
  },
  sittersGuides: {
    title: 'House Sitting Guides for Sitters | Sitter Journey',
    description:
      'House sitting tips, real numbers, and honest lessons from my own experience: getting your first sit without reviews, winning competitive sits, and budget math.',
    schemaDescription:
      'House sitting tips, real numbers, and honest lessons from my own experience.',
  },
  homeownersGuides: {
    title: 'Guides for Homeowners & Pet Parents | Sitter Journey',
    description:
      'Checklists, questions to ask, and advice for homeowners welcoming a house sitter, shared from my perspective as a sitter.',
  },
  faq: {
    eyebrow: 'FAQ',
    heading: 'Common Questions.',
    subtitle: 'My insights on getting started, profile tips, prepping your home, and memberships.',
    seoTitle: 'Common Questions: House Sitting for Sitters & Homeowners | Sitter Journey',
    ogTitle: 'Common Questions: House Sitting for Sitters & Homeowners',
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
    title: 'About Yulia: Full-Time Housesitter & Traveler | Sitter Journey',
    ogTitle: 'About Yulia: Full-Time Housesitter & Traveler',
    description:
      'Learn more about my journey as a solo house sitter, how I travel full-time, and what living this way actually looks like.',
  },
} as const;
