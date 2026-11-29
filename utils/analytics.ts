declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
  }
}

interface AnalyticsEventParams {
  event_category?: string;
  event_label?: string;
  value?: number;
  [key: string]: unknown;
}

// In-memory cache to prevent rapid duplicate events within 800ms (e.g. accidental double-clicks)
const recentEvents = new Map<string, number>();

const PRODUCTION_HOSTNAMES = new Set(['sitterjourney.com', 'www.sitterjourney.com']);

function isAnalyticsEnabled(): boolean {
  if (typeof window === 'undefined') return false;
  if (process.env.NODE_ENV !== 'production') return false;
  return PRODUCTION_HOSTNAMES.has(window.location.hostname);
}

/**
 * Dispatches a single canonical event to Google Analytics (gtag.js) and dataLayer.
 * Safe to call in browser environments; no-ops during SSR and outside production hostnames.
 */
function trackEvent(eventName: string, params?: AnalyticsEventParams): void {
  if (!isAnalyticsEnabled()) return;

  // Deduplicate identical events triggered in rapid succession (< 800ms)
  const dedupeKey = `${eventName}:${params?.link_url || params?.form_name || params?.page_path || params?.event_label || ''}`;
  const now = Date.now();
  const lastTime = recentEvents.get(dedupeKey);
  if (lastTime && now - lastTime < 800) {
    return;
  }
  recentEvents.set(dedupeKey, now);

  // Prune cache if it grows
  if (recentEvents.size > 40) {
    for (const [key, timestamp] of recentEvents.entries()) {
      if (now - timestamp > 4000) {
        recentEvents.delete(key);
      }
    }
  }

  try {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    } else if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event: eventName,
        ...params,
      });
    }
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.warn('[Analytics] Failed to track event:', error);
    }
  }
}

interface ReferralPartnerInfo {
  partner: string;
  isReferral: boolean;
}

/**
 * Detects if a URL is a known referral or partner program and returns its brand name.
 */
export function detectReferralPartner(url: string): ReferralPartnerInfo {
  if (!url) return { partner: 'Unknown', isReferral: false };
  const lower = url.toLowerCase();

  if (lower.includes('trustedhousesitters.com')) {
    return { partner: 'TrustedHousesitters', isReferral: true };
  }
  if (lower.includes('rover.com')) {
    return { partner: 'Rover', isReferral: true };
  }
  if (lower.includes('visible.com')) {
    return { partner: 'Visible Wireless', isReferral: true };
  }

  // General check for referral / affiliate URL query patterns
  if (
    lower.includes('/refer/') ||
    lower.includes('referralcode=') ||
    lower.includes('refer-a-friend') ||
    lower.includes('ref=')
  ) {
    return { partner: 'Affiliate Partner', isReferral: true };
  }

  return { partner: 'External', isReferral: false };
}

interface SocialNetworkInfo {
  network: string;
  isSocial: boolean;
}

/**
 * Detects if a URL points to a social network profile or email link.
 */
export function detectSocialNetwork(url: string): SocialNetworkInfo {
  if (!url) return { network: 'Unknown', isSocial: false };
  const lower = url.toLowerCase();

  if (lower.includes('instagram.com')) {
    return { network: 'Instagram', isSocial: true };
  }
  if (lower.includes('facebook.com') || lower.includes('fb.com')) {
    return { network: 'Facebook', isSocial: true };
  }
  if (lower.includes('tiktok.com')) {
    return { network: 'TikTok', isSocial: true };
  }
  if (lower.includes('twitter.com') || lower.includes('x.com')) {
    return { network: 'X / Twitter', isSocial: true };
  }
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) {
    return { network: 'YouTube', isSocial: true };
  }
  if (lower.includes('pinterest.com')) {
    return { network: 'Pinterest', isSocial: true };
  }
  if (lower.startsWith('mailto:')) {
    return { network: 'Email', isSocial: true };
  }

  return { network: 'External', isSocial: false };
}

/**
 * 0. PAGE VIEW (INITIAL + NEXT.JS SOFT NAVIGATIONS)
 * Ensures accurate page_path and document.title on client-side App Router transitions.
 */
