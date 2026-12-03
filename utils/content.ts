import type { Metadata } from 'next';
import { isValidElement } from 'react';
import {
  AUDIENCE_LABELS,
  type BlogPost,
  type BlogPostSummary,
  type BlogTrack,
  type RelatedArticleItem,
} from '../types';

const SITE_URL = 'https://sitterjourney.com';

const MONTH_INDEX: Record<string, string> = {
  january: '01',
  jan: '01',
  february: '02',
  feb: '02',
  march: '03',
  mar: '03',
  april: '04',
  apr: '04',
  may: '05',
  june: '06',
  jun: '06',
  july: '07',
  jul: '07',
  august: '08',
  aug: '08',
  september: '09',
  sep: '09',
  sept: '09',
  october: '10',
  oct: '10',
  november: '11',
  nov: '11',
  december: '12',
  dec: '12',
};

const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

const formatDisplayDate = (date?: string): string => {
  if (!date) return '';
  const clean = date.replace(/^Updated:\s*/i, '').trim();
  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})$/.exec(clean);
  if (isoMatch) {
    const year = isoMatch[1];
    const monthIdx = Number.parseInt(isoMatch[2], 10) - 1;
    const day = Number.parseInt(isoMatch[3], 10);
    const monthName = MONTH_NAMES[monthIdx];
    if (monthName) {
      return `${monthName} ${day}, ${year}`;
    }
  }
  return clean;
};

export const formatArticleDate = (date?: string, updatedDate?: string): string => {
  if (updatedDate) {
    return `Updated: ${formatDisplayDate(updatedDate)}`;
  }
  if (!date) return '';
  if (/^Updated:\s*/i.test(date)) {
    return `Updated: ${formatDisplayDate(date)}`;
  }
  return `Published: ${formatDisplayDate(date)}`;
};

export const formatCardDate = (date?: string, updatedDate?: string): string => {
  return formatDisplayDate(updatedDate || date);
};

export const formatOrdinal = (value: number): string => {
  const mod100 = value % 100;
  if (mod100 >= 11 && mod100 <= 13) return `${value}th`;
  switch (value % 10) {
    case 1:
      return `${value}st`;
    case 2:
      return `${value}nd`;
    case 3:
      return `${value}rd`;
    default:
      return `${value}th`;
  }
};

// Normalize display dates (e.g., "July 21, 2026", "January 2026") to strict YYYY-MM-DD
export const toIsoDate = (date?: string): string | undefined => {
  if (!date) return undefined;
  const clean = date.replace(/^Updated:\s*/i, '').trim();

  const isoMatch = /^(\d{4})-(\d{2})-(\d{2})/.exec(clean);
  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2]}-${isoMatch[3]}`;
  }

  const fullMatch = /^([a-zA-Z]+)\s+(\d{1,2}),?\s+(\d{4})$/.exec(clean);
  if (fullMatch) {
    const month = MONTH_INDEX[fullMatch[1].toLowerCase()];
    const day = fullMatch[2].padStart(2, '0');
    const year = fullMatch[3];
    if (month) return `${year}-${month}-${day}`;
  }

  const monthYearMatch = /^([a-zA-Z]+)\s+(\d{4})$/.exec(clean);
  if (monthYearMatch) {
    const month = MONTH_INDEX[monthYearMatch[1].toLowerCase()];
    const year = monthYearMatch[2];
    if (month) return `${year}-${month}-01`;
  }

  return undefined;
};

export const DEFAULT_OG_IMAGE = `${SITE_URL}/daisy-banner.jpg`;
export const PUBLISHER_LOGO_URL = `${SITE_URL}/icon-512.png`;

export const toAbsoluteUrl = (url?: string): string => {
  if (!url) return PUBLISHER_LOGO_URL;
  if (url.startsWith('http://') || url.startsWith('https://')) return url;
  return `${SITE_URL}${url.startsWith('/') ? url : `/${url}`}`;
};

export const toMetadataTitle = (title: string): NonNullable<Metadata['title']> => {
  return /(?:^Sitter Journey\s*\||\|\s*Sitter Journey$)/i.test(title.trim())
    ? { absolute: title }
    : title;
};

const isHomeownerPost = (post: Pick<BlogPost, 'track' | 'audience'>): boolean => {
  if (post.track === 'homeowners') return true;
  if (post.track === 'sitters') return false;
  return Boolean(post.audience?.some((a) => /pet parent|homeowner/i.test(a)));
};

export const getPostTrack = (post: Pick<BlogPost, 'track' | 'audience'>): BlogTrack => {
  return isHomeownerPost(post) ? 'homeowners' : 'sitters';
};

export const getTrackPath = (track: BlogTrack): string => {
  return `/blog?track=${track}`;
};

export const getTrackLabel = (track: BlogTrack): string => {
  return AUDIENCE_LABELS[track];
};

export const sortPostsByOrder = <T extends Pick<BlogPost, 'sortOrder'>>(posts: T[]): T[] => {
  return [...posts].sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
};

export const toPostSummaries = (posts: BlogPost[]): BlogPostSummary[] => {
  return posts.map(({ body: _body, ...summary }) => summary);
};

function extractTextFromNode(node: unknown): string {
  if (node == null || typeof node === 'boolean') return '';
  if (typeof node === 'string') {
    return node.replace(/<[^>]+>/g, ' ');
  }
  if (typeof node === 'number') return String(node);
  if (Array.isArray(node)) {
    return node.map(extractTextFromNode).join(' ');
  }
  if (isValidElement(node)) {
    const props = node.props as { children?: unknown };
    return extractTextFromNode(props?.children);
  }
  return '';
}

export const countWords = (body: unknown): number => {
  const text = extractTextFromNode(body).trim();
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
};

export const estimateReadingTime = (body: unknown, wordsPerMinute = 210): string => {
  const wordCount = countWords(body);
  if (!wordCount) return '1 min read';
  const minutes = Math.max(1, Math.ceil(wordCount / wordsPerMinute));
  return `${minutes} min read`;
};

export const resolveRelatedArticles = (
  relatedSlugs: string[] | undefined,
  currentSlug: string,
  pool: RelatedArticleItem[],
  limit = 3
): RelatedArticleItem[] => {
  const bySlug = new Map(pool.map((item) => [item.slug, item]));
  const picked: RelatedArticleItem[] = [];
  const seen = new Set<string>([currentSlug]);

  for (const slug of relatedSlugs ?? []) {
    if (seen.has(slug)) continue;
    const match = bySlug.get(slug);
    if (match) {
      picked.push(match);
      seen.add(slug);
    }
    if (picked.length >= limit) return picked;
  }

  for (const item of pool) {
    if (picked.length >= limit) break;
    if (!seen.has(item.slug)) {
      picked.push(item);
      seen.add(item.slug);
    }
  }

  return picked;
};
