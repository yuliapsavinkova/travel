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

const Navigation = ({ blogPaths = [], resourcePaths = [] }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const lastScrollY = useRef(0);
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const isMobileMenuOpenRef = useRef(isMobileMenuOpen);
  isMobileMenuOpenRef.current = isMobileMenuOpen;
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    if (isMobileMenuOpen) {
      setIsHidden(false);
    }
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    let observer: IntersectionObserver | null = null;

    if (sentinel && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (entry) {
            setIsScrolled(!entry.isIntersecting);
          }
        },
        { threshold: 0 }
      );
      observer.observe(sentinel);
    }

    let frameId = 0;

    const handleScroll = () => {
      if (frameId) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const currentScrollY = window.scrollY;

        if (!observer) {
          setIsScrolled(currentScrollY > 24);
        }

        if (isMobileMenuOpenRef.current) {
          setIsHidden(false);
          return;
        }

        if (currentScrollY <= 60 || currentScrollY < lastScrollY.current) {
          setIsHidden(false);
        } else if (currentScrollY > lastScrollY.current && currentScrollY > 150) {
          setIsHidden(true);
        }

        lastScrollY.current = Math.max(0, currentScrollY);
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      if (observer) {
        observer.disconnect();
      }
    };
  }, []);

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
      lastScrollY.current = 0;
    }
  }, [pathname]);

  const blogRouteSet = useMemo(() => {
    return new Set(['/blog', ...blogPaths]);
  }, [blogPaths]);

  const resourceRouteSet = useMemo(() => {
    return new Set(resourcePaths);
  }, [resourcePaths]);

  const checkActive = (href: string) => {
    if (href === '/') return pathname === '/';
    if (href === '/blog' && pathname && blogRouteSet.has(pathname)) return true;
    if (href === '/resources' && pathname && resourceRouteSet.has(pathname)) return true;
    return pathname === href || pathname?.startsWith(`${href}/`);
  };

  return (
    <>
      <div ref={sentinelRef} className="nav-scroll-sentinel" aria-hidden="true" />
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
              <Link href="/blog" className="btn-gold desktop-only">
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
          </div>
        </div>
      </div>
    </>
  );
};

export default Navigation;
