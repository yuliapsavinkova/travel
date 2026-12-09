import Image from 'next/image';
import Link from 'next/link';
import React, { type ReactNode } from 'react';
import type { FAQItem, NavLink } from '../types';
import { formatArticleDate, toIsoDate } from '../utils/content';
import FAQSection from './FAQSection';
import { CalendarIcon, ClockIcon } from './Icons';

interface CommonDetailProps {
  image: string;
  imageAlt?: string;
  topic?: string;
  topicHref?: string;
  title: string;
  subtitle?: string;
  date?: string;
  updatedDate?: string;
  readingTime?: string;
  isAffiliate?: boolean;
  asArticle?: boolean;
  children?: ReactNode;
  sidebar?: ReactNode;
  faqs?: FAQItem[];
}

const CommonDetail = ({
  image,
  imageAlt,
  topic,
  topicHref,
  title,
  subtitle,
  date,
  updatedDate,
  readingTime,
  isAffiliate = false,
  asArticle = false,
  children,
  sidebar,
  faqs,
}: CommonDetailProps) => {
  const hasDate = Boolean(date || updatedDate);
  const isoDate = toIsoDate(updatedDate || date);
  const formattedDate = formatArticleDate(date, updatedDate);
  const ContentWrapper = asArticle ? 'article' : 'div';
  const articleHeaderContent = (
    <>
      {topic &&
        (topicHref ? (
          <Link href={topicHref} className="detail-topic-label detail-topic-link">
            {topic}
          </Link>
        ) : (
          <div className="detail-topic-label">{topic}</div>
        ))}
      <h1 className="detail-title-text">{title}</h1>
      {subtitle && <p className="detail-subtitle-text">{subtitle}</p>}
      {(hasDate || readingTime) && (
        <div className="detail-date-wrapper">
          {hasDate && (
            <span className="detail-date-label">
              <CalendarIcon size={12} />{' '}
              {isoDate ? <time dateTime={isoDate}>{formattedDate}</time> : formattedDate}
            </span>
          )}
          {hasDate && readingTime && (
            <span className="detail-meta-sep" aria-hidden="true">
              ·
            </span>
          )}
          {readingTime && (
            <span className="detail-date-label">
              <ClockIcon size={12} /> {readingTime}
            </span>
          )}
        </div>
      )}
    </>
  );

  return (
    <div className={`detail-container ${sidebar ? 'has-sidebar' : ''}`}>
      {!sidebar && (
        <>
          <header className="detail-header-area">
            <div className="container text-center">{articleHeaderContent}</div>
          </header>
        </>
      )}

      <div className="detail-layout-container">
        <div className={`detail-layout ${sidebar ? 'with-sidebar' : ''}`}>
          <ContentWrapper className="prose-content">
            {sidebar && <header className="detail-article-header">{articleHeaderContent}</header>}

            {image && (
              <div className="detail-hero-section">
                <div className="media-viewport">
                  <Image
                    src={image}
                    alt={imageAlt || title}
                    fill
                    priority
                    fetchPriority="high"
                    sizes="(max-width: 1024px) 100vw, 640px"
                    className="detail-hero-image"
                    style={{ objectFit: 'cover' }}
                  />
                </div>
              </div>
            )}

            {isAffiliate && (
              <p className="detail-disclosure-note">
                <Link
                  href="/disclosure"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="detail-disclosure-link"
                >
                  Disclosure
                  <span className="sr-only"> (opens in a new tab)</span>
                </Link>
                : May contain invite links
              </p>
            )}

            <div className="detail-article-body">{children}</div>

            {faqs && faqs.length > 0 && <FAQSection items={faqs} linkHeading={true} />}
          </ContentWrapper>

          {sidebar && (
            <aside className="detail-sidebar" aria-label="Author and related guides sidebar">
              {sidebar}
            </aside>
          )}
        </div>
      </div>
    </div>
  );
};

export default CommonDetail;
