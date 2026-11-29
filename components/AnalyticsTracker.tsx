'use client';

import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import {
  detectReferralPartner,
  detectSocialNetwork,
  isAnalyticsEnabled,
  trackInArticleReferralClick,
  trackPageView,
  trackPortfolioVisit,
  trackSocialClick,
} from '../utils/analytics';

function resolveLinkPlacement(anchor: HTMLAnchorElement) {
  const isFooter = Boolean(anchor.closest('#site-footer, footer'));
  const isResourceCard = Boolean(anchor.closest('.card-internal-cta, .card-wrapper'));
  const isSidebarCallout = Boolean(anchor.closest('.detail-sidebar .sidebar-callout-card'));
  const isFaqCallout = Boolean(anchor.closest('.faq-archive-panel .sidebar-callout-card'));
  const isProseCallout = Boolean(anchor.closest('.prose-accent-box'));
  const isAboutPage = window.location.pathname === '/about';
  const isInsideProse = Boolean(anchor.closest('.prose-content, .detail-rich-content, article'));

  return {
    isResourceCard,
    placement: isFooter
      ? ('footer' as const)
      : isResourceCard
        ? ('resource_card' as const)
        : isSidebarCallout
          ? ('sidebar_callout' as const)
          : isFaqCallout
            ? ('faq_callout' as const)
            : isProseCallout
              ? ('resource_callout' as const)
              : isAboutPage
                ? ('about_page' as const)
                : isInsideProse
                  ? ('in_article' as const)
                  : ('general' as const),
  };
}

export default function AnalyticsTracker() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const search = searchParams?.toString() ?? '';
  const previousUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!isAnalyticsEnabled()) return;

    const currentUrl = search ? `${pathname}?${search}` : pathname;
    if (!currentUrl || previousUrlRef.current === currentUrl) return;

    let attempts = 0;
    let timerId = 0;

    const dispatchPageView = () => {
      if (typeof window.gtag === 'function' || attempts >= 80) {
        previousUrlRef.current = currentUrl;
        trackPageView({
          pagePath: currentUrl,
          pageLocation: window.location.href,
          pageTitle: document.title,
        });
        return;
      }
      attempts += 1;
      timerId = window.setTimeout(dispatchPageView, 50);
    };

    timerId = window.setTimeout(dispatchPageView, 50);

    return () => window.clearTimeout(timerId);
  }, [pathname, search]);

  useEffect(() => {
    const handleGlobalClick = (event: MouseEvent) => {
      if (event && !event.isTrusted) return;

      const target = event.target as HTMLElement | null;
      if (!target) return;

      const anchor = target.closest('a') as HTMLAnchorElement | null;
      if (!anchor || !anchor.href) return;

      const href = anchor.href;

      if (anchor.id === 'mobile-referral-cta' || anchor.closest('#mobile-referral-bar')) {
        return;
      }

      const headingEl = document.querySelector('h1.detail-title-text, h1');
      const articleTitle =
        headingEl?.textContent?.trim() || document.title.replace(/\s*\|.*$/, '').trim();

      if (href.includes('yulia.sitterjourney.com')) {
        const { placement } = resolveLinkPlacement(anchor);
        const linkPlacement =
          placement === 'resource_card' ? 'general' : placement;
        const linkText =
          anchor.textContent?.trim() ||
          anchor.getAttribute('aria-label') ||
          'House & Pet Sitting Services';

        trackPortfolioVisit({
          linkUrl: href,
          linkText,
          linkPlacement,
          articleTitle,
        });
        return;
      }

      const { network, isSocial } = detectSocialNetwork(href);
      if (isSocial) {
        const isFooter = Boolean(anchor.closest('#site-footer, footer'));
        const isHero = Boolean(anchor.closest('.hero-socials-wrapper, header'));
        const isAboutPage = window.location.pathname === '/about';
        const isProse = Boolean(anchor.closest('.prose-content, .detail-rich-content, article'));
        const placement = isFooter
          ? 'footer'
          : isHero
            ? 'hero'
            : isAboutPage
              ? 'about_page'
              : isProse
                ? 'in_article'
                : 'general';

        trackSocialClick({
          network,
          linkUrl: href,
          placement,
        });
        return;
      }

      const { partner, isReferral } = detectReferralPartner(href);
      if (!isReferral) return;

      const { isResourceCard, placement } = resolveLinkPlacement(anchor);
      const linkPlacement = placement === 'about_page' ? 'in_article' : placement;

      const contextTitle = isResourceCard
        ? anchor.closest('.card-wrapper')?.querySelector('.card-title')?.textContent?.trim() ||
          articleTitle
        : articleTitle;

      const linkText =
        anchor.textContent?.trim() ||
        anchor.getAttribute('aria-label') ||
        anchor.getAttribute('title') ||
        partner;

      trackInArticleReferralClick({
        linkUrl: href,
        linkText,
        partner,
        articleTitle: contextTitle,
        linkPlacement,
      });
    };

    // Capture phase intercepts clicks before external navigation
    document.addEventListener('click', handleGlobalClick, { capture: true });

    return () => {
      document.removeEventListener('click', handleGlobalClick, { capture: true });
    };
  }, []);

  return null;
}
