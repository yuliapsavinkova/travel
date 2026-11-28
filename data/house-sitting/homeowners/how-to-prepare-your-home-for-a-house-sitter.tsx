import Link from 'next/link';
import React from 'react';
import {
  BlogPost,
  REFERRALS,
  YULIA_SITTER_JOURNEY_DISPLAY,
  YULIA_SITTER_JOURNEY_URL,
} from '../../../types';

export const post: BlogPost = {
  id: '15',
  slug: 'how-to-prepare-your-home-for-a-house-sitter',
  track: 'homeowners',
  topic: 'Homeowners',
  title: 'How to Prepare Your Home for a House Sitter. From a Sitter’s Perspective.',
  navTitle: 'Preparing Your Home',
  subtitle:
    'Practical home-prep insights from my house sitting stays so your pets settle in easily and your trip starts calmly.',
  excerpt:
    'How to prepare your home before a house sitter arrives: disclose cameras, set up access, define sitter spaces, fix what is broken, and keep pet and cleaning supplies in one place.',
  date: 'November 28, 2026',
  category: 'Guide',
  location: 'Global',
  sortOrder: 2,
  imageUrl:
    'https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&q=80&w=1200',

  ctaLabel: REFERRALS.THS.label,
  ctaLink: REFERRALS.THS.link,
  audience: ['Homeowners'],
  faqIds: [
    'homeowner-how-to-prepare',
    'homeowner-living-space-prep',
    'homeowner-pet-supplies-buffer',
  ],
  relatedSlugs: [
    'what-to-include-in-a-house-sitter-welcome-guide',
    'questions-to-ask-before-hiring-a-house-sitter',
    'trusted-housesitters-exchange-vs-professional-house-sitting',
  ],
  seoTitle: 'How to Prepare Your Home for a House Sitter | Insights from a Sitter',
  seoDescription:
    'A prioritized checklist for homeowners preparing for a house sitter: camera disclosure, keys and access, sitter spaces, repairs, clean rooms, pet supplies and house quirks.',
  seoKeywords: [
    'how to prepare your home for a house sitter',
    'house sitter preparation checklist',
    'what to leave for a house sitter',
    'house sitter cameras disclosure',
    'house sitting welcome guide checklist',
    'preparing home for pet sitter',
  ],
  body: (
    <>
      <p className="prose-lead">
        This is not a complete guide, just my perspective as a sitter on what makes a stay easy. A
        clean, functional home with no surprises makes the whole experience enjoyable for everyone,
        including your pets.
      </p>

      <p>What makes the biggest difference is removing guesswork around the basics.</p>

      <h2 id="disclose-cameras">1. Disclose Cameras and Recording Devices</h2>
      <div className="prose-accent-box variant-highlight">
        <span className="accent-box-label">If a Camera Is Your Absolute Requirement</span>
        <p className="serif-italic">
          Tell the sitter in your listing and in your very first conversation, before anything else
          is agreed. A sitter who knowingly accepts a camera is fine with it. A sitter who finds one
          by surprise is not.
        </p>
      </div>
      <p>
        My suggestion is no cameras inside the home during the stay. In sitter reviews and forums,
        undisclosed cameras are one of the most common reasons trust breaks down. In many states it
        can also be against the law to record in a bedroom or bathroom, or to record audio without
        consent. Check your local laws.
      </p>
      <p>
        Outdoor cameras are generally fine when you tell the sitter about them and none of them
        point into living spaces. Indoor cameras should be switched off, unplugged or covered for
        the whole stay. Pet cams, baby monitors and smart speakers count too.
      </p>

      <h2 id="keys-and-access">2. Keys, Access and Emergency Backup</h2>
      <p>
        Give the sitter every key, code and opener they will need. Label the keys by door, and
        include smart lock PINs, the garage opener, the gate fob and alarm codes. Try them all
        before you leave, including the sticky door or the lock that needs a lift.
      </p>
      <p>
        Things happen, so have a backup plan. A neighbor or friend with a spare key works well, or a
        lockbox. Smart locks also need a physical backup in case the battery dies or the app fails.
        If the sitter is driving, tell them where to park and arrange a visitor permit if the street
        requires one.
      </p>

      <h2 id="sitter-spaces-and-boundaries">3. Define Sitter Spaces and Off-Limits Areas</h2>
      <p>
        Off-limits areas are fine, as long as you say so upfront. Show the sitter their room and
        bathroom, the shared areas, and anything that is closed off. Put away valuables and
        important documents, and mention any house rules, like guests.
      </p>

      <h2 id="repairs-and-quirks">4. Fix What Is Broken and Share the Quirks</h2>
      <p>
        Every home has something that does not work perfectly. Repair what you can before you leave,
        like a leaking tap, a faulty lock, a burnt-out bulb or a gate that will not latch. Whatever
        is left, tell the sitter. A tricky door, a dishwasher that needs a nudge, a hot water tap
        that opens the wrong way.
      </p>
      <p>
        Show them the breaker box, the water shut-off valve, and where the emergency kit and spare
        batteries are.
      </p>
      <div className="prose-accent-box variant-highlight">
        <span className="accent-box-label">Why Honesty Helps</span>
        <p className="serif-italic">
          Every house and pet has quirks. A temperamental shower handle, a dog that barks at
          delivery trucks, pool service or gardeners walking right past the windows. If you name
          them upfront, nothing comes as a surprise and your sitter can handle it calmly.
        </p>
      </div>

      <h2 id="clean-and-ready">5. Clean and Prepare the Sitter’s Space</h2>
      <p>
        Everyone enjoys a clean space, and it matters for health too. At the very least, make sure
        the areas the sitter will use are tidy and ready. That means a clean kitchen with washed
        dishes and no smelly food in the fridge, clear surfaces in the living room, and a bedroom
        and bathroom that are clean and aired out. Empty the trash before you leave, especially if
        it smells, and show where trash and recycling go.
      </p>
      <p>
        A few small things help the sitter settle in. A made bed with fresh sheets and clean towels
        (if you are short on time, leave them on the bed), a shelf and a few hangers, one empty
        drawer, and some room in the fridge and freezer for their groceries. Leave the basics like
        toilet paper, soap, dish soap, paper towels and trash bags. If the sitter works remotely, a
        desk, a chair and the Wi-Fi password go a long way.
      </p>

      <h2 id="stock-pet-supplies">6. Put Pet Food and Supplies in One Place</h2>
      <p>
        Stock enough for the whole trip plus a few extra days in case of travel delays, and keep
        everything together in one easy spot.
      </p>
      <div className="prose-accent-box">
        <span className="accent-box-label">Pet Supply Check (whatever applies)</span>
        <ul>
          <li>Food and treats, with portions written down</li>
          <li>Litter and poop bags</li>
          <li>Medications, with written dosing instructions and refill dates</li>
          <li>Harnesses, leashes, tags, toys, travel water bowls and paw wipes</li>
        </ul>
      </div>

      <h2 id="cleaning-tools">7. Keep Cleaning Tools in One Place</h2>
      <p>
        Pets have accidents and kitchens get messy. Keep a mop, vacuum, paper towels, enzyme
        cleaner, pee pads and extra trash bags together so the sitter does not have to search for
        them.
      </p>

      <h2 id="welcome-guide">8. Leave a Welcome Guide</h2>
      <p>
        Details blur quickly, even after an in-person walkthrough. Write your pets’ routine, vet and
        emergency contacts, Wi-Fi, trash days, plant care and your return date down in one place. I
        put together a full list in{' '}
        <Link href="/what-to-include-in-a-house-sitter-welcome-guide">
          what to include in a house sitter welcome guide
        </Link>
        .
      </p>

      {/* Draft note: Share a quick example of a quirky appliance, tricky lock, or hidden plant watering routine you wish an owner had written down beforehand. */}

      <h2 id="communication-and-handover">9. Agree on Communication and Handover</h2>
      <p>
        Agree on how often you want updates (text, WhatsApp or platform messages), whether you will
        do a handover or use a lockbox, and how expenses are covered. If the sitter buys supplies on
        your behalf, leave money upfront.
      </p>
      <p>
        Still deciding between an exchange platform and hiring privately? Read{' '}
        <Link href="/trusted-housesitters-exchange-vs-professional-house-sitting">
          exchange vs. professional house sitting
        </Link>
        , or{' '}
        <Link href="/questions-to-ask-before-hiring-a-house-sitter">
          questions to ask before hiring a house sitter
        </Link>
        .
      </p>

      {/* Draft note: Wrap up with a short closing story or invite homeowners to reach out via yulia.sitterjourney.com if they want a dependable private sitter. */}

      <div className="prose-end">
        <strong>Ready to Welcome a Sitter?</strong> A little preparation before departure lets you
        step onto the plane knowing both your pets and your home are in calm hands. If you are
        inviting sitters through TrustedHousesitters, you can use my invite link for{' '}
        <a href={REFERRALS.THS.link} target="_blank" rel="noopener noreferrer">
          {REFERRALS.THS.ratePercent} off your membership
        </a>
        , or learn about hiring me privately at{' '}
        <a href={YULIA_SITTER_JOURNEY_URL} target="_blank" rel="noopener noreferrer">
          {YULIA_SITTER_JOURNEY_DISPLAY}
        </a>
        .
      </div>
    </>
  ),
};
