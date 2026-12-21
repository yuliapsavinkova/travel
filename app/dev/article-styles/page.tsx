import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ArticleImage from '../../../components/ArticleImage';
import ArticleSidebar from '../../../components/ArticleSidebar';
import CommonDetail from '../../../components/CommonDetail';
import ContentRenderer from '../../../components/ContentRenderer';
import { CalendarIcon, ClockIcon } from '../../../components/Icons';
import ReferralPromoCard from '../../../components/ReferralPromoCard';
import { SITTER_FAQS } from '../../../data/faqs';
import { SITTER_POSTS } from '../../../data/house-sitting/house-sitting';
import { TRACK_PROMOS } from '../../../types';

export const metadata: Metadata = {
  title: 'Article Styles Master (Dev Only) | Sitter Journey',
  description: 'Development-only reference showcasing all standardized article layouts and CSS blocks.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function DevArticleStylesPage() {
  if (process.env.NODE_ENV !== 'development') {
    notFound();
  }

  const relatedArticles = SITTER_POSTS.slice(0, 3).map((post) => ({
    slug: post.slug,
    href: `/${post.slug}`,
    title: post.title,
    imageUrl: post.imageUrl,
  }));

  const showcaseBody = (
    <>
      <p className="prose-lead">
        This dev-only master article previews every standardized prose element, box variant,
        two-column layout, comparison table, quote, media block, and takeaway style at real article
        width.
      </p>

      <p>
        Standard body paragraphs use 18px DM Sans with comfortable 1.8 line-height and{' '}
        <Link href="/blog?track=sitters">inline editorial links</Link> underlined in the brand ocean
        accent. Use this page as a visual check whenever creating or updating articles.
      </p>

      <h2 id="headings-and-lists">1. Headings, Lists, and Anchors</h2>
      <p>
        Section headings (<code>h2</code>) use Cormorant Garamond italic with scroll margin offset
        for the sticky header. Subheadings (<code>h3</code>) use brand blue italic serif.
      </p>

      <h3>Standard Unordered &amp; Ordered Lists</h3>
      <ul>
        <li>
          <strong>Lead-in bold item:</strong> Concise point with clear hierarchy.
        </li>
        <li>Second bullet point showing vertical spacing between items.</li>
        <li>Third bullet point wrapping across two lines to verify line height and indentation.</li>
      </ul>

      <ol>
        <li>
          <strong>Step One:</strong> Numbered sequence item for walkthroughs.
        </li>
        <li>
          <strong>Step Two:</strong> Follow-up action with nested options:
          <ul>
            <li>Nested option A</li>
            <li>Nested option B</li>
          </ul>
        </li>
      </ol>

      <h2 id="accent-boxes">2. Accent Boxes (Single Column)</h2>
      <p>
        Every single-column box shares <code>.prose-accent-box</code>. Only use{' '}
        <code>variant-pros</code> (green) and <code>variant-cons</code> (red) when contrasting
        positive vs. negative traits—keep informational lists, tier specs, and settings neutral.
      </p>

      <div className="prose-accent-box">
        <span className="accent-box-label">Neutral Info / Checklist (.prose-accent-box)</span>
        <ul>
          <li>
            <strong>Used for:</strong> &ldquo;What You Get:&rdquo;, &ldquo;My Settings:&rdquo;,
            &ldquo;Key Features:&rdquo;, &ldquo;Page-One Safety Info&rdquo;, and neutral checklists.
          </li>
          <li>Consistent white surface, subtle hairline border, and balanced padding.</li>
          <li>
            Trailing lists automatically trim bottom margin so top and bottom padding match.
          </li>
        </ul>
      </div>

      <div className="prose-accent-box variant-highlight">
        <span className="accent-box-label">Highlight Note (.variant-highlight)</span>
        <p className="serif-italic">
          Centered editorial callout for important reminders, rule-of-thumb notes, or key insights
          mid-article.
        </p>
      </div>

      <div className="prose-accent-box variant-template">
        <span className="accent-box-label">Template / Prompt Box (.variant-template)</span>
        <p className="prose-template-text">
          Hi [OWNER_NAME],{'\n\n'}
          <span className="prose-template-key">SECTION KEY:</span> Use{' '}
          <code>.prose-template-text</code> inside <code>.variant-template</code> for outreach
          messages, review requests, and AI prompts.{'\n\n'}
          Best,{'\n'}
          [YOUR_NAME]
        </p>
      </div>

      <div className="prose-accent-box variant-pros">
        <span className="accent-box-label">Single Pros / Positive Box (.variant-pros)</span>
        <ul>
          <li>
            <strong>Warm, reassuring tone:</strong> Use only for explicit positive examples or
            strengths.
          </li>
          <li>
            Box uses a subtle semantic green tint while keeping the standard heading color.
            <span className="prose-example-note">(Optional .prose-example-note annotation)</span>
          </li>
        </ul>
      </div>

      <div className="prose-accent-box variant-cons">
        <span className="accent-box-label">Single Cons / Avoid Box (.variant-cons)</span>
        <ul>
          <li>
            <strong>Clear warning cue:</strong> Use only for explicit pitfalls, avoid lists, or
            weaknesses.
          </li>
          <li>Box uses a subtle semantic red tint while keeping the standard heading color.</li>
        </ul>
      </div>

      <h2 id="two-column-layouts">3. Side-by-Side 2-Column Layouts</h2>
      <p>
        Two patterns handle side-by-side comparisons and automatically stack into a single column
        under 680px.
      </p>

      <h3>A. Two-Column Pros / Cons or Good / Bad (.prose-breakout)</h3>
      <div className="prose-breakout">
        <div className="prose-accent-box variant-pros">
          <span className="accent-box-label">The Pros / Green Flags</span>
          <ul>
            <li>
              <strong>Equal height:</strong> Both cards stretch cleanly to match row height.
            </li>
            <li>
              <strong>Semantic pairing:</strong> Green tint paired with red tint opposite.
            </li>
            <li>No manual top/bottom margins colliding between columns.</li>
          </ul>
        </div>

        <div className="prose-accent-box variant-cons">
          <span className="accent-box-label">The Cons / Red Flags</span>
          <ul>
            <li>
              <strong>Balanced contrast:</strong> Clearly separates drawbacks or pitfalls.
            </li>
            <li>
              <strong>Mobile collapse:</strong> Stacks cleanly at <code>max-width: 680px</code>.
            </li>
          </ul>
        </div>
      </div>

      <h3>B. Two-Column Neutral Boxes (.prose-breakout)</h3>
      <div className="prose-breakout">
        <div className="prose-accent-box">
          <span className="accent-box-label">Option A Settings</span>
          <ul>
            <li>
              <strong>Location:</strong> Major cities
            </li>
            <li>
              <strong>Duration:</strong> 1+ month
            </li>
          </ul>
        </div>

        <div className="prose-accent-box">
          <span className="accent-box-label">Option B Settings</span>
          <ul>
            <li>
              <strong>Location:</strong> Local radius
            </li>
            <li>
              <strong>Duration:</strong> 1–5 days
            </li>
          </ul>
        </div>
      </div>

      <h3>C. Tagged Decision Columns (.comparison-columns)</h3>
      <div className="comparison-columns">
        <div className="comparison-column variant-exchange">
          <span className="comparison-tag">Option One</span>
          <h3 className="comparison-column-header">Choose This If:</h3>
          <ul>
            <li>
              <strong>Affordability:</strong> Lowest cost for longer trips and flexible schedules.
            </li>
            <li>
              <strong>Variety:</strong> You enjoy discovering new homes and pets each stay.
            </li>
          </ul>
        </div>

        <div className="comparison-column variant-professional">
          <span className="comparison-tag tag-gold">Option Two</span>
          <h3 className="comparison-column-header">Choose This If:</h3>
          <ul>
            <li>
              <strong>Consistency:</strong> Repeat bookings with someone you already trust.
            </li>
            <li>
              <strong>Firm dates:</strong> Locked-in scheduling around your calendar.
            </li>
          </ul>
        </div>
      </div>

      <h2 id="comparison-tables">4. Comparison Tables (Two-Side &amp; Multi-Column)</h2>
      <p>
        Wrap tables in <code>.prose-table-wrap</code> with <code>.comparison-table</code>. Columns
        size evenly and numbers align with tabular figures.
      </p>

      <h3>A. Two-Side Comparison Table</h3>
      <div className="prose-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Exchange Sitter</th>
              <th>Professional Sitter</th>
            </tr>
          </thead>
          <tbody>
            <tr className="table-topic-row">
              <th colSpan={2}>Cost Structure</th>
            </tr>
            <tr>
              <td>Annual membership plus per-sit booking fee.</td>
              <td>Daily or per-stay rate with no platform membership.</td>
            </tr>
            <tr className="table-topic-row">
              <th colSpan={2}>Scheduling</th>
            </tr>
            <tr>
              <td>Planned around the traveler&rsquo;s route and availability.</td>
              <td>Planned directly around the homeowner&rsquo;s dates.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>B. Three-Column Tier Table</h3>
      <div className="prose-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Basic</th>
              <th>Standard</th>
              <th>Premium</th>
            </tr>
          </thead>
          <tbody>
            <tr className="table-topic-row">
              <th colSpan={3}>Included Protection &amp; Fees</th>
            </tr>
            <tr>
              <td>Per-sit booking fee applies</td>
              <td>Per-sit booking fee applies</td>
              <td>No per-sit booking fees</td>
            </tr>
            <tr>
              <td>Basic support</td>
              <td>Liability + 24/7 vet line</td>
              <td>Liability + vet line + cancellation cover</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h3>C. Four-Column Overview Table</h3>
      <div className="prose-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Platform</th>
              <th>Best Region</th>
              <th>Annual Fee</th>
              <th>Volume</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>
                <strong>Platform A</strong>
              </td>
              <td>Global</td>
              <td>$129–$259</td>
              <td>Highest</td>
            </tr>
            <tr>
              <td>
                <strong>Platform B</strong>
              </td>
              <td>Europe</td>
              <td>~$99</td>
              <td>Moderate</td>
            </tr>
            <tr>
              <td>
                <strong>Platform C</strong>
              </td>
              <td>Regional</td>
              <td>~$49</td>
              <td>Low</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="quotes-and-media">5. Pull Quotes &amp; Article Images</h2>

      <blockquote className="prose-quote">
        &ldquo;A clean pull quote uses top and bottom hairline borders in Cormorant Garamond italic
        to give dense sections breathing room.&rdquo;
      </blockquote>

      <ArticleImage
        src="/fast-running-dog.jpg"
        alt="Sample article image showing 3:2 framing"
        caption="ArticleImage with aspectRatio='3/2' (matches hero cards and 3:2 photos)."
        aspectRatio="3/2"
      />

      <ArticleImage
        src="/travel-atlas-compass-camera-table.jpg"
        alt="Sample article image showing 16:9 widescreen framing"
        caption="ArticleImage with aspectRatio='16/9' (widescreen scenic or horizontal shots)."
        aspectRatio="16/9"
      />

      <ArticleImage
        src="/two-cats-on-living-room-sofa.jpg"
        alt="Sample article image showing 4:3 framing"
        caption="ArticleImage with aspectRatio='4/3' (default ratio when omitted)."
        aspectRatio="4/3"
      />

      <ArticleImage
        src="/ripe-oranges-citrus-tree-blue-sky.jpg"
        alt="Sample article image showing 1:1 square framing"
        caption="ArticleImage with aspectRatio='1/1' (also supports 21/9 panoramic)."
        aspectRatio="1/1"
      />

      <h2 id="buttons-and-helpers">6. Buttons, Eyebrows &amp; Promo Cards</h2>
      <p>
        Use <code>.btn-gold</code> for primary actions, <code>.secondary-btn</code> for outline
        actions, and add <code>.btn-wide</code> for full-width centered buttons (max 17.5rem).
      </p>

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 'var(--s-4)',
          marginBottom: 'var(--s-6)',
        }}
      >
        <Link href="/blog" className="btn-gold">
          Primary (.btn-gold)
        </Link>
        <Link href="/resources" className="secondary-btn">
          Secondary (.secondary-btn)
        </Link>
      </div>

      <div className="prose-accent-box">
        <span className="sub-header">Eyebrow Helper (.sub-header)</span>
        <p>
          Inline <span className="serif-italic">italic serif accent (.serif-italic)</span> and
          uppercase metadata items:
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--s-4)',
          }}
        >
          <span className="metadata-item">
            <CalendarIcon size={12} /> December 20, 2026
          </span>
          <span className="metadata-item">
            <ClockIcon size={12} /> 5 min read
          </span>
        </div>
      </div>

      <h3>Side-by-Side Promo Pair (.faq-promo-pair + ReferralPromoCard)</h3>
      <div className="faq-promo-pair">
        <ReferralPromoCard {...TRACK_PROMOS.homeowners[0]} />
        <ReferralPromoCard {...TRACK_PROMOS.homeowners[1]} />
      </div>

      <h2 id="quick-reference">7. Quick CSS Class Reference</h2>
      <div className="prose-table-wrap">
        <table className="comparison-table">
          <thead>
            <tr>
              <th>Element</th>
              <th>Class / Pattern</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Lead paragraph</td>
              <td>
                <code>&lt;p className=&quot;prose-lead&quot;&gt;</code>
              </td>
            </tr>
            <tr>
              <td>Neutral info / checklist box</td>
              <td>
                <code>.prose-accent-box</code>
              </td>
            </tr>
            <tr>
              <td>Centered editorial note</td>
              <td>
                <code>.prose-accent-box.variant-highlight</code>
              </td>
            </tr>
            <tr>
              <td>Message / AI prompt template</td>
              <td>
                <code>.prose-accent-box.variant-template</code> + <code>.prose-template-text</code>{' '}
                + <code>.prose-template-key</code>
              </td>
            </tr>
            <tr>
              <td>Single Pros / Cons box</td>
              <td>
                <code>.prose-accent-box.variant-pros</code> / <code>.variant-cons</code> +{' '}
                <code>.prose-example-note</code>
              </td>
            </tr>
            <tr>
              <td>Side-by-side Pros &amp; Cons</td>
              <td>
                <code>.prose-breakout</code> wrapping <code>.variant-pros</code> +{' '}
                <code>.variant-cons</code>
              </td>
            </tr>
            <tr>
              <td>Tagged 2-column decision cards</td>
              <td>
                <code>.comparison-columns</code> + <code>.comparison-column</code> +{' '}
                <code>.comparison-tag</code> (<code>.tag-gold</code>)
              </td>
            </tr>
            <tr>
              <td>Two-side or multi-column table</td>
              <td>
                <code>.prose-table-wrap</code> + <code>.comparison-table</code> +{' '}
                <code>.table-topic-row</code>
              </td>
            </tr>
            <tr>
              <td>Pull quote</td>
              <td>
                <code>&lt;blockquote className=&quot;prose-quote&quot;&gt;</code>
              </td>
            </tr>
            <tr>
              <td>Article image + caption</td>
              <td>
                <code>&lt;ArticleImage aspectRatio=&quot;3/2 | 4/3 | 16/9 | 21/9 | 1/1&quot; /&gt;</code>
              </td>
            </tr>
            <tr>
              <td>Primary / Secondary buttons</td>
              <td>
                <code>.btn-gold</code> / <code>.secondary-btn</code> (+ <code>.btn-wide</code>)
              </td>
            </tr>
            <tr>
              <td>Eyebrow / Serif italic / Meta</td>
              <td>
                <code>.sub-header</code>, <code>.serif-italic</code>, <code>.metadata-item</code>
              </td>
            </tr>
            <tr>
              <td>Two-up promo cards</td>
              <td>
                <code>.faq-promo-pair</code> + <code>&lt;ReferralPromoCard /&gt;</code>
              </td>
            </tr>
            <tr>
              <td>Closing takeaway</td>
              <td>
                <code>.prose-end</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="prose-end">
        <strong>My Takeaway (.prose-end)</strong>
        Standardized boxes keep informational lists calm and neutral while reserving green, red, and
        two-column grids strictly for true comparisons.
      </div>
    </>
  );

  return (
    <CommonDetail
      image="/yulia-with-dog.jpg"
      topic="Dev Styleguide"
      topicHref="/blog?track=sitters"
      title="Article Layout & CSS Master"
      subtitle="Development-only showcase of all standardized article blocks, tables, and callout variants."
      date="December 1, 2026"
      readingTime="Reference"
      isAffiliate={false}
      faqs={SITTER_FAQS.slice(0, 3)}
      sidebar={<ArticleSidebar promos={TRACK_PROMOS.sitters} relatedArticles={relatedArticles} />}
    >
      <div className="flex-col flex-gap-lg">
        <ContentRenderer content={showcaseBody} />
      </div>
    </CommonDetail>
  );
}
