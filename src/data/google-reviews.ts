/**
 * Curated Google reviews for the marketing site (Phase 1).
 * Rating/count snapshot from Google Maps — refresh when reviewing the listing.
 * Source: https://www.google.com/maps/place/Rayenna+Energy+Private+Limited
 */
export type GoogleReview = {
  author: string;
  initials: string;
  rating: 5 | 4 | 3 | 2 | 1;
  relativeDate: string;
  quote: string;
};

export const GOOGLE_MAPS_REVIEWS_URL =
  'https://www.google.com/maps/place/Rayenna+Energy+Private+Limited/@9.9582784,76.3182523,17z/data=!4m8!3m7!1s0x3b08730fe2f262fd:0xfe3741e3a2de18d8!8m2!3d9.9582784!4d76.3182523!9m1!1b1!16s%2Fg%2F11wmyllt0y';

/** Snapshot from Google Business Profile listing (Dec 2026). */
export const GOOGLE_RATING = 5.0;
export const GOOGLE_REVIEW_COUNT = 22;

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: 'Sinto Thomas',
    initials: 'ST',
    rating: 5,
    relativeDate: 'a month ago',
    quote:
      'Excellent experience with Rayenna Energy for our solar installation! The team was professional, responsive, and completed the installation efficiently. The quality of work and overall service were very good. Highly recommended for anyone planning to install a solar power system!',
  },
  {
    author: 'Mahima Reghunath',
    initials: 'MR',
    rating: 5,
    relativeDate: '2 months ago',
    quote:
      'Excellent service and a very good experience overall. The team was professional, friendly and responsive throughout. They explained everything clearly, completed the installation efficiently and answered all our queries. Really happy with the quality of work and after-sales support. Highly recommended.',
  },
  {
    author: 'Snoby Babu',
    initials: 'SB',
    rating: 5,
    relativeDate: '5 months ago',
    quote:
      'Had an excellent experience with Rayenna Solar. From the very beginning, their team provided a clear and detailed briefing on the plans, installation steps, and approval process. They guided me through each stage with professionalism and transparency. The final setup exceeded my expectations. Highly recommend!',
  },
  {
    author: 'Arun Balakrishnan',
    initials: 'AB',
    rating: 5,
    relativeDate: '6 months ago',
    quote:
      'The technical and implementation teams were very helpful and knowledgeable. I switched my kitchen stoves from LPG to induction, saving significantly — not just on electricity charges but on LPG consumption too.',
  },
  {
    author: 'kiran p.g',
    initials: 'KG',
    rating: 5,
    relativeDate: 'a month ago',
    quote: 'Professional and friendly staff.',
  },
];
