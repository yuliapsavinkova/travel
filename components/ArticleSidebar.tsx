import Image from 'next/image';
import Link from 'next/link';
import { SITE_COPY } from '../site-config';
import {
  type PromoCardConfig,
  type RelatedArticleItem,
  THS_SITTERS_PROMO,
} from '../types';
import ReferralPromoCard from './ReferralPromoCard';

interface ArticleSidebarProps {
  promoBadge?: string;
  promoTitle?: string;
  promoDescription?: string;
  promoLink?: string;
  promoLabel?: string;
  showPromo?: boolean;
  promos?: PromoCardConfig[];
  relatedArticles?: RelatedArticleItem[];
}

export default function ArticleSidebar({
  promoBadge = THS_SITTERS_PROMO.badge,
  promoTitle = THS_SITTERS_PROMO.title,
  promoDescription = THS_SITTERS_PROMO.description,
  promoLink = THS_SITTERS_PROMO.link,
  promoLabel = THS_SITTERS_PROMO.ctaLabel,
  showPromo = true,
  promos,
  relatedArticles = [],
}: ArticleSidebarProps) {
  const resolvedPromos =
    promos ??
    (showPromo
      ? [
          {
            badge: promoBadge,
            title: promoTitle,
            description: promoDescription,
            link: promoLink,
            ctaLabel: promoLabel,
          },
        ]
      : []);

  return (
    <div className="detail-sidebar-stack">
      <section className="sidebar-card sidebar-author-card" aria-label="About the author">
        <Link
          href="/about"
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-author-avatar-link"
          aria-label="About Yulia (opens in a new tab)"
        >
          <div className="sidebar-author-avatar-wrap">
            <Image
              src="/yulia-with-dog.jpg"
              alt="Yulia, House Sitter and Slow Traveler"
              fill
              sizes="132px"
              className="sidebar-author-avatar"
              style={{ objectFit: 'cover', objectPosition: 'center 20%' }}
            />
          </div>
        </Link>
        <h2 className="sidebar-author-name">
          <Link
            href="/about"
            target="_blank"
            rel="noopener noreferrer"
            className="sidebar-author-name-link"
          >
            Meet Yulia
          </Link>
        </h2>
        <p className="sidebar-author-bio">
          I travel {SITE_COPY.travelScope}, living a lifestyle that blends house sitting,
          minimalism, and intentional travel.
        </p>
        <Link
          href="/about"
          target="_blank"
          rel="noopener noreferrer"
          className="sidebar-author-link"
        >
          <span>About Me</span>
          <span aria-hidden="true">&rarr;</span>
          <span className="sr-only"> (opens in a new tab)</span>
        </Link>
      </section>

      {relatedArticles.length > 0 && (
        <nav
          className="sidebar-card sidebar-related-card"
          aria-label="Other articles you might enjoy"
        >
          <span className="sidebar-eyebrow">You Might Also Enjoy</span>
          <div className="sidebar-related-list">
            {relatedArticles.map((article) => (
              <Link key={article.slug} href={article.href} className="sidebar-related-item">
                <div className="sidebar-related-thumb-wrap">
                  <Image
                    src={article.imageUrl}
                    alt={article.title}
                    fill
                    sizes="72px"
                    className="sidebar-related-thumb"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
                <div className="sidebar-related-meta">
                  <span className="sidebar-related-title">{article.title}</span>
                </div>
              </Link>
            ))}
          </div>
        </nav>
      )}

      {resolvedPromos.length > 0 && (
        <div className="sidebar-callout-stack">
          {resolvedPromos.map((promo, index) => (
            <ReferralPromoCard key={`${promo.title ?? 'promo'}-${index}`} {...promo} />
          ))}
        </div>
      )}
    </div>
  );
}