export function trackPageView(options?: {
  pagePath?: string;
  pageLocation?: string;
  pageTitle?: string;
}): void {
  const currentPath =
    options?.pagePath || (typeof window !== 'undefined' ? window.location.pathname : '');
  const currentLocation =
    options?.pageLocation || (typeof window !== 'undefined' ? window.location.href : '');
  const currentTitle =
    options?.pageTitle || (typeof document !== 'undefined' ? document.title : '');

  if (!currentPath) return;

  trackEvent('page_view', {
    page_path: currentPath,
    page_location: currentLocation,
    page_title: currentTitle,
  });
}

/**
 * 1. FLOATING READER CTA CLICK
 * Triggered when a reader clicks the sticky discount bar at the bottom of articles.
 */
export function trackFloatingCtaClick(options: {
  text: string;
  promoLink: string;
  ctaId?: string;
  articleTitle?: string;
  articleSlug?: string;
}): void {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const currentTitle = typeof document !== 'undefined' ? document.title : '';
  const currentHref = typeof window !== 'undefined' ? window.location.href : '';

  const cleanArticleTitle =
    options.articleTitle ||
    (typeof document !== 'undefined'
      ? document.querySelector('h1.detail-title-text, h1')?.textContent?.trim() ||
        document.title.replace(/\s*\|.*$/, '').trim()
      : 'Unknown Article');

  const slug =
    options.articleSlug ||
    currentPath.replace(/^\/(?:travel\/)?/, '').replace(/\/$/, '') ||
    'unknown';

  trackEvent('floating_cta_click', {
    event_category: 'conversion',
    event_label: `${cleanArticleTitle} — Floating CTA: ${options.text}`,
    cta_text: options.text,
    link_url: options.promoLink,
    link_id: options.ctaId || 'referral-cta-link',
    link_placement: 'floating_reader_bar',
    article_title: cleanArticleTitle,
    article_slug: slug,
    page_location: currentHref,
    page_path: currentPath,
    page_title: currentTitle,
    outbound: true,
  });
}

/**
 * 2. IN-ARTICLE REFERRAL CLICK
 * Triggered when a reader clicks a referral or affiliate partner link inside an article, sidebar, card, or footer.
 */
export function trackInArticleReferralClick(options: {
  linkUrl: string;
  linkText: string;
  partner?: string;
  articleTitle?: string;
  articleSlug?: string;
  linkPlacement?:
    | 'in_article'
    | 'resource_callout'
    | 'sidebar_callout'
    | 'faq_callout'
    | 'resource_card'
    | 'footer'
    | 'general';
}): void {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const currentTitle = typeof document !== 'undefined' ? document.title : '';
  const currentHref = typeof window !== 'undefined' ? window.location.href : '';

  const cleanArticleTitle =
    options.articleTitle ||
    (typeof document !== 'undefined'
      ? document.querySelector('h1.detail-title-text, h1')?.textContent?.trim() ||
        document.title.replace(/\s*\|.*$/, '').trim()
      : 'Unknown Article');

  const slug =
    options.articleSlug ||
    currentPath.replace(/^\/(?:travel\/)?/, '').replace(/\/$/, '') ||
    'unknown';

  const partnerName = options.partner || detectReferralPartner(options.linkUrl).partner;
  const cleanLinkText = (options.linkText || 'Referral Link').trim().slice(0, 80);

  trackEvent('in_article_referral_click', {
    event_category: 'referral',
    event_label: `${cleanArticleTitle} — ${options.linkPlacement || 'in_article'}: ${partnerName} ("${cleanLinkText}")`,
    partner: partnerName,
    link_text: cleanLinkText,
    link_url: options.linkUrl,
    link_placement: options.linkPlacement || 'in_article',
    article_title: cleanArticleTitle,
    article_slug: slug,
    page_location: currentHref,
    page_path: currentPath,
    page_title: currentTitle,
    outbound: true,
  });
}

/**
 * 3. CONTACT MODAL OPEN & FORM SUBMISSION
 * Triggered when a visitor opens or submits the contact message modal.
 */
export function trackContactModalOpen(options?: {
  placement?: 'footer' | 'about_page' | 'general';
}): void {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const currentTitle = typeof document !== 'undefined' ? document.title : '';
  const currentHref = typeof window !== 'undefined' ? window.location.href : '';
  const placement = options?.placement || 'general';

  trackEvent('contact_modal_open', {
    event_category: 'engagement',
    event_label: `Contact Modal Open (${placement}) on ${currentPath || 'Site'}`,
    link_placement: placement,
    page_location: currentHref,
    page_path: currentPath,
    page_title: currentTitle,
  });
}

