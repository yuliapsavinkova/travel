import React from 'react';
import { SITE_COPY } from '../site-config';
import { type ContentDate, REFERRALS, YULIA_SITTER_JOURNEY } from '../types';

export const aboutMeta: { date: ContentDate; updatedDate?: ContentDate } = {
  date: 'August 29, 2026',
};

export const body = (
  <>
    <p className="prose-lead">
      Hi, I’m Yulia. I travel {SITE_COPY.travelScope}, living a lifestyle that blends house sitting,
      minimalism, and intentional travel.
    </p>

    <p>
      I focus on long-term house sits, often staying for a month or more at a time. This allows me
      to fully immerse myself in new surroundings without the stress of constant moving. For me,
      travel is about settling in, experiencing local life, and understanding the rhythm of a place
      rather than rushing from one destination to another. I primarily use the TrustedHousesitters
      platform for finding my sits. If you're looking to start your own journey, you can use my
      invite to get{' '}
      <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
        {REFERRALS.THS.ratePercent} off your membership
      </a>
      .
    </p>

    <p>
      This site is where I share my insights from building this lifestyle. I write about how I got
      my first house sit, what staying in someone’s home has really been like for me, and what helps
      me feel safe traveling solo. Beyond house sitting, I explore intentional living: simplifying
      life, focusing on what matters most, and making room for experiences rather than possessions.
    </p>

    <h2>House &amp; Pet Sitting Services</h2>
    <p>
      Alongside my travels, I also offer private house- and pet-sitting services. If you or anyone
      you know could benefit from a trusted, dedicated house sitter, you can find details about my
      services, client testimonials, and booking inquiries on my website:{' '}
      <a href={YULIA_SITTER_JOURNEY.link} target="_blank" rel="noopener noreferrer">
        {YULIA_SITTER_JOURNEY.display}
      </a>
      .
    </p>

    <h2>Why Trust This Site</h2>
    <p>
      Everything you read here is based on real, lived experience. I focus on what works, what
      doesn’t, and how this lifestyle actually works.
    </p>

    <p>
      I am continuing to explore how minimalist living, slow travel, and intentional choices can
      create more freedom and happiness. For me, it's about designing a life around experiences,
      flexibility, and what truly matters.
    </p>

    <h2>About My Links</h2>
    <p>
      Some pages include member invite links. If you join through them, you get a discount and I
      receive free membership months or account credits at no extra cost to you. I only share
      services I actually use myself.
    </p>
  </>
);
