import { type ContentDate, type FAQItem, REFERRALS } from '../types';

export const faqMeta: { date: ContentDate; updatedDate?: ContentDate } = {
  date: 'November 23, 2026',
};

// =====================================================
// 1. FOR HOUSE SITTERS
// =====================================================
export const SITTER_FAQS: FAQItem[] = [
  // Starting With No Reviews
  {
    id: 'ths-beginner-difficulty',
    audience: 'sitters',
    question: 'Is it hard to get accepted for your first house sit?',
    answer:
      'Your first sit takes the most strategy because homeowners see zero verified platform reviews and many listings pause after five applications. You level the playing field by stacking early trust signals—personal references, ID verification, and fast, tailored messages—and targeting short, local, or off-season sits. Once you earn that first five-star review, acceptance rates climb noticeably.',
    link: { label: 'First Sit Guide', href: '/how-to-get-your-first-house-sit-no-reviews' },
  },
  {
    id: 'travel-experience-needed',
    audience: 'sitters',
    question: 'Do you need prior experience to start house sitting?',
    answer:
      'You do not need paid pet-care credentials or prior TrustedHousesitters stays to get started. Add at least three personal references from friends, neighbors, or past employers who can vouch for your responsibility with homes or pets, highlight any remote work schedule that keeps you home during the day, and start with nearby sits where an in-person handover puts owners at ease.',
    link: {
      label: 'References & Local Sits',
      href: '/how-to-get-your-first-house-sit-no-reviews#references-and-local',
    },
  },
  {
    id: 'first-sit-easy',
    audience: 'sitters',
    question: 'What type of first sit is easiest to get?',
    answer:
      'Short 2- to 5-day cat sits are the lowest-friction starting point because cats require less intensive scheduling and feel lower risk to a homeowner hiring a new sitter. Pair short stays with local listings (so you can meet upfront), off-season cities with lighter applicant traffic, or major holiday windows when owner demand exceeds available sitters.',
    link: {
      label: 'Cats & Short Stays Strategy',
      href: '/how-to-get-your-first-house-sit-no-reviews#start-with-cats-and-short-stays',
    },
  },
  {
    id: 'ths-reviews-starting',
    audience: 'sitters',
    question: 'Do I need reviews to get my first TrustedHousesitters sit?',
    answer:
      'No—every sitter starts at zero reviews. Compensate by completing all identity verifications, collecting three specific character references before applying, addressing every pet by name in your opening message, mentioning if you work remotely, and offering a quick video call right away before the listing hits its five-application cap.',
    link: {
      label: 'Zero-Review Profile Tips',
      href: '/how-to-get-your-first-house-sit-no-reviews#build-a-profile-no-reviews',
    },
  },

  // Building a Trusted Profile
  {
    id: 'trusted-profile-tips',
    audience: 'sitters',
    question: 'How do I make a profile that owners actually trust?',
    answer:
      'Write for what a homeowner worries about when handing over their keys—not your travel bucket list. Lead with what animals and medications you have handled, how much of the day you are home, how you keep living spaces clean, and keep paragraphs to two or three scannable sentences alongside completed verification badges and clear photos.',
    link: {
      label: 'Full Profile Guide',
      href: '/trusted-housesitters-profile-tips-how-to-secure-more-sits',
    },
  },
  {
    id: 'ths-photo-aspect',
    audience: 'sitters',
    question: 'What kind of photos work best on a TrustedHousesitters profile?',
    answer:
      'Homeowners scan your photos before reading a single sentence. Use bright, unobstructed shots showing your face clearly alongside authentic photos of you interacting with dogs or cats, and upload landscape images cropped to a 3:2 ratio (such as 900x600, 1500x1000, or 3000x2000) so TrustedHousesitters does not shrink or awkwardly crop vertical or square frames.',
    link: {
      label: 'Photo Rules & Examples',
      href: '/trusted-housesitters-profile-tips-how-to-secure-more-sits#profile-photos',
    },
  },
  {
    id: 'ths-cleanliness-mention',
    audience: 'sitters',
    question: 'Should I mention cleanliness and routines explicitly?',
    answer:
      'Yes—explicit details about home care reassure homeowners far faster than generic personality claims like "I love animals." State directly that you follow feeding and medication schedules exactly as written, leave homes as clean or cleaner than you found them, and send dependable daily photo updates.',
    link: {
      label: 'Responsibility & Cleanliness Tips',
      href: '/trusted-housesitters-profile-tips-how-to-secure-more-sits#responsibility-and-cleanliness',
    },
  },

  // Competition & Rejections
  {
    id: 'ths-rejection-common',
    audience: 'sitters',
    question: 'Is it normal to get rejected on TrustedHousesitters?',
    answer:
      'Yes—even experienced sitters with 40+ completed five-star stays still get declined regularly. A "no" usually comes down to a returning past sitter applying, a local match who can visit beforehand, or timing around the five-application pause rather than anything wrong with your profile. Send strong applications and move straight to the next listing without overthinking declines.',
    link: {
      label: 'Why Applications Get Rejected',
      href: '/why-trusted-housesitters-applications-get-rejected',
    },
  },
  {
    id: 'ths-rejection-resemblance',
    audience: 'sitters',
    question: 'Why do owners sometimes pick sitters based on lifestyle or demographics?',
    answer:
      'Many homeowners already picture a specific household fit—such as a solo sitter for a small guest room, a couple for high-energy dogs, someone in a similar age bracket, or a local sitter they can meet in advance. Because these mirror and demographic preferences are out of your control, treat them as natural filtering and focus energy where your fit aligns.',
    link: {
      label: 'Factors Out of Your Control',
      href: '/why-trusted-housesitters-applications-get-rejected#factors-you-cannot-control',
    },
  },
  {
    id: 'ths-rejection-fix',
    audience: 'sitters',
    question: 'What rejection factors can I actually control?',
    answer:
      'Focus strictly on four levers you control: applying early before listings pause at five applicants, building your initial review base with shorter local sits, upgrading blurry or off-ratio photos to sharp 3:2 images, and tailoring each message to the named pets, walk lengths, and home details instead of pasting a generic blurb.',
    link: {
      label: 'Factors You Can Control',
      href: '/why-trusted-housesitters-applications-get-rejected#factors-you-can-control',
    },
  },

  // Cost, Savings & Membership Tiers
  {
    id: 'ths-worth-breakeven',
    audience: 'sitters',
    question: 'Is the TrustedHousesitters membership fee actually worth it?',
    answer: `At conservative hotel rates of roughly $100 per night, even the Basic membership ($129/year + $12 per confirmed sit, or about $90 the first year with a ${REFERRALS.THS.ratePercent} invite discount) pays for itself in a single two-night weekend stay. Every confirmed sit after that first weekend is direct lodging savings, making the fee an easy break-even if you travel even occasionally.`,
    link: {
      label: 'See The Breakeven Math',
      href: '/is-trusted-housesitters-worth-it-for-sitters#breakeven-math',
    },
  },
  {
    id: 'ths-worth-competition',
    audience: 'sitters',
    question: 'How do I deal with competition on popular sits?',
    answer:
      'Because desirable sits often hit their five-application pause limit within minutes, speed paired with personalization wins. Turn on push alerts for saved filters, heart favorite listings so you get notified the moment new dates drop, and use a structured base template customized with the pets’ names and special care details so you can respond thoughtfully in under two minutes.',
    link: {
      label: 'Fast Application Strategy',
      href: '/trusted-housesitters-how-to-apply-for-competitive-sits-fast-using-ai',
    },
  },
  {
    id: 'ths-worth-not-for',
    audience: 'sitters',
    question: 'Who should NOT join TrustedHousesitters?',
    answer:
      'Skip it if you do not genuinely enjoy caring for animals, expect on-demand hotel flexibility on rigid dates and cities, or view pet routines and home boundaries as an inconvenience. House sitting is a real mutual responsibility—it shines when animal companionship and living like a local add value to your trip rather than feeling like unpaid chores.',
    link: {
      label: 'Who Is It Not For?',
      href: '/is-trusted-housesitters-worth-it-for-sitters#who-is-it-not-for',
    },
  },
  {
    id: 'travel-savings',
    audience: 'sitters',
    question: 'How much can you actually save with house sitting?',
    answer:
      'Accommodation typically makes up 40 to 70% of travel expenses. At $100 per night, a slow traveler doing 14-night sits for 10 months saves roughly $13,800 net per year after membership costs, while over a real 6-month (180-day) stretch with only 6 paid hotel nights ($600), my own lodging savings came to approximately $16,600.',
    link: {
      label: 'Real Examples & Math',
      href: '/can-you-really-travel-for-free-house-sitting-math#my-actual-experience',
    },
  },
  {
    id: 'travel-math-hidden-costs',
    audience: 'sitters',
    question: 'What are the hidden costs of house sitting?',
    answer:
      'House sitting eliminates nightly lodging rates, not everyday living or transit expenses. You still pay for flights, fuel, or rental cars between sits, occasional buffer hotel nights when sit dates leave gaps, groceries, your annual membership plus $12 booking fees (unless on Premium), and the time spent applying and adapting to fixed pet schedules.',
    link: {
      label: 'Full Cost Breakdown',
      href: '/can-you-really-travel-for-free-house-sitting-math#the-hidden-costs',
    },
  },
  {
    id: 'travel-math-compound',
    audience: 'sitters',
    question: 'Why do most people fail at house sitting?',
    answer:
      'Most newcomers quit early because they treat TrustedHousesitters like Airbnb—waiting for exact vacation dates in peak tourist spots and sending generic messages long after listings hit the five-application limit. Consistent sitters treat it as a trust system: polished pet-first profiles, instant alerts, flexible dates or locations, and starting with shorter sits to build five-star momentum.',
    link: {
      label: 'Why Most People Fail',
      href: '/can-you-really-travel-for-free-house-sitting-math#why-most-people-fail',
    },
  },
  {
    id: 'membership-which-tier',
    audience: 'sitters',
    question: 'Which TrustedHousesitters membership level should I choose?',
    answer:
      'Match your plan to annual sit frequency and backup options: Basic ($129/year + $12/sit) fits 1–2 casual sits a year; Standard ($169/year + $12/sit) suits 3–7 sits with third-party liability protection and a 24/7 vet line; Premium ($259/year, $0 booking fees) wins once you complete 6–8+ sits per year or need sit-cancellation hotel coverage.',
    link: {
      label: 'Membership Decision Guide',
      href: '/trusted-housesitters-membership-cost-levels#how-to-decide',
    },
  },
  {
    id: 'membership-basic-fees',
    audience: 'sitters',
    question: 'What are the per-sit booking fees for Basic and Standard?',
    answer: `Both Basic ($129/year) and Standard ($169/year) charge a $12 booking fee each time a sit is confirmed, whereas Premium ($259/year) charges zero per-sit fees. At regular pricing, Premium becomes cheaper than Standard starting on your 8th confirmed sit in a year—or your 6th sit if you join with a ${REFERRALS.THS.ratePercent} first-year discount.`,
    link: {
      label: 'Fee Structure & Breakeven',
      href: '/trusted-housesitters-membership-cost-levels#the-break-even-math',
    },
  },
  {
    id: 'ths-membership-discounts',
    audience: 'sitters',
    question: 'Are there discounts or free trials for new TrustedHousesitters members?',
    answer: `You can browse active listings for free to check destinations, though you need a paid plan to message owners or apply. Joining via an invite link gives new members ${REFERRALS.THS.ratePercent} off their first year—lowering regular rates to roughly $90 for Basic, $118 for Standard, and $181 for Premium.`,
    link: {
      label: 'Discounted Pricing Math',
      href: '/trusted-housesitters-membership-cost-levels#the-break-even-math',
    },
  },

  // Safety, Disputes & Tools
  {
    id: 'ths-reporting-safety',
    audience: 'sitters',
    question: 'When do sitters or homeowners usually report a sit?',
    answer:
      'Serious emergencies are rare; most sit reports come from mismatched written expectations rather than misconduct. Common triggers include more intensive pet needs or extra animals than listed, disagreements over home cleanliness, unclear limits on how long pets can stay alone, or undisclosed interior cameras.',
    link: {
      label: 'Common Reporting Triggers',
      href: '/trusted-housesitters-what-happens-if-sit-goes-wrong-and-how-to-report-it#when-people-report',
    },
  },
  {
    id: 'ths-reporting-documentation',
    audience: 'sitters',
    question: 'How do I protect myself and document a problem during a sit?',
    answer:
      'Keep key agreements—such as maximum hours pets can be left alone, guest rules, and camera disclosures—inside TrustedHousesitters messages before confirming, since verbal video-call promises are hard to verify later. If an issue arises during the stay, capture dated photos or videos immediately and message platform support promptly.',
    link: {
      label: 'Documentation Tips',
      href: '/trusted-housesitters-what-happens-if-sit-goes-wrong-and-how-to-report-it#written-documentation',
    },
  },
  {
    id: 'ths-reporting-resolution',
    audience: 'sitters',
    question: 'How can I reduce the risk of a sit going wrong?',
    answer:
      'Read listings closely for vague labels like "easy" or "low maintenance," check past sitters’ reviews for recurring clues, and ask direct questions on your video call about alone-time limits, medication routines, and home quirks. Put all confirmed answers into the platform chat before accepting so both sides agree on the exact plan.',
    link: {
      label: 'Prevention Tips',
      href: '/trusted-housesitters-what-happens-if-sit-goes-wrong-and-how-to-report-it#how-to-reduce-risk',
    },
  },
  {
    id: 'ths-internet-remote',
    audience: 'sitters',
    question: 'What phone plan do you use for remote work on sits?',
    answer:
      'I rely on Visible because even homes advertised with fast Wi-Fi can have router hiccups or sluggish rural speeds during work calls. Visible runs on Verizon’s 5G/LTE network and includes unlimited mobile hotspot data on a flat monthly rate, giving me a dependable backup everywhere from city apartments to remote mountain cabins.',
    link: { label: 'Read My Visible Review', href: '/visible-review' },
  },
  {
    id: 'visible-hotspot-caps',
    audience: 'sitters',
    question: 'Does Visible cap mobile hotspot data?',
    answer:
      'No—unlike standard carrier plans that throttle or cut off mobile hotspot usage after 5 to 50 GB, Visible provides unlimited mobile hotspot data on a flat monthly rate without monthly data caps, making full-time remote video calls from sits practical.',
    link: {
      label: 'Unlimited Hotspot Breakdown',
      href: '/visible-review#unlimited-hotspot',
    },
  },
  {
    id: 'rover-between-sits',
    audience: 'sitters',
    question: 'How does Rover fit alongside house sitting?',
    answer:
      'TrustedHousesitters and Rover solve opposite needs: TrustedHousesitters is an unpaid lodging exchange for longer travel stays, while Rover is a paid local gig marketplace. I use Rover for paid overnight sits and daytime drop-in visits to generate income when I have multi-day schedule gaps between longer house sits.',
    link: {
      label: 'Paid Sitting Between Stays',
      href: '/rover-review#turning-animal-care-into-income',
    },
  },
];

