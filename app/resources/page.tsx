import type { Metadata } from 'next';
import CommonCard from '../../components/CommonCard';
import { ALL_RESOURCES } from '../../data/resources/resources';
import { SITE_COPY } from '../../site-config';
import { DEFAULT_OG_IMAGE, toMetadataTitle } from '../../utils/content';

export const metadata: Metadata = {
  title: toMetadataTitle(SITE_COPY.resources.seoTitle),
  description: SITE_COPY.resources.description,
  alternates: {
    canonical: 'https://sitterjourney.com/resources',
  },
  openGraph: {
    title: SITE_COPY.resources.ogTitle,
    description: SITE_COPY.resources.description,
    url: 'https://sitterjourney.com/resources',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1600,
        height: 840,
        alt: 'Sitter Journey Resources & Verified Discounts',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_COPY.resources.ogTitle,
    description: SITE_COPY.resources.description,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function ResourcesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://sitterjourney.com/resources#collection',
        url: 'https://sitterjourney.com/resources',
        name: SITE_COPY.resources.schemaName,
        description:
          'A curated list of apps, memberships, and services I use for house sitting and travel.',
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: ALL_RESOURCES.map((item, index) => ({
            '@type': 'ListItem',
            position: index + 1,
            name: item.name,
            description: item.description,
            url: `https://sitterjourney.com/${item.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://sitterjourney.com/resources#breadcrumb',
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: 'https://sitterjourney.com',
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Resources',
            item: 'https://sitterjourney.com/resources',
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <div className="container section-margin archive-page-container" id="archive">
        <header className="text-center blog-archive-header">
          <span className="sub-header">{SITE_COPY.resources.eyebrow}</span>
          <h1 className="display-title display-title-md">{SITE_COPY.resources.heading}</h1>
          <p className="hero-paragraph blog-archive-subtitle">{SITE_COPY.resources.subtitle}</p>
        </header>

        <div className="grid-standard">
          {ALL_RESOURCES.map((item) => (
            <CommonCard
              key={item.id}
              title={item.name.replace(/\s+Review$/i, '')}
              headingLevel="h2"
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
      </div>
    </>
  );
}
