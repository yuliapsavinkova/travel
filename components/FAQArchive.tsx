'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useState } from 'react';
import { SITE_COPY } from '../site-config';
import { AUDIENCE_LABELS, type BlogTrack, type FAQItem, TRACK_PROMOS } from '../types';
import { trackGuideTrackSwitch } from '../utils/analytics';
import { ChevronDownIcon } from './Icons';
import ReferralPromoCard from './ReferralPromoCard';

export type FAQArchiveFilter = 'all' | BlogTrack;

interface FAQArchiveProps {
  sitterFaqs: FAQItem[];
  homeownerFaqs: FAQItem[];
  initialFilter?: FAQArchiveFilter;
}

function FaqTabSync({ onSync }: { onSync: (nextFilter: FAQArchiveFilter) => void }) {
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab');

  useEffect(() => {
    const nextFilter: FAQArchiveFilter =
      tab === 'homeowners' || tab === 'sitters' ? tab : 'all';
    onSync(nextFilter);
  }, [tab, onSync]);

  return null;
}

function FAQList({ items }: { items: FAQItem[] }) {
  return (
    <div className="faq-list">
      {items.map((item) => (
        <details key={item.id} className="faq-row">
          <summary className="faq-question">
            <span>{item.question}</span>
            <ChevronDownIcon size={16} className="faq-chevron" aria-hidden="true" />
          </summary>
          <div className="faq-answer-wrap">
            <p className="faq-answer">{item.answer}</p>
            {item.link && (
              <Link
                href={item.link.href}
                className="faq-action-link"
                aria-label={`Read guide: ${item.link.label}`}
              >
                <span>{item.link.label}</span>
                <span aria-hidden="true">&rarr;</span>
              </Link>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}

export default function FAQArchive({
  sitterFaqs,
  homeownerFaqs,
  initialFilter = 'all',
}: FAQArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<FAQArchiveFilter>(initialFilter);

  const totalCount = sitterFaqs.length + homeownerFaqs.length;

  const filterOptions: Array<{ id: FAQArchiveFilter; label: string; count: number }> = [
    { id: 'all', label: AUDIENCE_LABELS.all, count: totalCount },
    { id: 'sitters', label: AUDIENCE_LABELS.sitters, count: sitterFaqs.length },
    { id: 'homeowners', label: AUDIENCE_LABELS.homeowners, count: homeownerFaqs.length },
  ];

  const handleSelectFilter = (nextFilter: FAQArchiveFilter) => {
    if (nextFilter === activeFilter) return;
    if (nextFilter === 'sitters' || nextFilter === 'homeowners') {
      trackGuideTrackSwitch({ section: 'faq', track: nextFilter });
    }
    setActiveFilter(nextFilter);
    const nextUrl =
      nextFilter === 'homeowners'
        ? '/faq?tab=homeowners'
        : nextFilter === 'sitters'
          ? '/faq?tab=sitters'
          : '/faq';
    window.history.replaceState(null, '', nextUrl);
  };

  const promos = activeFilter === 'sitters' ? TRACK_PROMOS.sitters : TRACK_PROMOS.homeowners;

  return (
    <>
      <Suspense fallback={null}>
        <FaqTabSync onSync={setActiveFilter} />
      </Suspense>
      <header className="text-center blog-archive-header">
        <span className="sub-header">{SITE_COPY.faq.eyebrow}</span>
        <h1 className="display-title display-title-md">{SITE_COPY.faq.heading}</h1>
        <p className="hero-paragraph blog-archive-subtitle">{SITE_COPY.faq.subtitle}</p>

        <div className="blog-filter-bar" role="group" aria-label="Filter questions by audience">
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="faq-archive"
                className={`blog-filter-chip ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectFilter(option.id)}
              >
                <span>{option.label}</span>
                <span className="blog-filter-count">{option.count}</span>
              </button>
            );
          })}
        </div>
      </header>

      <div className="blog-archive-section" id="faq-archive">
        <p className="sr-only" aria-live="polite">
          Showing{' '}
          {activeFilter === 'sitters'
            ? sitterFaqs.length
            : activeFilter === 'homeowners'
              ? homeownerFaqs.length
              : totalCount}{' '}
          questions
        </p>
        <div className="faq-archive-panel">
          {activeFilter === 'all' ? (
            <div className="faq-grouped-sections">
              <section className="prose-faq" aria-label={`Common Questions ${AUDIENCE_LABELS.sitters}`}>
                <h2 className="faq-group-title">{AUDIENCE_LABELS.sitters}</h2>
                <FAQList items={sitterFaqs} />
              </section>
              <section className="prose-faq" aria-label={`Common Questions ${AUDIENCE_LABELS.homeowners}`}>
                <h2 className="faq-group-title">{AUDIENCE_LABELS.homeowners}</h2>
                <FAQList items={homeownerFaqs} />
              </section>
            </div>
          ) : (
            <section
              className="prose-faq"
              aria-label={`Common Questions ${AUDIENCE_LABELS[activeFilter]}`}
            >
              <FAQList items={activeFilter === 'homeowners' ? homeownerFaqs : sitterFaqs} />
            </section>
          )}

          {promos.length > 1 ? (
            <div className="faq-promo-pair">
              {promos.map((promo, index) => (
                <ReferralPromoCard key={`${promo.title ?? 'promo'}-${index}`} {...promo} />
              ))}
            </div>
          ) : (
            promos.map((promo, index) => (
              <ReferralPromoCard key={`${promo.title ?? 'promo'}-${index}`} {...promo} />
            ))
          )}
        </div>
      </div>
    </>
  );
}