// =====================================================
// 2. FOR HOMEOWNERS
// =====================================================
export const HOMEOWNER_FAQS: FAQItem[] = [
  // Preparing Your Home
  {
    id: 'homeowner-how-to-prepare',
    audience: 'homeowners',
    question: 'How do I prepare my home before a house sitter arrives?',
    answer:
      'You do not need hotel perfection—removing day-one guesswork is what makes a sit run calmly. Set out fresh sheets and towels, clear space in the fridge and closet, stock pet food and medications with extra buffer days, share a complete Welcome Guide ahead of departure, and disclose pet or home quirks upfront.',
    link: {
      label: 'Home Prep Checklist',
      href: '/how-to-prepare-your-home-for-a-house-sitter',
    },
  },
  {
    id: 'homeowner-living-space-prep',
    audience: 'homeowners',
    question: 'What living and kitchen space should I clear for a house sitter?',
    answer:
      'Make the sleeping area with fresh linens and set out two clean bath towels, free up one empty drawer and a small stretch of hanging closet space, clear one refrigerator and freezer shelf for groceries, and leave the kitchen sink and trash bin empty so a sitter can settle straight into caring for your pets.',
    link: {
      label: 'Living & Kitchen Prep',
      href: '/how-to-prepare-your-home-for-a-house-sitter#living-and-sleeping-spaces',
    },
  },
  {
    id: 'homeowner-pet-supplies-buffer',
    audience: 'homeowners',
    question: 'How much pet food and medication should I leave for a house sitter?',
    answer:
      'Keep enough kibble, wet food, treats, litter, poop bags, and prescription medications to cover your entire trip plus a 3- to 5-day buffer in case flights cancel or plans slip. Leave written dosing instructions, pill pockets or syringes, refill dates, and easy-to-find cleaning backups (enzyme spray and paper towels) in one obvious spot.',
    link: {
      label: 'Pet Supply Check',
      href: '/how-to-prepare-your-home-for-a-house-sitter#stock-pet-supplies',
    },
  },

  // Welcome Guide
  {
    id: 'homeowner-what-to-leave',
    audience: 'homeowners',
    question: 'What should I include in a welcome guide for my house sitter?',
    answer:
      'Skip a 30-page manual and focus on practical details needed at 7 a.m. or in an urgent moment: page-one emergency vet and neighbor contacts, exact meal portions and medication habits, leash triggers, Wi-Fi and smart-lock steps, trash pickup days, main water/breaker shut-offs, and neighborhood grocery or visitor notes.',
    link: {
      label: 'Welcome Guide Checklist',
      href: '/what-to-include-in-a-house-sitter-welcome-guide',
    },
  },
  {
    id: 'homeowner-when-to-send-welcome-guide',
    audience: 'homeowners',
    question: 'When should I share the welcome guide with my house sitter?',
    answer:
      'Send a digital version—via a shared Google Doc or TrustedHousesitters’ built-in Welcome Guide—two to three days before arrival so your sitter can read through routines, lock quirks, and medical steps while you are still easy to reach. Leaving a printed copy on the kitchen counter as backup covers everything at handover.',
    link: {
      label: 'Welcome Guide Checklist',
      href: '/what-to-include-in-a-house-sitter-welcome-guide',
    },
  },
  {
    id: 'homeowner-emergency-vet-auth',
    audience: 'homeowners',
    question: 'What emergency information belongs on page one of a welcome guide?',
    answer:
      'Put every critical contact on page one so nobody searches under stress: your phone and WhatsApp (noting any flight blackout windows), primary vet and nearest 24-hour ER clinic with a pre-authorized card or signed treatment note, a nearby friend or neighbor holding a spare key, and plumber/HVAC repair contacts.',
    link: {
      label: 'Page-One Safety Info',
      href: '/what-to-include-in-a-house-sitter-welcome-guide#emergency-contacts',
    },
  },

  // Interviewing & Vetting Sitters
  {
    id: 'homeowner-interview-questions',
    audience: 'homeowners',
    question: 'What questions should I ask before hiring a house sitter?',
    answer:
      'Ask targeted scenario questions instead of generic ones: request examples caring for a pet with your animal’s specific anxiety, reactivity, or medical needs; confirm what their daily workday looks like against alone-time limits; ask how they would handle a sudden vet visit or a one-day flight delay; and agree on daily update frequency.',
    link: {
      label: 'Sitter Interview Questions',
      href: '/questions-to-ask-before-hiring-a-house-sitter',
    },
  },
  {
    id: 'homeowner-green-red-flags',
    audience: 'homeowners',
    question: 'What are green flags and red flags when interviewing a house sitter?',
    answer:
      'Green flags include asking thoughtful follow-ups about your pet’s feeding routine, walk triggers, or vet clinic, answering clearly about work hours and travel timing, and replying promptly. Red flags include vague answers on availability, skipping pet-care questions to focus on local sightseeing, or pushing back on simple house boundaries.',
    link: {
      label: 'Green Flags vs. Red Flags',
      href: '/questions-to-ask-before-hiring-a-house-sitter#green-flags-red-flags',
    },
  },
  {
    id: 'homeowner-house-rules-boundaries',
    audience: 'homeowners',
    question: 'What house rules should I confirm before booking a sitter?',
    answer:
      'Align expectations in writing before confirming on overnight or daytime visitors, smoking, maximum daily hours pets can stay alone, off-limit bedrooms or workspaces, recurring service visits (cleaners, gardeners, pool techs), and full disclosure of every exterior or interior security camera on the property.',
    link: {
      label: 'Home Rules & Boundaries',
      href: '/questions-to-ask-before-hiring-a-house-sitter#home-respect-and-boundaries',
    },
  },

  // Exchange vs. Professional Sitting
  {
    id: 'homeowner-exchange-vs-pro',
    audience: 'homeowners',
    question: 'Should I use an exchange site or hire a professional house sitter?',
    answer:
      'Use an exchange platform like TrustedHousesitters when you want to avoid daily sitting rates on longer trips, your pets warm easily to new travelers, and your schedule can handle arrival overlap or slight flight flexibility. Hire a professional sitter when your dates are firm, pets are anxious or senior, or you prefer keeping home photos off public listings.',
    link: {
      label: 'Exchange vs. Professional Sitting',
      href: '/trusted-housesitters-exchange-vs-professional-house-sitting',
    },
  },
  {
    id: 'homeowner-exchange-cost',
    audience: 'homeowners',
    question: 'How does payment work on TrustedHousesitters compared to hiring privately?',
    answer:
      'On TrustedHousesitters, no money changes hands with the sitter; homeowners pay an annual membership plus a per-sit booking fee (waived on higher tiers) regardless of trip length, which saves dramatically on multi-week trips. With a private professional sitter, you skip annual memberships and pay a direct daily or per-stay service rate.',
    link: {
      label: 'Compare Costs & Models',
      href: '/trusted-housesitters-exchange-vs-professional-house-sitting#how-they-compare',
    },
  },
  {
    id: 'homeowner-when-professional-better',
    audience: 'homeowners',
    question: 'When is hiring a professional house sitter better than using an exchange?',
    answer:
      'Hiring privately makes more sense when your travel dates are completely fixed without buffer overlap, your pets are elderly, anxious, or on strict timed medications that benefit from a returning caregiver, or you prefer privacy instead of publishing home photos, neighborhood clues, and absence dates on a public listing.',
    link: {
      label: 'How to Choose',
      href: '/trusted-housesitters-exchange-vs-professional-house-sitting#which-option-fits-best',
    },
  },
];

export const MASTER_FAQS: FAQItem[] = [...SITTER_FAQS, ...HOMEOWNER_FAQS];

export const getFaqsByIds = (ids: string[]): FAQItem[] => {
  return ids.map((id) => MASTER_FAQS.find((f) => f.id === id)).filter(Boolean) as FAQItem[];
};
