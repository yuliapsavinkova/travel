import { type ContentDate, type FAQItem, REFERRALS, THS_PRICING, sits_completed } from '../types';
import { formatOrdinal } from '../utils/content';

export const faqMeta: { date: ContentDate; updatedDate?: ContentDate } = {
  date: 'November 23, 2026',
  updatedDate: 'December 1, 2026',
};

// House sitters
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
    answer: `Yes—even experienced sitters with ${Math.floor(sits_completed / 10) * 10}+ completed five-star stays still get declined regularly. A "no" usually comes down to a returning past sitter applying, a local match who can visit beforehand, or timing around the five-application pause rather than anything wrong with your profile. Send strong applications and move straight to the next listing without overthinking declines.`,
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
    answer: `At conservative hotel rates of roughly $100 per night, even the Basic membership ($${THS_PRICING.basic.price}/year + $${THS_PRICING.basic.bookingFee} per confirmed sit, or about $${THS_PRICING.basic.discounted} the first year with a ${REFERRALS.THS.ratePercent} invite discount) pays for itself in a single two-night weekend stay. Every confirmed sit after that first weekend is direct lodging savings, making the fee an easy break-even if you travel even occasionally.`,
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
      'Using $100 per night as an example lodging cost and roughly $200/year for membership, occasional travelers taking two 1-week trips save around $1,200/year, frequent travelers away 12 weeks save roughly $8,200/year, and full-time house sitters can replace $36,500+ in annual lodging expenses—plus utilities, internet, and household essentials.',
    link: {
      label: 'See Saving Scenarios',
      href: '/how-much-does-house-sitting-save',
    },
  },
  {
    id: 'travel-math-hidden-costs',
    audience: 'sitters',
    question: 'What are the hidden costs of house sitting?',
    answer: `House sitting eliminates nightly lodging rates, not everyday living or transit expenses. You still pay for flights, fuel, or rental cars between sits, occasional buffer hotel nights when sit dates leave gaps, groceries, your annual membership plus $${THS_PRICING.bookingFee} booking fees (unless on Premium), and the time spent applying and adapting to fixed pet schedules.`,
    link: {
      label: 'Getting Around & Costs',
      href: '/how-much-does-house-sitting-save#the-hidden-costs',
    },
  },
  {
    id: 'travel-math-compound',
    audience: 'sitters',
    question: 'Why do most people fail at house sitting?',
    answer:
      'Most newcomers quit early because they treat TrustedHousesitters like Airbnb—waiting for exact vacation dates in peak tourist spots and sending generic messages long after listings hit the five-application limit. Consistent sitters treat it as a trust system: polished pet-first profiles, instant alerts, flexible dates or locations, and starting with shorter sits to build five-star momentum.',
    link: {
      label: 'Rejection Factors You Can Control',
      href: '/why-trusted-housesitters-applications-get-rejected#factors-you-can-control',
    },
  },
  {
    id: 'membership-which-tier',
    audience: 'sitters',
    question: 'Which TrustedHousesitters membership level should I choose?',
    answer: `Match your plan to annual sit frequency and backup options: Basic ($${THS_PRICING.basic.price}/year + $${THS_PRICING.basic.bookingFee}/sit) fits 1–2 casual sits a year; Standard ($${THS_PRICING.standard.price}/year + $${THS_PRICING.standard.bookingFee}/sit) suits 3–${THS_PRICING.breakEvenRegular - 1} sits with third-party liability protection and a 24/7 vet line; Premium ($${THS_PRICING.premium.price}/year, $0 booking fees) wins once you complete ${THS_PRICING.breakEvenDiscounted}–${THS_PRICING.breakEvenRegular}+ sits per year or need sit-cancellation hotel coverage.`,
    link: {
      label: 'Membership Decision Guide',
      href: '/trusted-housesitters-membership-cost-levels#how-to-decide',
    },
  },
  {
    id: 'membership-basic-fees',
    audience: 'sitters',
    question: 'What are the per-sit booking fees for Basic and Standard?',
    answer: `Both Basic ($${THS_PRICING.basic.price}/year) and Standard ($${THS_PRICING.standard.price}/year) charge a $${THS_PRICING.bookingFee} booking fee each time a sit is confirmed, whereas Premium ($${THS_PRICING.premium.price}/year) charges zero per-sit fees. At regular pricing, Premium becomes cheaper than Standard starting on your ${formatOrdinal(THS_PRICING.breakEvenRegular)} confirmed sit in a year—or your ${formatOrdinal(THS_PRICING.breakEvenDiscounted)} sit if you join with a ${REFERRALS.THS.ratePercent} first-year discount.`,
    link: {
      label: 'Fee Structure & Breakeven',
      href: '/trusted-housesitters-membership-cost-levels#the-break-even-math',
    },
  },
  {
    id: 'ths-membership-discounts',
    audience: 'sitters',
    question: 'Are there discounts or free trials for new TrustedHousesitters members?',
    answer: `You can browse active listings for free to check destinations, though you need a paid plan to message owners or apply. Joining via an invite link gives new members ${REFERRALS.THS.ratePercent} off their first year—lowering regular rates to roughly $${THS_PRICING.basic.discounted} for Basic, $${THS_PRICING.standard.discounted} for Standard, and $${THS_PRICING.premium.discounted} for Premium.`,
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

  // Comparing Platforms & Models
  {
    id: 'ths-vs-other-platforms',
    audience: 'sitters',
    question: 'Which house sitting website has the most sits?',
    answer:
      'TrustedHousesitters has by far the largest volume of house sits worldwide, especially in major cities and popular travel destinations. That global supply makes it much easier to stay consistently booked with selective dates and locations compared to smaller platforms.',
    link: {
      label: 'Compare House Sitting Sites',
      href: '/trusted-housesitters-vs-other-house-sitting-websites#how-to-actually-decide',
    },
  },
  {
    id: 'nomador-vs-mindmyhouse',
    audience: 'sitters',
    question: 'When are alternatives like Nomador or MindMyHouse a better fit?',
    answer:
      'Nomador is strongest in Europe—particularly France—with a lower membership fee than TrustedHousesitters, while MindMyHouse, HouseSittersAmerica, and HouseCarers offer lower-cost, less competitive regional or niche listings. They work well as budget tests or regional supplements, though sparse listing volume makes them harder to rely on as a sole primary platform.',
    link: {
      label: 'Platform Breakdown',
      href: '/trusted-housesitters-vs-other-house-sitting-websites#nomador',
    },
  },
  {
    id: 'multi-platform-sitting',
    audience: 'sitters',
    question: 'Should I pay for multiple house sitting websites at once?',
    answer:
      'Additional annual memberships add up quickly, so paying for more than one site usually only makes sense if you travel full-time or focus heavily on a specific region such as Europe with Nomador. For most general travel across multiple regions, TrustedHousesitters alone provides enough volume to keep your calendar full.',
    link: {
      label: 'Multi-Platform Strategy',
      href: '/trusted-housesitters-vs-other-house-sitting-websites#multi-platform-strategy',
    },
  },
  {
    id: 'ths-vs-rover-difference',
    audience: 'sitters',
    question: 'What is the main difference between TrustedHousesitters and Rover?',
    answer:
      'TrustedHousesitters is an unpaid mutual exchange of pet care for longer stays and free lodging, whereas Rover is a transactional paid marketplace for short local gigs like drop-ins, walks, and overnight pet sitting. Comparing them misses that one solves travel housing while the other pays for pet care work.',
    link: {
      label: 'Exchange vs. Transaction',
      href: '/trusted-housesitters-vs-rover-comparison#exchange-vs-transaction',
    },
  },
  {
    id: 'who-should-choose-rover-vs-ths',
    audience: 'sitters',
    question: 'When should a sitter choose Rover instead of TrustedHousesitters?',
    answer:
      'Choose Rover if earning direct income and taking flexible, short local stays matters more than free travel accommodation—keeping in mind that Rover takes a platform fee, leaves taxes and liability to you, and comes with customer-style availability expectations. Choose TrustedHousesitters when free lodging on longer, planned stays fits your goals.',
    link: {
      label: 'Who Should Choose Which',
      href: '/trusted-housesitters-vs-rover-comparison#who-should-choose-rover',
    },
  },

  // Fast Applications & Alert Strategy
  {
    id: 'ai-application-not-generic',
    audience: 'sitters',
    question: 'How do I use AI for TrustedHousesitters applications without sounding robotic?',
    answer:
      'Save a clear base template in your own voice with fixed sections and personalization slots, then paste the full listing into your AI assistant to extract the owner’s name, pet names, special requirements, and your personal red flags. Always review and adjust the draft before sending so it stays accurate and genuinely specific to that home.',
    link: {
      label: 'Template & AI Prompt',
      href: '/trusted-housesitters-how-to-apply-for-competitive-sits-fast-using-ai#use-ai-to-fill-template',
    },
  },
  {
    id: 'when-not-to-use-speed-mode',
    audience: 'sitters',
    question: 'When should I slow down instead of using a fast application template?',
    answer:
      'Skip speed mode when a listing involves complex multi-pet households, special-needs pets with behavioral or medical routines, extended sits of 30 days or longer, or rural and unusual properties with extra upkeep. Those stays reward slower reading and deeper, more detailed questions.',
    link: {
      label: 'When Not to Rush',
      href: '/trusted-housesitters-how-to-apply-for-competitive-sits-fast-using-ai#when-not-to-use-speed-mode',
    },
  },
  {
    id: 'ths-heart-favorite-listings',
    audience: 'sitters',
    question: 'What happens when you heart or save a listing on TrustedHousesitters?',
    answer:
      'Clicking the heart or like button on an appealing listing—even when its current dates do not fit your schedule—saves that home to your favorites so TrustedHousesitters automatically sends you an alert the next time that homeowner posts new dates.',
    link: {
      label: 'Favorite Listings Trick',
      href: '/trusted-housesitters-how-to-set-up-alerts-and-filters#heart-favorite-listings',
    },
  },
  {
    id: 'ths-how-many-alerts',
    audience: 'sitters',
    question: 'How many saved alerts should I set up on TrustedHousesitters?',
    answer:
      'Start with two or three focused alerts that match sits you would genuinely accept—such as long-term cat sits or upcoming target states—plus temporary exact-date alerts only when filling short 1- to 5-day gaps. Flooding yourself with too many broad alerts causes notification fatigue so you start ignoring them.',
    link: {
      label: 'Keep Alerts Focused',
      href: '/trusted-housesitters-how-to-set-up-alerts-and-filters#dont-overdo-it',
    },
  },
  {
    id: 'ths-filter-criteria',
    audience: 'sitters',
    question: 'Which filters matter most when setting up TrustedHousesitters alerts?',
    answer:
      'Anchor your filters around practical constraints: location radius based on whether you have a car or need public transit, minimum stay length (including short gap-filler windows when needed), pet types you enjoy caring for, Wi-Fi reliability if you work remotely, and whether guest pets are allowed.',
    link: {
      label: 'Filter & Alert Examples',
      href: '/trusted-housesitters-how-to-set-up-alerts-and-filters#my-alert-strategy',
    },
  },

  // Perks & Owner Communication
  {
    id: 'house-sitting-hidden-perks',
    audience: 'sitters',
    question: 'What unexpected perks come with house sitting beyond free lodging?',
    answer:
      'Beyond a private home, sits frequently include stocked kitchen spices and coffee, bathroom essentials, streaming subscriptions, dedicated home-office desks, local restaurant tips, and sometimes extras like EV charging, bicycles, garden produce, or neighborhood pool and park passes.',
    link: {
      label: 'Common & Bonus Perks',
      href: '/hidden-perks-of-house-sitting#extra-perks-frequent-sitters',
    },
  },
  {
    id: 'house-sitting-utilities-savings',
    audience: 'sitters',
    question: 'Do house sitters pay for utilities or internet during a sit?',
    answer:
      'No—electricity, water, gas, and internet are all included while you care for the homeowner’s pets and property. Eliminating those monthly household bills alongside rent and hotel rates creates one of the largest ongoing savings for full-time sitters.',
    link: {
      label: 'Full-Time Utility Savings',
      href: '/hidden-perks-of-house-sitting#full-time-no-bills',
    },
  },
  {
    id: 'house-sitting-perks-expectations',
    audience: 'sitters',
    question: 'Should sitters expect homeowners to share food, cars, or gifts?',
    answer:
      'Never expect perks beyond what is written in the listing and welcome guide. Treat thoughtful extras like pantry access, welcome notes, or local gifts as bonuses, and never use food, vehicles, or household supplies unless the owner has explicitly invited you to.',
    link: {
      label: 'Setting Clear Expectations',
      href: '/hidden-perks-of-house-sitting#set-right-expectations',
    },
  },
  {
    id: 'how-often-update-homeowners',
    audience: 'sitters',
    question: 'How often should a house sitter update homeowners?',
    answer:
      'Confirm the owner’s preferred messaging channel and update cadence before arrival or at handover, then treat that as your baseline. Unless agreed otherwise on a very long stay, sending a concise daily update with photos keeps owners reassured even on quiet days.',
    link: {
      label: 'Set Cadence Before Arrival',
      href: '/how-to-update-homeowners-while-house-sitting#set-expectations-before-sit',
    },
  },
  {
    id: 'what-to-include-in-sitter-updates',
    audience: 'sitters',
    question: 'What should I include—and avoid—in daily pet sitting updates?',
    answer:
      'Include clear confirmation of meals, walks, medications, mood, and one or two photos or a short clip, adding a quick detail about the pet’s personality when natural. Avoid vague phrases like "nothing to report" or "seemed weird," and share real home or pet issues promptly with clear timing and context.',
    link: {
      label: 'Update Essentials & Examples',
      href: '/how-to-update-homeowners-while-house-sitting#what-to-include-in-updates',
    },
  },
  {
    id: 'how-to-handle-issues-or-quiet-days',
    audience: 'sitters',
    question: 'What if an owner stops replying or something breaks during a sit?',
    answer:
      'If an owner gets quiet while traveling, keep sending scheduled updates at your agreed cadence—short notes confirming routines are normal still matter—and maintain a clear message trail. If something breaks or malfunctions in the home, report it early rather than leaving it as a surprise on their return.',
    link: {
      label: 'Handling Quiet Days & Issues',
      href: '/how-to-update-homeowners-while-house-sitting#handling-common-situations',
    },
  },
];

// Homeowners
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
      href: '/how-to-prepare-your-home-for-a-house-sitter#clean-and-ready',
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
