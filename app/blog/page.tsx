import type { Metadata } from 'next';
import BlogArchive from '../../components/BlogArchive';
import { BLOG_POSTS, HOMEOWNER_POSTS, SITTER_POSTS } from '../../data/house-sitting/house-sitting';
import { SITE_COPY } from '../../site-config';
import {
  DEFAULT_OG_IMAGE,
  toAbsoluteUrl,
  toIsoDate,
  toMetadataTitle,
  toPostSummaries,
} from '../../utils/content';

export const metadata: Metadata = {
  title: toMetadataTitle(SITE_COPY.blog.seoTitle),
  description: SITE_COPY.blog.description,
  keywords: [
    'house sitting blog',
    'house sitting blogs',
    'house sitting guides',
    'pet sitting blog',
    'TrustedHousesitters tips',
    'house sitter checklist',
  ],
  alternates: {
    canonical: 'https://sitterjourney.com/blog',
  },
  openGraph: {
    title: SITE_COPY.blog.ogTitle,
    description: SITE_COPY.blog.description,
    url: 'https://sitterjourney.com/blog',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1600,
        height: 840,
        alt: 'Sitter Journey - House Sitting Blog',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_COPY.blog.ogTitle,
    description: SITE_COPY.blog.description,
    images: [DEFAULT_OG_IMAGE],
  },
};

export default function BlogPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['CollectionPage', 'Blog'],
        '@id': 'https://sitterjourney.com/blog#blog',
        url: 'https://sitterjourney.com/blog',
        inLanguage: 'en-US',
        name: SITE_COPY.blog.schemaName,
        description: SITE_COPY.blog.description,
        author: {
          '@id': 'https://sitterjourney.com/#author',
        },
        publisher: {
          '@id': 'https://sitterjourney.com/#organization',
        },
        blogPost: BLOG_POSTS.map((post) => ({
          '@type': 'BlogPosting',
          '@id': `https://sitterjourney.com/${post.slug}#article`,
          headline: post.title,
          url: `https://sitterjourney.com/${post.slug}`,
          image: toAbsoluteUrl(post.imageUrl),
          datePublished: toIsoDate(post.date) || post.date,
          dateModified: toIsoDate(post.updatedDate) || toIsoDate(post.date) || post.date,
        })),
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: BLOG_POSTS.length,
          itemListElement: BLOG_POSTS.map((post, idx) => ({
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
        '@id': 'https://sitterjourney.com/blog#breadcrumb',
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
            name: 'Blog',
            item: 'https://sitterjourney.com/blog',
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
          initialFilter="all"
        />
      </div>
    </>
  );
}
