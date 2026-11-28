import Link from 'next/link';
import React from 'react';
import {
  BlogPost,
  REFERRALS,
  YULIA_SITTER_JOURNEY_DISPLAY,
  YULIA_SITTER_JOURNEY_URL,
} from '../../../types';

export const post: BlogPost = {
  id: '16',
  slug: 'questions-to-ask-before-hiring-a-house-sitter',
  track: 'homeowners',
  topic: 'Homeowners',
  title: 'Questions to Ask Before Hiring a House Sitter (From a Sitter)',
  navTitle: 'Vetting a House Sitter',
  subtitle:
    'The practical interview questions that reveal real pet experience, calm judgment, and reliability before handing over your keys.',
  excerpt:
    'Wondering how to vet a pet or house sitter? Use these practical interview questions covering daily schedule, pet emergencies, communication habits, and red flags.',
  date: 'November 28, 2026',
  category: 'Guide',
  location: 'Global',
  sortOrder: 4,
  imageUrl:
    'https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=2070&auto=format&fit=crop',

  ctaLabel: REFERRALS.THS.label,
  ctaLink: REFERRALS.THS.link,
  audience: ['Homeowners'],
  faqIds: [
    'homeowner-interview-questions',
    'homeowner-green-red-flags',
    'homeowner-house-rules-boundaries',
  ],
  relatedSlugs: [
    'trusted-housesitters-exchange-vs-professional-house-sitting',
    'how-to-prepare-your-home-for-a-house-sitter',
    'what-to-include-in-a-house-sitter-welcome-guide',
  ],
  seoTitle: 'Questions to Ask Before Hiring a House Sitter | Vetting Guide',
  seoDescription:
    'Learn the best questions to ask when interviewing a house sitter or pet sitter, what thoughtful answers sound like, and common red flags to watch for.',
  seoKeywords: [
    'questions to ask a house sitter',
    'questions to ask before hiring a pet sitter',
    'how to interview a house sitter',
    'vetting a house sitter checklist',
    'house sitter red flags',
  ],
  body: (
    <>
      <p className="prose-lead">
        Handing someone the keys to your home and trusting them with your pets is a big decision.
        From my experience, the best homeowner calls are short, specific and practical.
      </p>

      <p>
        A few good questions about daily routine, emergencies and house rules quickly show whether a
        sitter is a good match for your home and your pets.
      </p>

      {/* Draft note: Add a brief opening anecdote about what separates thoughtful homeowner calls from rushed ones. */}

      <h2 id="pet-questions">1. Questions About Your Pets</h2>
      <p>Ask about your own pets, not pets in general.</p>
      <ul>
        <li>
          <strong>
            “Have you cared for a pet like mine (anxious, reactive or with medical needs)?”
          </strong>{' '}
          Listen for a real example, not just “I love all animals.”
        </li>
        <li>
          <strong>“What does your typical day look like while sitting?”</strong> If your dog cannot
          stay alone for 8 hours, ask about remote work, errands and time at home.
        </li>
        <li>
          <strong>“What do you do if a pet refuses food or seems off?”</strong> You want someone who
          notices small changes early and tells you, instead of guessing.
        </li>
      </ul>

      {/* Draft note: Include a real example from one of your sits showing how you adapted to a shy cat, senior dog, or strict medication schedule. */}

      <h2 id="emergency-questions">2. Emergencies and Backup Plans</h2>
      <p>
        Things rarely go wrong, but how a sitter thinks under pressure matters more than how
        charming they are on video.
      </p>
      <div className="prose-accent-box">
        <span className="accent-box-label">Safety and Judgment Questions</span>
        <ul>
          <li>
            <strong>“How would you handle an urgent vet visit?”</strong> Make sure they have
            reliable transportation and are comfortable acting fast if you are unreachable on a
            flight.
          </li>
          <li>
            <strong>“What happens if our flight is delayed by a day?”</strong> An honest sitter will
            tell you if they have extra time or another commitment right after your dates.
          </li>
          <li>
            <strong>
              “Have you dealt with a home problem like a leak, a power outage or a lock issue?”
            </strong>{' '}
            Someone who can solve practical problems protects your house as well as your pets.
          </li>
        </ul>
      </div>

      <h2 id="home-respect-and-boundaries">3. House Rules and Communication</h2>
      <p>Clear rules prevent awkward surprises mid-trip.</p>
      <ul>
        <li>
          <strong>“How often do you send photo updates, and what channel works best?”</strong> A
          good sitter finds daily updates natural.
        </li>
        <li>
          <strong>“Are you comfortable with our house rules?”</strong> Be direct about visitors,
          smoking and off-limits rooms. If you have cameras inside the home, say so now, before
          anything is agreed.
        </li>
        <li>
          <strong>“Do you have any questions about our routine or neighborhood?”</strong> Good
          sitters ask back about leash habits, pet behaviors or sleep rules.
        </li>
      </ul>

      <h2 id="green-flags-red-flags">4. Green Flags and Red Flags</h2>
      <div className="prose-accent-box">
        <span className="accent-box-label">Green Flags</span>
        <ul>
          <li>Asks specific questions about your pet’s routine</li>
          <li>Answers clearly about schedule and travel</li>
          <li>Replies promptly</li>
          <li>Has reviews from past homeowners and is happy to share them</li>
        </ul>
      </div>
      <div className="prose-accent-box">
        <span className="accent-box-label">Red Flags</span>
        <ul>
          <li>Vague answers about availability</li>
          <li>No questions about your pet’s quirks</li>
          <li>Pushback on simple house rules</li>
        </ul>
      </div>

      <h2 id="next-steps">Next Steps Once You Choose a Sitter</h2>
      <p>
        Once you have chosen someone, set the stay up for success with my{' '}
        <Link href="/how-to-prepare-your-home-for-a-house-sitter">
          checklist for preparing your home for a house sitter
        </Link>{' '}
        and{' '}
        <Link href="/what-to-include-in-a-house-sitter-welcome-guide">welcome guide checklist</Link>
        . Still deciding between an exchange community and a dedicated sitter? Read{' '}
        <Link href="/trusted-housesitters-exchange-vs-professional-house-sitting">
          exchange vs. professional house sitting
        </Link>
        .
      </p>

      <div className="prose-end">
        <strong>Ready to Find the Right Sitter?</strong> Whether you interview sitters through
        TrustedHousesitters, where you can use my invite link for{' '}
        <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
          {REFERRALS.THS.ratePercent} off your membership
        </a>
        , or hire a private sitter directly at{' '}
        <a href={YULIA_SITTER_JOURNEY_URL} target="_blank" rel="noopener noreferrer">
          {YULIA_SITTER_JOURNEY_DISPLAY}
        </a>
        , asking focused questions upfront leads to calmer sits for everyone.
      </div>
    </>
  ),
};
