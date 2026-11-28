'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { NAV_ITEMS } from '../site-config';
import BrandLogo from './BrandLogo';
import { MenuIcon, XIcon } from './Icons';

interface NavigationProps {
  blogPaths?: string[];
  resourcePaths?: string[];
}

const STATIC_BLOG_ROUTES = new Set(['/sitters-guides', '/homeowners-guides']);

const Navigation = ({ blogPaths = [], resourcePaths = [] }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 24);

      // If mobile menu is open, never hide the header
      if (isMobileMenuOpen) {
        setIsHidden(false);
        return;
      }

      // Always show header at or near the top of the page, or when scrolling UP
      if (currentScrollY <= 60 || currentScrollY < lastScrollY.current) {
        setIsHidden(false);
      }
      // Scrolling DOWN and well past top hero threshold: Hide header
      else if (currentScrollY > lastScrollY.current && currentScrollY > 150) {
        setIsHidden(true);
      }

      lastScrollY.current = Math.max(0, currentScrollY);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    if (pathname) {
      setIsMobileMenuOpen(false);
      setIsHidden(false);
      setIsScrolled(window.scrollY > 24);
    }
  }, [pathname]);

  const blogRouteSet = useMemo(() => {
    return new Set([...STATIC_BLOG_ROUTES, ...blogPaths]);
  }, [blogPaths]);

  const resourceRouteSet = useMemo(() => {
    return new Set(resourcePaths);
  }, [resourcePaths]);

  const checkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/sitters-guides' && pathname && blogRouteSet.has(pathname)) return true;
    if (href === '/resources' && pathname && resourceRouteSet.has(pathname)) return true;
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`app-header ${isHome ? 'is-home' : ''} ${isScrolled ? 'is-scrolled' : ''} ${isHidden ? 'hidden' : ''}`}
      >
        <div className="nav-wrapper">
          <nav className="header-bar" aria-label="Primary navigation">
            <BrandLogo />
            <div className="desktop-nav">
              {NAV_ITEMS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`btn-nav ${checkActive(item.href) ? 'active' : ''}`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="nav-action-group">
              <Link href="/sitters-guides" className="btn-gold desktop-only">
                Guides
              </Link>
              <button
                type="button"
                className="mobile-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={isMobileMenuOpen}
                aria-controls="mobile-menu-overlay"
              >
                {isMobileMenuOpen ? <XIcon size={24} /> : <MenuIcon size={24} />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <div
        id="mobile-menu-overlay"
        className={`mobile-menu-overlay ${isMobileMenuOpen ? 'open' : ''}`}
        aria-hidden={!isMobileMenuOpen}
      >
        <div className="mobile-menu-content">
          <div className="mobile-nav-stack">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`mobile-menu-item ${checkActive(item.href) ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/sitters-guides"
              className="mobile-menu-item mobile-menu-cta"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Guides
            </Link>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
