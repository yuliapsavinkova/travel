import Link from 'next/link';
import React from 'react';
import { BlogPost, REFERRALS, THS_PRICING } from '../../../types';
import { formatOrdinal } from '../../../utils/content';

export const post: BlogPost = {
  id: '4',
  slug: 'trusted-housesitters-membership-cost-levels',
  track: 'sitters',
  topic: 'TrustedHousesitters',
  title: 'TrustedHousesitters: Which Membership Level Should You Choose?',
  navTitle: 'Membership Guide',
  excerpt:
    'Breaking down Basic, Standard, and Premium sitter memberships to find the right fit for your travel style.',
  date: THS_PRICING.verifiedDate,
  category: 'Sitter Guide',
  location: 'Financial',
  sortOrder: 3,
  audience: ['Sitters'],
  imageUrl: '/fluffy-white-dog-running-on-grass.jpg',
  imageAlt: 'Happy fluffy white poodle-mix dog running across green grass',
  ctaLabel: REFERRALS.THS.label,
  ctaLink: REFERRALS.THS.link,
  faqIds: ['membership-which-tier', 'membership-basic-fees', 'ths-membership-discounts'],
  relatedSlugs: [
    'trusted-housesitters-review',
    'is-trusted-housesitters-worth-it-for-sitters',
    'how-much-does-house-sitting-save',
  ],
  seoTitle: 'TrustedHousesitters Membership Tiers Guide',
  seoDescription:
    'Compare Basic, Standard, and Premium sitter tiers. Understand what each level offers and which one fits your travel frequency and risk tolerance.',
  seoKeywords: [
    'trustedhousesitters membership fee insurance',
    'trustedhousesitters higher-tier membership perks',
    `trustedhousesitters membership price ${THS_PRICING.year}`,
    'trustedhousesitters basic vs standard vs premium plans',
    'is TrustedHousesitters premium worth it',
    'which TrustedHousesitters plan to choose',
    'is trustedhousesitter free',
    'how much does it cost to join trusted house sitters',
  ],
  body: (
    <>
      <p className="prose-lead">
        TrustedHousesitters offers three membership levels for <strong>sitters</strong>. (Check the{' '}
        <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
          TrustedHousesitters
        </a>{' '}
        website for current pricing.)
      </p>
      <p>
        Before looking at the tiers, here is how I think about it: if you're still deciding whether
        house sitting fits you at all,{' '}
        <Link href="/is-trusted-housesitters-worth-it-for-sitters">
          read my breakdown on whether TrustedHousesitters is worth it
        </Link>
        . Once you know you're joining, choosing a membership comes down to risk tolerance and how
        often you plan to sit.
      </p>
      <h2>Understanding the Three Sitter Tiers</h2>
      <p>All three levels let you apply for unlimited sits worldwide. The differences are in:</p>
      <ul>
        <li>Per-sit booking fees</li>
        <li>Insurance and liability protection</li>
        <li>Support priority</li>
        <li>Additional perks (vet line, airport lounges, etc.)</li>
      </ul>
      <p>
        <strong>Critical to understand:</strong> Both the Basic and Standard tiers charge a booking
        fee for every confirmed sit. Only the Premium tier has no booking fees.
      </p>
      <h2>Basic: The Bare Minimum</h2>
      <div className="prose-accent-box">
        <span className="accent-box-label">What You Get:</span>
        <ul>
          <li>Unlimited access to apply for sits</li>
          <li>Per-sit booking fee charged for each confirmed sit</li>
          <li>No insurance or liability protection</li>
          <li>Basic support</li>
        </ul>
      </div>
      <p>
        <strong>Best for:</strong> Someone new to house sitting who plans to do just 1–2 sits per
        year and is comfortable with minimal protection.
      </p>
      <h2>Standard: The Middle Ground</h2>
      <div className="prose-accent-box">
        <span className="accent-box-label">What You Get:</span>
        <ul>
          <li>Unlimited access to apply for sits</li>
          <li>Per-sit booking fee charged for each confirmed sit</li>
          <li>Accident and third-party liability protection</li>
          <li>24/7 vet line access</li>
          <li>Dedicated support</li>
        </ul>
      </div>
      <p>
        <strong>Best for:</strong> Regular sitters who do several sits per year and want liability
        protection but have backup housing if a sit cancels.
      </p>
      <p>
        <strong>Why it matters:</strong> The liability protection covers you if someone gets injured
        on the property while you're sitting, or if you're found negligent in an incident. The vet
        line is also incredibly helpful when you're in an unfamiliar area and need urgent pet
        advice.
      </p>
      <p>
        <strong>The math:</strong> Standard costs more upfront than Basic, but the added protection
        is significant. However, you still pay per-sit fees, which add up if you're doing many sits.
      </p>
      <h2>Premium: Frequent Sitters</h2>
      <div className="prose-accent-box">
        <span className="accent-box-label">What You Get:</span>
        <ul>
          <li>Unlimited access to apply for sits</li>
          <li>
            <span className="underline">No</span> per-sit booking fees
          </li>
          <li>Accident and third-party liability protection</li>
          <li>Sit cancellation insurance</li>
          <li>24/7 vet line access</li>
          <li>Priority support</li>
          <li>2 global airport lounge passes</li>
          <li>Premium badge on profile</li>
        </ul>
      </div>
      <p>
        <strong>Best for:</strong> Full-time sitters who rely on house sitting as their primary
        accommodation, frequent sitters, and anyone who wants maximum protection.
      </p>
      <p>
        <strong>The two key features:</strong>
      </p>
      <ul>
        <li>
          <strong>No booking fees:</strong> If you're doing {THS_PRICING.breakEvenRegular}+ sits per
          year at regular pricing (or {THS_PRICING.breakEvenDiscounted}+ with a{' '}
          <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
            {REFERRALS.THS.ratePercent} invite discount
          </a>
          ), this alone can make Premium worth it financially.
        </li>
        <li>
          <strong>Sit cancellation insurance:</strong> If an owner cancels at the last minute,
          Premium covers emergency hotel costs.
        </li>
      </ul>
      <h2 id="how-to-decide">How to Decide</h2>
      <p>Ask yourself these questions:</p>
      <ol>
        <li>
          <strong>How many sits will you do per year?</strong>
          <ul>
            <li>
              1-2 sits → Choose Basic unless you want the extra protection that comes with Standard.
            </li>
            <li>3–{THS_PRICING.breakEvenRegular - 1} sits → Standard is usually the best value.</li>
            <li>
              {THS_PRICING.breakEvenRegular}+ sits → Premium generally becomes the better financial
              choice because there are no booking fees.
            </li>
          </ul>
        </li>

        <li>
          <strong>Do you have backup housing if a sit gets canceled?</strong>
          <ul>
            <li>Yes → Basic or Standard is likely enough.</li>
            <li>No → Premium's sit cancellation insurance is incredibly valuable.</li>
          </ul>
        </li>

        <li>
          <strong>What's your comfort level with risk?</strong>
          <ul>
            <li>Comfortable without liability coverage → Basic.</li>
            <li>Want liability protection → Standard or Premium.</li>
            <li>Want the most protection and no booking fees → Premium.</li>
          </ul>
        </li>
      </ol>

      <p>
        If you plan to use TrustedHousesitters regularly throughout the year, Premium generally
        offers the best long-term value.
      </p>

      <h2 id="the-break-even-math">The Break-Even Math</h2>

      <p>
        <strong>
          At current pricing as of {THS_PRICING.verifiedDate} (check the{' '}
          <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
            TrustedHousesitters
          </a>{' '}
          website for updates):
        </strong>
      </p>

      <ul>
        <li>
          Basic: ${THS_PRICING.basic.price} annual membership + ${THS_PRICING.basic.bookingFee}{' '}
          booking fee for each confirmed sit.
        </li>
        <li>
          Standard: ${THS_PRICING.standard.price} annual membership + $
          {THS_PRICING.standard.bookingFee} booking fee for each confirmed sit.
        </li>
        <li>Premium: ${THS_PRICING.premium.price} annual membership only (no booking fees).</li>
      </ul>

      <p>
        Premium becomes the less expensive option starting with your{' '}
        {formatOrdinal(THS_PRICING.breakEvenRegular)} confirmed sit. New members using my{' '}
        <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
          invite link
        </a>{' '}
        receive <strong>{REFERRALS.THS.ratePercent} off</strong> their first year's membership. That
        brings the prices to approximately <strong>${THS_PRICING.basic.discounted}</strong> for
        Basic, <strong>${THS_PRICING.standard.discounted}</strong> for Standard, and{' '}
        <strong>${THS_PRICING.premium.discounted}</strong> for Premium. With discounted pricing,
        Premium becomes the less expensive option starting with your{' '}
        {formatOrdinal(THS_PRICING.breakEvenDiscounted)} confirmed sit.
      </p>

      <h2>My Recommendation</h2>

      <p>
        I average around 20 house sits per year, so <strong>Premium</strong> is an easy choice for
        me. At that volume, the lower cost per sit, included cancellation protection, and lack of
        booking fees more than justify the higher membership price.
      </p>

      <p>
        If you only do a handful of sits each year, <strong>Standard</strong> is likely the better
        value. It includes the liability protection most regular sitters need without paying for
        features you may never use. <strong>Basic</strong> only really makes sense if you're trying
        house sitting for the first time and expect to complete just one or two sits.
      </p>

      <p>
        For a deeper look at whether the membership investment makes sense at all, read my{' '}
        <Link href="/how-much-does-house-sitting-save">breakdown of the actual travel math</Link>,
        or see my full <Link href="/trusted-housesitters-review">TrustedHousesitters review</Link>{' '}
        for how the platform performs in practice.
      </p>
      <div className="prose-end">
        <strong>My Takeaway</strong>
        From my experience, the best plan is simply the one that fits how many sits you plan to take
        on and how much cancellation protection gives you peace of mind.
      </div>
    </>
  ),
};
