import type { ReactNode } from 'react';

export type BlogTrack = 'sitters' | 'homeowners';

/**
 * SINGLE SOURCE OF TRUTH FOR INVITES, DISCOUNTS & PROMO CARDS
 */
export const INVITE_BADGE = 'Friend Invite';
export const THS_DISCOUNT_PERCENT = 30;
export const sits_completed = 41;

export const REFERRALS = {
  THS: {
    link: 'https://trustedhousesitters.com/refer/raf943607',
    rate: THS_DISCOUNT_PERCENT,
    ratePercent: `${THS_DISCOUNT_PERCENT}%`,
    discount: `${THS_DISCOUNT_PERCENT}% Off`,
    label: `${THS_DISCOUNT_PERCENT}% Off Membership`,
    cta: `${THS_DISCOUNT_PERCENT}% Off Membership`,
  },
  ROVER: {
    link: 'https://www.rover.com/ambas-refer-a-friend/Q93GankN',
    discount: '$20 Credit',
    label: '$20 Rover Credit',
    cta: '$20 Sitter Credit',
  },
  VISIBLE: {
    link: 'https://www.visible.com/get/?66LWM29',
    discount: 'Save $20',
    label: 'Save $20 on Mobile Service',
    cta: 'Save $20 Now',
  },
};

export const YULIA_SITTER_JOURNEY = {
  link: 'https://yulia.sitterjourney.com/',
  display: 'yulia.sitterjourney.com',
};

export interface PromoCardConfig {
  badge?: string;
  title?: string;
  description?: string;
  link?: string;
  ctaLabel?: string;
  ariaLabel?: string;
}

export const THS_SITTERS_PROMO: PromoCardConfig = {
  badge: INVITE_BADGE,
  title: 'TrustedHousesitters',
  description: 'Join the TrustedHousesitters community to travel the world and enjoy free home stays in exchange for caring for pets.',
  link: REFERRALS.THS.link,
  ctaLabel: REFERRALS.THS.cta,
  ariaLabel: 'TrustedHousesitters invite for house sitters',
};

export const THS_HOMEOWNERS_PROMO: PromoCardConfig = {
  badge: INVITE_BADGE,
  title: 'TrustedHousesitters',
  description:
    'Join the TrustedHousesitters community to find a trusted sitter for your home and pets while you are away.',
  link: REFERRALS.THS.link,
  ctaLabel: REFERRALS.THS.cta,
  ariaLabel: 'TrustedHousesitters invite for homeowners',
};

export const PRIVATE_SITTING_PROMO: PromoCardConfig = {
  badge: 'Private Sitting',
  title: 'Invite Yulia Directly',
  description:
    'Prefer having one reliable sitter you can invite back every time you travel? Explore my services.',
  link: YULIA_SITTER_JOURNEY.link,
  ctaLabel: 'Explore My Services',
  ariaLabel: 'Hire Yulia directly for private house sitting',
};

export const TRACK_PROMOS: Record<BlogTrack, PromoCardConfig[]> = {
  sitters: [THS_SITTERS_PROMO],
  homeowners: [THS_HOMEOWNERS_PROMO, PRIVATE_SITTING_PROMO],
};

export interface NavLink {
  label: string;
  title: string;
  href: string;
}

export interface FAQItem {
  id: string;
  audience?: BlogTrack;
  question: string;
  answer: string;
  link?: {
    label: string;
    href: string;
  };
}

export interface Review {
  id: string;
  ownerName: string;
  location: string;
  petNames: string;
  date: string;
  rating: number;
  content: string;
  imageUrl?: string;
}

type BlogAudience = 'Sitters' | 'Pet Parents' | 'Homeowners';

type BlogPillar = 'House Sitting' | 'Minimalism' | 'Destinations' | 'Freedom' | (string & {});

type MonthName =
  | 'January'
  | 'February'
  | 'March'
  | 'April'
  | 'May'
  | 'June'
  | 'July'
  | 'August'
  | 'September'
  | 'October'
  | 'November'
  | 'December';

/** Standard human-readable date format (e.g., "November 23, 2026") */
export type ContentDate = `${MonthName} ${number}, ${number}`;

export interface BlogPost {
  id: string;
  slug: string;
  track?: BlogTrack;
  pillar?: BlogPillar;
  topic?: string;
  title: string;
  navTitle?: string;
  subtitle?: string;
  excerpt: string;
  body: string | ReactNode;
  date?: ContentDate;
  updatedDate?: ContentDate;
  category: string;
  imageUrl: string;
  location: string;
  sortOrder?: number;
  ctaLink?: string;
  ctaLabel?: string;
  isAffiliate?: boolean;
  showStickyCta?: boolean;
  stickyCtaText?: string;
  prevLink?: NavLink;
  nextLink?: NavLink;
  faqIds?: string[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  audience?: BlogAudience[];
  relatedSlugs?: string[];
}

export interface RelatedArticleItem {
  slug: string;
  title: string;
  imageUrl: string;
  href: string;
  category?: string;
}

export type BlogPostSummary = Omit<BlogPost, 'body'>;

export interface TravelGuide {
  id: string;
  slug: string;
  title: string;
  navTitle?: string;
  location: string;
  excerpt: string;
  body: string | ReactNode;
  imageUrl: string;
  date?: ContentDate;
  updatedDate?: ContentDate;
  sortOrder?: number;
  prevLink?: NavLink;
  nextLink?: NavLink;
  faqIds?: string[];
  relatedSlugs?: string[];
}

export interface ResourceItem {
  id: string;
  slug: string;
  name: string;
  navTitle?: string;
  subtitle?: string;
  description: string;
  body: string | ReactNode;
  date?: ContentDate;
  updatedDate?: ContentDate;
  discountText?: string;
  ctaLabel?: string;
  link: string;
  icon: string;
  imageUrl?: string;
  promoNote?: string;
  sortOrder?: number;
  prevLink?: NavLink;
  nextLink?: NavLink;
  faqIds?: string[];
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string[];
  relatedSlugs?: string[];
}

export interface ResourceCategory {
  title: string;
  items: ResourceItem[];
}
