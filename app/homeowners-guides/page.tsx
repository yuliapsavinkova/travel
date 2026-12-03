import type { Metadata } from 'next';
import BlogArchive from '../../components/BlogArchive';
import { HOMEOWNER_POSTS, SITTER_POSTS } from '../../data/house-sitting/house-sitting';
import { SITE_COPY } from '../../site-config';
import { DEFAULT_OG_IMAGE, toAbsoluteUrl, toIsoDate, toPostSummaries } from '../../utils/content';

export const metadata: Metadata = {
  title: SITE_COPY.homeownersGuides.title,
  description: SITE_COPY.homeownersGuides.description,
  alternates: {
    canonical: 'https://sitterjourney.com/homeowners-guides',
  },
  openGraph: {
    title: SITE_COPY.homeownersGuides.title,
    description: SITE_COPY.homeownersGuides.description,
    url: 'https://sitterjourney.com/homeowners-guides',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1600,
        height: 840,
        alt: 'Sitter Journey - Guides for Homeowners & Pet Parents',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_COPY.homeownersGuides.title,
    description: SITE_COPY.homeownersGuides.description,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function HomeownersGuidesPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': 'https://sitterjourney.com/homeowners-guides#collection',
        url: 'https://sitterjourney.com/homeowners-guides',
        name: 'Guides for Homeowners & Pet Parents',
        description: SITE_COPY.homeownersGuides.description,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: HOMEOWNER_POSTS.map((post, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            url: `https://sitterjourney.com/${post.slug}`,
            name: post.title,
            image: toAbsoluteUrl(post.imageUrl),
            datePublished: toIsoDate(post.date) || post.date,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://sitterjourney.com/homeowners-guides#breadcrumb',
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
            name: 'Guides for Homeowners',
            item: 'https://sitterjourney.com/homeowners-guides',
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

      <div className="container section-margin archive-page-container">
        <BlogArchive
          sitterPosts={toPostSummaries(SITTER_POSTS)}
          homeownerPosts={toPostSummaries(HOMEOWNER_POSTS)}
          initialFilter="homeowners"
        />
      </div>
    </>
  );
}
