import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SITE_COPY } from '../site-config';
import SocialMediaIcons from './SocialMediaIcons';

interface HomeHeroProps {
  children?: ReactNode;
}

export default function HomeHero({ children }: HomeHeroProps) {
  return (
    <section className="hero-home">
      <div className="hero-home-media">
        <Image
          src="/yulia-miami-beach.jpg"
          alt="Yulia on the beach in Miami, Florida"
          fill
          priority
          fetchPriority="high"
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 62vw, (max-width: 1439px) 68vw, 980px"
          className="hero-home-image"
        />
      </div>

      <div className="container hero-home-inner">
        <div className="hero-home-text">
          <div className="hero-socials-wrapper">
            <SocialMediaIcons className="hero-socials" iconSize={18} />
          </div>
          <h1 className="display-title">
            <span className="hero-title-nowrap">Hi, I&rsquo;m Yulia</span>
          </h1>
          <p className="hero-paragraph">
            On this house sitting blog, I share how I travel {SITE_COPY.travelScope}&mdash;blending
            house sitting, minimalism, and intentional living to live with more freedom. Everything
            I share comes from personal experience, and I&rsquo;m here to show you how you can do
            it too.
          </p>
          <div className="hero-button-group">
            <Link href="/blog" className="btn-gold">
              Read Blog
            </Link>
            <Link href="/resources" className="secondary-btn">
              Resources
            </Link>
          </div>
        </div>
      </div>

      {children}
    </section>
  );
}
