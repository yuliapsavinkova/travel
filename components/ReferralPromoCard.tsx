import { type PromoCardConfig, THS_SITTERS_PROMO } from '../types';
import { ArrowUpRightIcon } from './Icons';

export default function ReferralPromoCard({
  badge = THS_SITTERS_PROMO.badge,
  title = THS_SITTERS_PROMO.title,
  description = THS_SITTERS_PROMO.description,
  link = THS_SITTERS_PROMO.link,
  ctaLabel = THS_SITTERS_PROMO.ctaLabel,
  ariaLabel = 'Member invite',
}: PromoCardConfig) {
  return (
    <section className="sidebar-card sidebar-callout-card" aria-label={ariaLabel}>
      <span className="sidebar-callout-badge">{badge}</span>
      <h3 className="sidebar-callout-title">{title}</h3>
      <p className="sidebar-callout-desc">{description}</p>
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="btn-gold sidebar-callout-cta"
      >
        <span>{ctaLabel}</span>
        <ArrowUpRightIcon size={13} style={{ marginLeft: '6px' }} aria-hidden="true" />
      </a>
    </section>
  );
}
