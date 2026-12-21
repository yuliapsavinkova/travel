import Link from 'next/link';
import React from 'react';
import { REFERRALS, ResourceItem, THS_PRICING, sits_completed } from '../../types';

export const resource: ResourceItem = {
  id: 'ths',
  slug: 'trusted-housesitters-review',
  name: 'TrustedHousesitters Review',
  navTitle: 'TrustedHousesitters Review',
  description:
    'TrustedHousesitters is the main platform I use to travel and where I find most of my house sits.',
  date: 'January 9, 2026',
  updatedDate: 'December 9, 2026',
  sortOrder: 1,
  discountText: REFERRALS.THS.discount,
  ctaLabel: REFERRALS.THS.discount,
  link: REFERRALS.THS.link,
  icon: 'home',
  imageUrl: '/modern-living-room-leather-sofa-plants.jpg',
  imageAlt: 'Bright modern living room with tan leather sofa, houseplants, and open kitchen',
  faqIds: ['travel-savings', 'ths-worth-breakeven', 'ths-membership-discounts'],
  relatedSlugs: [
    'is-trusted-housesitters-worth-it-for-sitters',
    'trusted-housesitters-membership-cost-levels',
    'how-much-does-house-sitting-save',
  ],
  seoTitle: `TrustedHousesitters Review & ${REFERRALS.THS.ratePercent} Off | Sitter Journey`,
  seoDescription: `My hands-on TrustedHousesitters review after ${sits_completed} sits: how the platform works, reviews, tiers, who it fits, plus ${REFERRALS.THS.ratePercent} off.`,
  seoKeywords: [
    'trustedhousesitters review',
    'trustedhousesitters review for sitters',
    'trustedhousesitters discount code',
    `trustedhousesitters referral link ${REFERRALS.THS.rate} off`,
    'house sitting travel platform',
  ],
  body: (
    <>
      <p className="prose-lead">
        TrustedHousesitters is the main platform I use to travel. The concept is simple: I stay in
        people&apos;s homes in exchange for taking care of their pets. Owners get reliable care for
        their beloved furry family members, while I get a real home to stay in. No money changes
        hands between the sitter and the owner. It&apos;s a mutual exchange built on trust.
      </p>

      <p>
        As a solo female housesitter and petsitter, I have completed {sits_completed} sits across
        the United States. I can say with confidence that this is one of the most practical ways to
        travel affordably and sustainably. It&apos;s not just about cutting accommodation costs;
        it&apos;s about living in real neighborhoods, keeping a normal routine, and building genuine
        connections along the way.
      </p>

      <div className="prose-accent-box">
        <span className="accent-box-label">TrustedHousesitters at a Glance</span>
        <ul>
          <li>
            <strong>Core model:</strong> Mutual exchange of pet and home care in return for lodging,
            with no nightly fee between sitter and owner.
          </li>
          <li>
            <strong>Annual cost:</strong> ${THS_PRICING.basic.price}-${THS_PRICING.premium.price}
            /year (${THS_PRICING.basic.discounted}-${THS_PRICING.premium.discounted}/year with a{' '}
            <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
              {REFERRALS.THS.ratePercent} invite link
            </a>
            ).
          </li>
          <li>
            <strong>Breakeven point:</strong> Pays for itself after 2-5 nights of accommodation
            compared to a typical hotel or rental.
          </li>
          <li>
            <strong>Best for:</strong> Animal lovers, remote workers, and slow travelers who enjoy
            unhurried days and don&apos;t try to rush through 10 sights in one day, since pets need
            your time and love.
          </li>
        </ul>
      </div>

      <h2 id="why-i-use-it">Why I Use This Platform</h2>
      <p>
        One of the biggest advantages of TrustedHousesitters is its two-way review system. Both
        homeowners and sitters leave reviews after each sit, making it much easier to tell whether a
        home, pet routine, and communication style are a good fit before committing. I always read
        past sitter reviews carefully so expectations are aligned upfront.
      </p>

      <p>
        I paid for a year-long membership using{' '}
        <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
          a sign-up discount
        </a>
        , and it has been well worth it. Because an annual membership pays for itself after 2-5
        nights of accommodation, even one short trip covers the fee, and every stay afterward is
        lodging you don&apos;t have to pay for. For the dedicated cost breakdown and breakeven math,
        see my guide:{' '}
        <Link href="/is-trusted-housesitters-worth-it-for-sitters">
          Is TrustedHousesitters worth it for sitters?
        </Link>
      </p>

      <p>
        I&apos;ve used the platform across many states, and it works especially well if you work
        remotely and enjoy spending time with animals. You get full kitchens, workspaces, laundry,
        and quiet residential neighborhoods that hotels rarely match.
      </p>

      <div className="prose-breakout">
        <div className="prose-accent-box variant-pros">
          <span className="accent-box-label">What Works Well</span>
          <ul>
            <li>
              <strong>Active global listings:</strong> Consistent stays in cities, suburbs, and
              coastal towns, especially across the US, UK, Europe, and Australia.
            </li>
            <li>
              <strong>Two-way reviews:</strong> Honest feedback from past sitters and owners adds
              real context beyond listing photos.
            </li>
            <li>
              <strong>Real-home comfort:</strong> Kitchens, reliable workspaces, and pet company
              make longer trips feel grounded.
            </li>
            <li>
              <strong>Fast payback:</strong> One 2-5 night stay typically offsets the entire annual
              fee.
            </li>
          </ul>
        </div>

        <div className="prose-accent-box variant-cons">
          <span className="accent-box-label">Trade-Offs to Know</span>
          <ul>
            <li>
              <strong>Fast-moving listings:</strong> Popular sits pause quickly under applicant
              caps, so speed and a strong profile matter.
            </li>
            <li>
              <strong>Pet routines come first:</strong> Feeding, walks, and home check-ins shape
              your schedule, so it&apos;s not an unscheduled hotel stay.
            </li>
            <li>
              <strong>Booking fees on lower tiers:</strong> Basic and Standard add a $
              {THS_PRICING.bookingFee} fee per confirmed sit; only Premium waives it.
            </li>
            <li>
              <strong>Transit isn&apos;t included:</strong> Flights, car travel, and groceries are
              still on you.
            </li>
          </ul>
        </div>
      </div>

      <h2 id="membership-tiers">Choosing a Membership Tier</h2>
      <p>
        TrustedHousesitters has three annual sitter plans. All three allow unlimited applications,
        so the real difference is per-sit booking fees, coverage, and how often you sit.
      </p>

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
              <th colSpan={3}>Pricing &amp; Per-Sit Fees ({THS_PRICING.year})</th>
            </tr>
            <tr>
              <td>
                ${THS_PRICING.basic.price}/yr (${THS_PRICING.basic.discounted}/yr with{' '}
                {REFERRALS.THS.ratePercent} off)
              </td>
              <td>
                ${THS_PRICING.standard.price}/yr (${THS_PRICING.standard.discounted}/yr with{' '}
                {REFERRALS.THS.ratePercent} off)
              </td>
              <td>
                ${THS_PRICING.premium.price}/yr (${THS_PRICING.premium.discounted}/yr with{' '}
                {REFERRALS.THS.ratePercent} off)
              </td>
            </tr>
            <tr>
              <td>+${THS_PRICING.basic.bookingFee} per sit</td>
              <td>+${THS_PRICING.standard.bookingFee} per sit</td>
              <td>$0 booking fees</td>
            </tr>
            <tr className="table-topic-row">
              <th colSpan={3}>Protection &amp; Fit</th>
            </tr>
            <tr>
              <td>Basic support; no liability cover</td>
              <td>Liability cover + 24/7 vet line</td>
              <td>Liability + vet line + cancellation cover</td>
            </tr>
            <tr>
              <td>1-2 casual sits/yr</td>
              <td>Most regular sitters</td>
              <td>Frequent sitters</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        <em>
          Disclosure: Prices above are based on when this article was written. For the latest
          pricing, please check the{' '}
          <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
            TrustedHousesitters website
          </a>
          .
        </em>
      </p>

      <p>
        Not sure which tier fits your pace? Read my{' '}
        <Link href="/trusted-housesitters-membership-cost-levels">
          full breakdown of Basic, Standard, and Premium
        </Link>{' '}
        before joining.
      </p>

      <h2 id="who-it-fits">Who Gets the Most Out of It</h2>
      <p>
        Because no money changes hands, the exchange works best when both sides feel valued. It
        helps to be honest about your travel style upfront.
      </p>

      <div className="comparison-columns">
        <div className="comparison-column variant-exchange">
          <span className="comparison-tag">Strong Fit</span>
          <h3 className="comparison-column-header">You&apos;ll Love It If:</h3>
          <ul>
            <li>
              <strong>You genuinely enjoy pets:</strong> Caring for animals adds warmth to your stay
              rather than feeling like a chore.
            </li>
            <li>
              <strong>Your dates can flex:</strong> Shifting travel by a day or two unlocks far
              better homes.
            </li>
            <li>
              <strong>You travel slow or work remotely:</strong> You have real responsibilities, and
              pets need your love and attention, so it works best when you&apos;re not in a hurry to
              do 10 things in one day.
            </li>
          </ul>
        </div>

        <div className="comparison-column variant-professional">
          <span className="comparison-tag tag-gold">Alternatives</span>
          <h3 className="comparison-column-header">Think Twice If:</h3>
          <ul>
            <li>
              <strong>You want paid sitting:</strong> This is strictly an exchange. Compare{' '}
              <Link href="/trusted-housesitters-vs-rover-comparison">
                TrustedHousesitters vs. Rover
              </Link>
              .
            </li>
            <li>
              <strong>Your dates and city are rigid:</strong> Fixed weekend dates in one area are
              easier with a rental.
            </li>
            <li>
              <strong>You&apos;re out 10+ hours daily:</strong> Most pets need consistent meals,
              walks, and company.
            </li>
          </ul>
        </div>
      </div>

      <blockquote className="prose-quote">
        &ldquo;It&apos;s not just about saving on lodging; it&apos;s about waking up in a real
        neighborhood with a happy pet and living like a local.&rdquo;
      </blockquote>

      <h2 id="human-connection">The Human Connection</h2>
      <p>
        One thing I didn&apos;t appreciate before starting was the human connection. Many homeowners
        are warm and generous, often inviting you for a meal, sharing local spots, or leaving
        welcome treats. These are just a few of the{' '}
        <Link href="/hidden-perks-of-house-sitting">hidden perks of house sitting</Link>.
      </p>

      <p>
        Over time, I&apos;ve built lasting friendships with owners who invite me back whenever they
        travel. Knowing someone can enjoy their trip without worrying about their pets is what makes
        this arrangement work.
      </p>

      <h2 id="getting-started">Tips Before Your First Application</h2>
      <p>
        Starting with zero platform reviews can feel daunting, but a few early habits make a big
        difference:
      </p>
      <ul>
        <li>
          <strong>Build trust upfront:</strong> Add 3-5 external references and lead with bright
          photos of you with animals. See my{' '}
          <Link href="/how-to-get-your-first-house-sit-no-reviews">
            guide to landing your first sit without reviews
          </Link>
          .
        </li>
        <li>
          <strong>Set alerts early:</strong> Competitive sits fill fast, so{' '}
          <Link href="/trusted-housesitters-how-to-set-up-alerts-and-filters">
            saved search alerts
          </Link>{' '}
          and a personalized opening note put you ahead.
        </li>
        <li>
          <strong>Use an invite link:</strong> Joining through{' '}
          <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
            my TrustedHousesitters invite link
          </a>{' '}
          saves {REFERRALS.THS.ratePercent} on your first year.
        </li>
      </ul>

      <div className="prose-end">
        <strong>My Takeaway</strong>
        <p>
          After {sits_completed} sits, TrustedHousesitters remains the foundation of how I travel.
          When you prioritize pet care and clear communication, a single membership pays for itself
          after 2-5 nights of accommodation and opens up a calmer, more personal way to explore.
        </p>
      </div>
    </>
  ),
};