export function trackContactFormSubmit(options?: {
  formName?: string;
  pagePath?: string;
  pageTitle?: string;
}): void {
  const currentPath =
    typeof window !== 'undefined' ? window.location.pathname : options?.pagePath || '';
  const currentTitle = typeof document !== 'undefined' ? document.title : options?.pageTitle || '';
  const currentHref = typeof window !== 'undefined' ? window.location.href : '';
  const formName = options?.formName || 'Global Contact Modal';

  trackEvent('contact_form_submit', {
    event_category: 'lead',
    event_label: `Contact Form Submit on ${currentPath || 'Site'}`,
    form_name: formName,
    page_location: currentHref,
    page_path: currentPath,
    page_title: currentTitle,
    value: 1,
  });
}

/**
 * 4. PROFESSIONAL PORTFOLIO VISIT
 * Triggered when a reader clicks out to Yulia's Pet Sitting Portfolio (yulia.sitterjourney.com).
 */
export function trackPortfolioVisit(options: {
  linkUrl: string;
  linkText?: string;
  linkPlacement?: 'footer' | 'about_page' | 'in_article' | 'general';
  articleTitle?: string;
}): void {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const currentTitle = typeof document !== 'undefined' ? document.title : '';
  const currentHref = typeof window !== 'undefined' ? window.location.href : '';

  const cleanArticleTitle =
    options.articleTitle ||
    (typeof document !== 'undefined'
      ? document.querySelector('h1.detail-title-text, h1')?.textContent?.trim() ||
        document.title.replace(/\s*\|.*$/, '').trim()
      : 'General Site');

  const placement = options.linkPlacement || 'general';
  const cleanLinkText = (options.linkText || 'Professional Portfolio').trim().slice(0, 80);

  trackEvent('portfolio_visit', {
    event_category: 'portfolio',
    event_label: `Portfolio Visit: ${cleanLinkText} (${placement}) from ${cleanArticleTitle}`,
    destination_url: options.linkUrl,
    link_url: options.linkUrl,
    link_text: cleanLinkText,
    link_placement: placement,
    referring_page: cleanArticleTitle,
    page_location: currentHref,
    page_path: currentPath,
    page_title: currentTitle,
    outbound: true,
  });
}

/**
 * 5. SOCIAL PROFILE CLICK
 * Triggered when a reader clicks an Instagram, Facebook, TikTok, Pinterest, or Email link.
 */
export function trackSocialClick(options: {
  network: string;
  linkUrl: string;
  placement?: 'hero' | 'footer' | 'in_article' | 'about_page' | 'general' | string;
  pagePath?: string;
  pageTitle?: string;
}): void {
  const currentPath =
    typeof window !== 'undefined' ? window.location.pathname : options.pagePath || '';
  const currentTitle = typeof document !== 'undefined' ? document.title : options.pageTitle || '';
  const currentHref = typeof window !== 'undefined' ? window.location.href : '';
  const placement = options.placement || 'general';

  trackEvent('social_profile_click', {
    event_category: 'social',
    event_label: `Social Click: ${options.network} (${placement}) from ${currentPath || 'Site'}`,
    social_network: options.network,
    link_url: options.linkUrl,
    link_placement: placement,
    page_location: currentHref,
    page_path: currentPath,
    page_title: currentTitle,
    outbound: true,
  });
}

/**
 * 6. GUIDE / FAQ TRACK SWITCH
 * Triggered when a visitor switches between House Sitters and Homeowners tabs.
 */
export function trackGuideTrackSwitch(options: {
  section: 'guides' | 'faq';
  track: 'sitters' | 'homeowners';
}): void {
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  const currentTitle = typeof document !== 'undefined' ? document.title : '';
  const currentHref = typeof window !== 'undefined' ? window.location.href : '';

  trackEvent('guide_track_switch', {
    event_category: 'engagement',
    event_label: `${options.section === 'faq' ? 'FAQ' : 'Guides'} Track: ${options.track}`,
    section: options.section,
    track: options.track,
    page_location: currentHref,
    page_path: currentPath,
    page_title: currentTitle,
  });
}
