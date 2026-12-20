import Link from 'next/link';
import { type ReactNode, useId } from 'react';
import { CURRENT_YEAR, NAV_ITEMS } from '../site-config';
import { REFERRALS, YULIA_SITTER_JOURNEY } from '../types';
import BrandLogo from './BrandLogo';
import { ContactTrigger, EmailTrigger } from './ClientTriggers';
import { ExternalLinkIcon, MailIcon, MessageSquareIcon } from './Icons';
import SectionDivider from './SectionDivider';
import SocialMediaIcons from './SocialMediaIcons';
import SurfHorizon from './SurfHorizon';

interface FooterLink {
  href: string;
  label: string;
}

const SITE_NAME = 'sitterjourney.com';

const EXTERNAL_LINKS: FooterLink[] = [
  { href: YULIA_SITTER_JOURNEY.link, label: 'House & Pet Sitting Services' },
  { href: REFERRALS.THS.link, label: 'TrustedHousesitters' },
];

const LEGAL_LINKS: FooterLink[] = [
  { href: '/privacy', label: 'Privacy' },
  { href: '/disclosure', label: 'Disclosure' },
];

interface NewTabLinkProps extends Pick<FooterLink, 'href'> {
  showIcon?: boolean;
  children: ReactNode;
}

const NewTabLink = ({ href, showIcon = false, children }: NewTabLinkProps) => (
  <Link href={href} target="_blank" rel="noopener noreferrer">
    {children}
    {showIcon && <ExternalLinkIcon size={12} aria-hidden="true" />}
    <span className="sr-only"> (opens in a new tab)</span>
  </Link>
);

interface FooterNavProps {
  title: string;
  children: ReactNode;
}

const FooterNav = ({ title, children }: FooterNavProps) => {
  const titleId = useId();

  return (
    <nav className="footer-col" aria-labelledby={titleId}>
      <h2 className="footer-col-title" id={titleId}>
        {title}
      </h2>
      <ul className="footer-links-list">{children}</ul>
    </nav>
  );
};

const Footer = () => (
  <footer className="footer" id="site-footer">
    <div className="footer-inner">
      <div className="footer-columns">
        <div className="footer-col footer-col-brand">
          <BrandLogo />
          <p className="footer-brand-text">
            A house sitting blog about traveling on your own terms, spending less, and living more.
            Real stories, tips, and practical advice from my adventures.
          </p>
          <SocialMediaIcons className="footer-socials" />
        </div>

        <FooterNav title="Explore">
          {NAV_ITEMS.map(({ href, label }) => (
            <li key={href}>
              <Link href={href}>{label}</Link>
            </li>
          ))}
          {process.env.NODE_ENV === 'development' && (
            <li>
              <Link href="/dev/article-styles">Article Styles (Dev)</Link>
            </li>
          )}
          <li>
            <Link href="/faq">FAQ</Link>
          </li>
        </FooterNav>

        <div className="footer-col-stack">
          <FooterNav title="External Networks">
            {EXTERNAL_LINKS.map(({ href, label }) => (
              <li key={href}>
                <NewTabLink href={href} showIcon>
                  {label}
                </NewTabLink>
              </li>
            ))}
          </FooterNav>

          <FooterNav title="Get in Touch">
            <li>
              <ContactTrigger ariaLabel="Contact">
                <MessageSquareIcon size={12} aria-hidden="true" />
                <span>Contact</span>
              </ContactTrigger>
            </li>
            <li>
              <EmailTrigger ariaLabel="Email">
                <MailIcon size={12} aria-hidden="true" />
                <span>Email</span>
              </EmailTrigger>
            </li>
          </FooterNav>
        </div>
      </div>

      <div className="footer-bottom">
        <p className="footer-copyright">
          <span className="copyright-symbol" aria-hidden="true">
            &copy;
          </span>
          {CURRENT_YEAR} {SITE_NAME}
        </p>

        <p>All Rights Reserved</p>

        <ul className="footer-legal">
          {LEGAL_LINKS.map(({ href, label }) => (
            <li key={href}>
              <NewTabLink href={href}>{label}</NewTabLink>
            </li>
          ))}
        </ul>
      </div>
    </div>

    <SectionDivider overlap="below" />
    <SurfHorizon />
  </footer>
);

export default Footer;
