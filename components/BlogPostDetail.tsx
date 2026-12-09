import type { Metadata } from 'next';
import { getFaqsByIds } from '../data/faqs';
import { SITE_COPY } from '../site-config';
import { type BlogPost, INVITE_BADGE, REFERRALS, TRACK_PROMOS } from '../types';
import {
  PUBLISHER_LOGO_URL,
  countWords,
  estimateReadingTime,
  getPostTrack,
  getTrackLabel,
  getTrackPath,
  toAbsoluteUrl,
  toIsoDate,
  toMetadataTitle,
} from '../utils/content';
import { getRelatedArticlesFor } from '../utils/related';
import ArticleSidebar from './ArticleSidebar';
import CommonDetail from './CommonDetail';
import ContentRenderer from './ContentRenderer';
import MobileReferralBar from './MobileReferralBar';

export function getBlogPostMetadata(post: BlogPost): Metadata {
  const canonicalUrl = `https://sitterjourney.com/${post.slug}`;
  const publishedTime = toIsoDate(post.date);
  const modifiedTime = toIsoDate(post.updatedDate) || publishedTime;
  const absoluteImageUrl = toAbsoluteUrl(post.imageUrl);

  return {
    title: toMetadataTitle(post.seoTitle || post.title),
    description: post.seoDescription || post.excerpt,
    keywords: post.seoKeywords || [],
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url: canonicalUrl,
      type: 'article',
      publishedTime,
      modifiedTime,
      authors: ['Yulia'],
      images: [
        {
          url: absoluteImageUrl,
          alt: post.imageAlt || post.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      images: [absoluteImageUrl],
    },
  };
}

export default function BlogPostDetail({ post }: { post: BlogPost }) {
  const track = getPostTrack(post);
  const trackPath = getTrackPath(track);
  const trackLabel = getTrackLabel(track);
  const relatedArticles = getRelatedArticlesFor(post.slug, post.relatedSlugs);

  const faqs = post.faqIds ? getFaqsByIds(post.faqIds) : [];
  const postUrl = `https://sitterjourney.com/${post.slug}`;
  const trackUrl = `https://sitterjourney.com${trackPath}`;
  const publishedIso = toIsoDate(post.date) || post.date;
  const modifiedIso = toIsoDate(post.updatedDate) || post.updatedDate || publishedIso;
  const wordCount = countWords(post.body);

  const graphEntities: Record<string, unknown>[] = [
    {
      '@type': 'BlogPosting',
      '@id': `${postUrl}#article`,
      url: postUrl,
      inLanguage: 'en-US',
      isPartOf: {
        '@type': ['CollectionPage', 'Blog'],
        '@id': 'https://sitterjourney.com/blog#blog',
        url: 'https://sitterjourney.com/blog',
        name: SITE_COPY.blog.schemaName,
      },
      headline: post.title,
      description: post.seoDescription || post.excerpt,
      image: toAbsoluteUrl(post.imageUrl),
      datePublished: publishedIso,
      dateModified: modifiedIso,
      ...(wordCount > 0 ? { wordCount } : {}),
      mainEntityOfPage: postUrl,
      articleSection: trackLabel,
      keywords: post.seoKeywords?.join(', '),
      author: {
        '@type': 'Person',
        '@id': 'https://sitterjourney.com/#author',
        name: 'Yulia',
        url: 'https://sitterjourney.com/about',
      },
      publisher: {
        '@type': 'Organization',
        '@id': 'https://sitterjourney.com/#organization',
        name: 'Sitter Journey',
        url: 'https://sitterjourney.com',
        logo: PUBLISHER_LOGO_URL,
      },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${postUrl}#breadcrumb`,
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
          name: trackLabel,
          item: trackUrl,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: postUrl,
        },
      ],
    },
  ];

  if (faqs.length > 0) {
    graphEntities.push({
      '@type': 'FAQPage',
      '@id': `${postUrl}#faq`,
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    });
  }

  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': graphEntities,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <CommonDetail
        image={post.imageUrl}
        imageAlt={post.imageAlt}
        title={post.title}
        topic={trackLabel}
        topicHref={trackPath}
        date={post.date}
        updatedDate={post.updatedDate}
        readingTime={estimateReadingTime(post.body)}
        isAffiliate={post.isAffiliate ?? true}
        asArticle
        faqs={faqs}
        sidebar={
          <ArticleSidebar promos={TRACK_PROMOS[track]} relatedArticles={relatedArticles} />
        }
      >
        <div className="flex-col flex-gap-lg">
          <ContentRenderer content={post.body} />
        </div>
      </CommonDetail>
      {post.showStickyCta !== false && (
        <MobileReferralBar
          badge={INVITE_BADGE}
          title="TrustedHousesitters"
          promoLink={post.ctaLink || REFERRALS.THS.link}
          ctaLabel={REFERRALS.THS.discount}
          articleTitle={post.title}
          articleSlug={post.slug}
        />
      )}
    </>
  );
}
