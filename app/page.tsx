import type { Metadata } from 'next';
import Link from 'next/link';
import CommonCard from '../components/CommonCard';
import HomeHero from '../components/HomeHero';
import { CalendarIcon, StarIcon } from '../components/Icons';
import SectionDivider from '../components/SectionDivider';
import { SITTER_POSTS } from '../data/house-sitting/house-sitting';
import { ALL_RESOURCES } from '../data/resources/resources';
import { SITE_COPY } from '../site-config';
import {
  DEFAULT_OG_IMAGE,
  formatCardDate,
  toMetadataTitle,
  toPostSummaries,
} from '../utils/content';

export const metadata: Metadata = {
  title: toMetadataTitle(SITE_COPY.home.title),
  description: SITE_COPY.home.description,
  keywords: [
    'house sitting blog',
    'house sitting blogs',
    'house sitting',
    'pet sitting blog',
    'TrustedHousesitters blog',
    'full-time house sitting',
    'slow travel blog',
  ],
  alternates: {
    canonical: 'https://sitterjourney.com',
  },
  openGraph: {
    title: SITE_COPY.home.title,
    description: SITE_COPY.home.description,
    url: 'https://sitterjourney.com',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1600,
        height: 840,
        alt: 'Sitter Journey - House Sitting Blog & Full-Time Travel',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_COPY.home.title,
    description: SITE_COPY.home.description,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function HomePage() {
  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://sitterjourney.com/#webpage',
    name: SITE_COPY.home.title,
    url: 'https://sitterjourney.com',
    inLanguage: 'en-US',
    description: SITE_COPY.home.schemaDescription,
    isPartOf: {
      '@id': 'https://sitterjourney.com/#website',
    },
    about: {
      '@id': 'https://sitterjourney.com/blog#blog',
    },
    breadcrumb: {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://sitterjourney.com',
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeJsonLd) }}
      />
      <HomeHero>
        <SectionDivider overlap="above" />
      </HomeHero>

      <div className="container">
        <section className="home-section-wrap" id="mission">
          <div className="text-center">
            <span className="sub-header">House Sitting Blog</span>
            <h2 className="display-title display-title-md">
              Where to start
            </h2>
            <p className="hero-paragraph home-section-intro">
              Top 3 Articles to Get You Started
            </p>
          </div>

          <div className="grid-standard">
            {toPostSummaries(SITTER_POSTS.slice(0, 3)).map((post) => (
              <CommonCard
                key={post.id}
                image={post.imageUrl}
                imageAlt={post.imageAlt}
                metadata={[
                  {
                    icon: <CalendarIcon size={12} />,
                    text: formatCardDate(post.date, post.updatedDate),
                  },
                ]}
                title={post.title}
                description={post.excerpt}
                slug={`/${post.slug}`}
                actionLabel="Read Guide"
              />
            ))}
          </div>

          <div className="home-section-footer text-center">
            <Link href="/blog" className="home-footer-link">
              <span>or explore the </span>
              <span className="serif-italic">house sitting blog &rarr;</span>
            </Link>
          </div>
        </section>
      </div>

      <SectionDivider />

      <div className="container">
        <section className="home-section-wrap text-center" id="why-house-sitting">
          <div className="glass-card home-feature-card">
            <span className="sub-header">My Travel Approach</span>
            <h2 className="display-title display-title-md">Why House Sitting</h2>
            <p className="hero-paragraph home-feature-paragraph">
              Accommodation typically accounts for a significant share of travel expenses, often
              40% to 70%. Finding ways to reduce that cost is what makes long-term travel possible.
            </p>
            <p className="hero-paragraph home-feature-paragraph">
              House sitting allows me to stay in real homes in exchange for caring for
              someone&rsquo;s home and pets, something I would do anyway if I had a place of my
              own. Combined with a minimalist approach to spending and living, it allows me to
              travel longer, explore more places, and experience local life rather than just visit
              as a tourist.
            </p>
            <div className="home-cta-group">
              <Link href="/how-much-does-house-sitting-save" className="btn-gold">
                See the Budget Math
              </Link>
              <Link href="/about" className="secondary-btn">
                About My Story
              </Link>
            </div>
          </div>
        </section>
      </div>

      <SectionDivider />

      <div className="container">
        <section className="home-section-wrap" id="tools">
          <div className="text-center">
            <span className="sub-header">{SITE_COPY.resources.eyebrow}</span>
            <h2 className="display-title display-title-md">{SITE_COPY.resources.heading}</h2>
            <p className="hero-paragraph home-section-intro">{SITE_COPY.resources.subtitle}</p>
          </div>

          <div className="grid-standard">
            {ALL_RESOURCES.map((item) => (
              <CommonCard
                key={item.id}
                title={item.name.replace(/\s+Review$/i, '')}
                image={item.imageUrl}
                imageAlt={item.imageAlt}
                description={item.description}
                badge={item.discountText || item.ctaLabel || 'Tool'}
                slug={`/${item.slug}`}
                actionLabel="Read Review"
                ctaLink={item.link}
                ctaLabel={item.ctaLabel || item.discountText || 'Visit'}
              />
            ))}
          </div>

          <div className="home-section-footer text-center">
            <Link href="/resources" className="home-footer-link">
              <span>or view all </span>
              <span className="serif-italic">resources &rarr;</span>
            </Link>
          </div>
        </section>
      </div>

      <SectionDivider />

      <div className="container">
        <section className="home-section-wrap text-center">
          <div className="glass-card home-feature-card">
            <h2 className="display-title display-title-md">
              What Comes Next
            </h2>
            <p className="hero-paragraph home-feature-paragraph">
              I&apos;m still building this house sitting blog out, so check back as the site grows.
              I&apos;ll keep sharing house sitting stories, travel and packing tips, minimalist
              living, and the lessons I&apos;m learning along the way.
            </p>
            <p className="hero-paragraph home-feature-paragraph">
              My life is designed around intentional living and location independence. I&apos;m
              exploring alternative ways to live comfortably while building a business, all in pursuit
              of a lifestyle that gives you time for the things you love.
            </p>
            <p className="hero-paragraph home-feature-paragraph">
              Stick around. The best is yet to come.
            </p>
            <div className="home-metadata-group-dim">
              <span className="metadata-item">
                <StarIcon size={14} /> House Sitting
              </span>
              <span className="metadata-item">
                <StarIcon size={14} /> Travel &amp; Packing
              </span>
              <span className="metadata-item">
                <StarIcon size={14} /> Minimalism
              </span>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
