import Link from 'next/link';
import React from 'react';
import {
  BlogPost,
  REFERRALS,
  YULIA_SITTER_JOURNEY_DISPLAY,
  YULIA_SITTER_JOURNEY_URL,
  sits_completed,
} from '../../../types';

export const post: BlogPost = {
  id: '17',
  slug: 'what-to-include-in-a-house-sitter-welcome-guide',
  track: 'homeowners',
  topic: 'Homeowners',
  title: 'What to Include in a House Sitter Welcome Guide',
  navTitle: 'Welcome Guide Checklist',
  subtitle: 'The welcome guide details I find most helpful on a sit, based on my own stays.',
  excerpt:
    'What to leave in a house sitter welcome guide: emergency and vet contacts, pet feeding and medication routines, Wi-Fi, trash days, plant care, mail, and your return details.',
  date: 'November 28, 2026',
  category: 'Guide',
  location: 'Global',
  sortOrder: 3,
  imageUrl: '/cute-cat-in-blankets.jpeg',
  ctaLabel: REFERRALS.THS.label,
  ctaLink: REFERRALS.THS.link,
  audience: ['Homeowners'],
  faqIds: [
    'homeowner-what-to-leave',
    'homeowner-when-to-send-welcome-guide',
    'homeowner-emergency-vet-auth',
  ],
  relatedSlugs: [
    'how-to-prepare-your-home-for-a-house-sitter',
    'questions-to-ask-before-hiring-a-house-sitter',
    'how-to-update-homeowners-while-house-sitting',
  ],
  seoTitle: 'What to Include in a House Sitter Welcome Guide | Homeowner Checklist',
  seoDescription:
    'A welcome guide checklist from a house sitter perspective: emergency vet details, pet routines, Wi-Fi and lock instructions, trash days, plant care, mail and your return details.',
  seoKeywords: [
    'house sitter welcome guide',
    'what to include in a house sitter welcome guide',
    'pet sitter instructions checklist',
    'house sitting handbook template',
    'what to leave for a pet sitter',
  ],
  body: (
    <>
      <p className="prose-lead">
        From my experience, what makes every housesit easier is a simple welcome guide. You do not
        need a 30-page manual, just the practical details someone actually needs at 7 a.m. or in an
        unexpected moment.
      </p>

      <p>
        Write it in a shared Google Doc, use the built-in welcome guide on TrustedHousesitters, or
        leave a printed version on the kitchen counter. Whichever you choose, send a copy a few days
        before arrival so your sitter can read it ahead of time.
      </p>

      {/* Draft note: Add 1–2 sentences from experience on why sending the guide 2–3 days before arrival beats handing over a binder only at the door. */}

      <h2 id="emergency-contacts">1. Emergency Contacts and Vet Authorization</h2>
      <p>Put this on page one so nobody has to search for it under stress.</p>
      <div className="prose-accent-box">
        <span className="accent-box-label">Page-One Safety Info</span>
        <ul>
          <li>
            How to reach you (phone, WhatsApp), and any time zone or flight times when you cannot
            answer
          </li>
          <li>
            Your regular vet and the nearest 24-hour emergency clinic, with addresses and phone
            numbers
          </li>
          <li>
            Whether the sitter can approve treatment and up to what cost, with a signed note or a
            card on file
          </li>
          <li>Vaccination records and microchip number</li>
          <li>
            A nearby friend, family member or neighbor who has a spare key and knows your pets
          </li>
          <li>A plumber, HVAC or property manager in case something breaks</li>
        </ul>
      </div>

      <h2 id="pet-routines">2. Pet Routines, Quirks and Medications</h2>
      <p>Write down habits that feel automatic to you, because the sitter has never seen them.</p>
      <ul>
        <li>Meals: scoop sizes, feeding times, treats, table scraps to avoid, and any allergies</li>
        <li>
          Medications: dose, exact timing, where it is stored (fridge or cabinet), and what works
          for getting a pill down
        </li>
        <li>
          Walks: usual length, leash reactivity, recall, and whether they can meet other dogs or
          visitors
        </li>
        <li>Bedtime habits, favorite napping and hiding spots, and counters they try to jump on</li>
        <li>Doors or gates that must stay closed</li>
      </ul>

      {/* Draft note: Share a quick story of a pet quirk or trick (e.g., an anxious cat's hiding spot or a specific walk trigger) that was huge to know in advance. */}

      <h2 id="house-basics">3. House Basics</h2>
      <p>Cover the everyday things the sitter will touch in the first 24 hours.</p>
      <ul>
        <li>Wi-Fi name and password</li>
        <li>
          Smart lock codes, how to disarm the alarm and what to do if it goes off, and any stiff
          deadbolts
        </li>
        <li>Thermostat range, and any quirks with the dishwasher or washing machine</li>
        <li>Trash and recycling days, and where the bins go at the curb</li>
        <li>
          Mail and packages: where to collect them, where to leave packages, and whether anything
          urgent should be forwarded to you
        </li>
        <li>
          Plant care: which plants need water, how much and how often, and which to leave alone
        </li>
        <li>Where the breaker panel and the main water shut-off are</li>
      </ul>

      <h2 id="return-and-neighborhood">4. Your Return and Neighborhood Notes</h2>
      <p>
        Put your return date and approximate time in the guide. It saves the sitter from wondering,
        and it helps them plan the last day.
      </p>
      <div className="prose-accent-box variant-highlight">
        <span className="accent-box-label">Small Extras That Help</span>
        <p className="serif-italic">
          A short note on the closest grocery store, a quiet walking trail, street parking rules, or
          regular visitors like gardeners, cleaners and mail carriers helps your sitter feel settled
          right away.
        </p>
      </div>

      <h2 id="putting-it-together">Putting It All Together</h2>
      <p>
        Pair your welcome guide with my{' '}
        <Link href="/how-to-prepare-your-home-for-a-house-sitter">
          checklist for preparing your home before a house sitter arrives
        </Link>
        , and cover expectations early with these{' '}
        <Link href="/questions-to-ask-before-hiring-a-house-sitter">
          questions to ask before hiring a house sitter
        </Link>
        .
      </p>

      <div className="prose-end">
        <strong>Looking for a Trusted Sitter?</strong> If you use TrustedHousesitters, its built-in
        welcome guide template makes all of this easy to share. You can use my invite link for{' '}
        <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
          {REFERRALS.THS.ratePercent} off your membership
        </a>
        . Or learn more about hiring me privately at{' '}
        <a href={YULIA_SITTER_JOURNEY_URL} target="_blank" rel="noopener noreferrer">
          {YULIA_SITTER_JOURNEY_DISPLAY}
        </a>
        .
      </div>
    </>
  ),
};
