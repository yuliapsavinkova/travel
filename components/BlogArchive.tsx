'use client';

import { useSearchParams } from 'next/navigation';
import { Suspense, useEffect, useMemo, useState } from 'react';
import { SITE_COPY } from '../site-config';
import { AUDIENCE_LABELS, type BlogPostSummary, type BlogTrack } from '../types';
import { trackGuideTrackSwitch } from '../utils/analytics';
import { formatCardDate, getPostTrack } from '../utils/content';
import CommonCard from './CommonCard';
import { CalendarIcon } from './Icons';

export type BlogArchiveFilter = 'all' | BlogTrack;

interface BlogArchiveProps {
  sitterPosts: BlogPostSummary[];
  homeownerPosts: BlogPostSummary[];
  initialFilter?: BlogArchiveFilter;
}

function BlogTrackSync({ onSync }: { onSync: (nextFilter: BlogArchiveFilter) => void }) {
  const searchParams = useSearchParams();
  const track = searchParams.get('track');

  useEffect(() => {
    const nextFilter: BlogArchiveFilter =
      track === 'sitters' || track === 'homeowners' ? track : 'all';
    onSync(nextFilter);
  }, [track, onSync]);

  return null;
}

function interleavePosts(
  sitterPosts: BlogPostSummary[],
  homeownerPosts: BlogPostSummary[]
): BlogPostSummary[] {
  const combined: BlogPostSummary[] = [];
  let sIdx = 0;
  let hIdx = 0;

  while (sIdx < sitterPosts.length || hIdx < homeownerPosts.length) {
    for (let i = 0; i < 3 && sIdx < sitterPosts.length; i += 1) {
      combined.push(sitterPosts[sIdx]);
      sIdx += 1;
    }
    if (hIdx < homeownerPosts.length) {
      combined.push(homeownerPosts[hIdx]);
      hIdx += 1;
    }
  }

  return combined;
}

export default function BlogArchive({
  sitterPosts,
  homeownerPosts,
  initialFilter = 'all',
}: BlogArchiveProps) {
  const [activeFilter, setActiveFilter] = useState<BlogArchiveFilter>(initialFilter);

  const allPosts = useMemo(
    () => interleavePosts(sitterPosts, homeownerPosts),
    [sitterPosts, homeownerPosts]
  );

  const visiblePosts =
    activeFilter === 'sitters'
      ? sitterPosts
      : activeFilter === 'homeowners'
        ? homeownerPosts
        : allPosts;

  const filterOptions: Array<{ id: BlogArchiveFilter; label: string; count: number }> = [
    { id: 'all', label: AUDIENCE_LABELS.all, count: allPosts.length },
    { id: 'sitters', label: AUDIENCE_LABELS.sitters, count: sitterPosts.length },
    { id: 'homeowners', label: AUDIENCE_LABELS.homeowners, count: homeownerPosts.length },
  ];

  const handleSelectFilter = (nextFilter: BlogArchiveFilter) => {
    if (nextFilter === activeFilter) return;
    if (nextFilter === 'sitters' || nextFilter === 'homeowners') {
      trackGuideTrackSwitch({ section: 'guides', track: nextFilter });
    }
    setActiveFilter(nextFilter);
    if (window.location.pathname === '/blog') {
      const nextUrl =
        nextFilter === 'all' ? '/blog' : `/blog?track=${encodeURIComponent(nextFilter)}`;
      window.history.replaceState(null, '', nextUrl);
    }
  };

  return (
    <>
      <Suspense fallback={null}>
        <BlogTrackSync onSync={setActiveFilter} />
      </Suspense>
      <header className="text-center blog-archive-header">
        <span className="sub-header">{SITE_COPY.blog.eyebrow}</span>
        <h1 className="display-title display-title-md">{SITE_COPY.blog.heading}</h1>
        <p className="hero-paragraph blog-archive-subtitle">{SITE_COPY.blog.subtitle}</p>

        <div className="blog-filter-bar" role="group" aria-label="Filter posts by audience">
          {filterOptions.map((option) => {
            const isActive = activeFilter === option.id;
            return (
              <button
                key={option.id}
                type="button"
                aria-pressed={isActive}
                aria-controls="archive"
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

      <div className="blog-archive-section" id="archive">
        <p className="sr-only" aria-live="polite">
          Showing {visiblePosts.length} {visiblePosts.length === 1 ? 'guide' : 'guides'}
        </p>
        <div className="grid-standard">
          {visiblePosts.map((post) => {
            const track = getPostTrack(post);
            return (
              <CommonCard
                key={post.id}
                image={post.imageUrl}
                imageAlt={post.imageAlt}
                badge={AUDIENCE_LABELS[track]}
                headingLevel="h2"
                metadata={[
                  {
                    icon: <CalendarIcon size={12} />,
                    text: formatCardDate(post.date, post.updatedDate),
                  },
                ]}
                title={post.title}
                description={post.excerpt}
                slug={`/${post.slug}`}
                actionLabel={track === 'homeowners' ? 'Read Article' : 'Read Guide'}
              />
            );
          })}
        </div>
      </div>
    </>
  );
}
