import { INVITE_BADGE, REFERRALS } from '../types';
import { ArrowUpRightIcon } from './Icons';

export interface ReferralPromoCardProps {
  badge?: string;
  title?: string;
  description?: string;
  link?: string;
  ctaLabel?: string;
  variant?: 'primary' | 'secondary';
  ariaLabel?: string;
}

export default function ReferralPromoCard({
  badge = INVITE_BADGE,
  title = 'TrustedHousesitters',
  description = REFERRALS.THS.sitterInviteText,
  link = REFERRALS.THS.link,
  ctaLabel = REFERRALS.THS.cta,
  variant = 'primary',
  ariaLabel = 'Member invite',
}: ReferralPromoCardProps) {
  const isSecondary = variant === 'secondary';
  const cardClass = isSecondary
    ? 'sidebar-card sidebar-callout-card sidebar-callout-card-secondary'
    : 'sidebar-card sidebar-callout-card';
  const ctaClass = isSecondary
    ? 'btn-outline-dark sidebar-callout-cta'
    : 'btn-gold sidebar-callout-cta';

  return (
    <section className={cardClass} aria-label={ariaLabel}>
      <span className="sidebar-callout-badge">{badge}</span>
      <h3 className="sidebar-callout-title">{title}</h3>
      <p className="sidebar-callout-desc">{description}</p>
      <a href={link} target="_blank" rel="noopener noreferrer" className={ctaClass}>
        <span>{ctaLabel}</span>
        <ArrowUpRightIcon size={13} style={{ marginLeft: '6px' }} aria-hidden="true" />
      </a>
    </section>
  );
}
