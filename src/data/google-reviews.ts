/**
 * Curated Google reviews for the marketing site.
 * Rating/count snapshot from Google Maps — refresh when reviewing the listing.
 * Source: https://www.google.com/maps/place/Rayenna+Energy+Private+Limited
 *
 * Home shows 5 at a time, chosen at random on each page load from this pool.
 * Star-only Google ratings (no written quote) are omitted from the carousel.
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
export const GOOGLE_REVIEW_COUNT = 23;

/** How many review cards to show in the Home carousel. */
export const GOOGLE_REVIEWS_DISPLAY_COUNT = 5;

export const GOOGLE_REVIEWS: GoogleReview[] = [
  {
    author: 'Aparna C S',
    initials: 'AC',
    rating: 5,
    relativeDate: '3 days ago',
    quote:
      'Choosing Rayenna Energy for our solar project was a wonderful experience. From the initial site inspection and system design to installation and commissioning, everything was handled with professionalism and attention to detail. The team provided proper guidance, quality components, and excellent technical support. Their transparent approach and dedication to customer satisfaction made the entire process smooth and hassle-free. I would definitely recommend Rayenna Energy to anyone looking for a reliable solar energy partner.',
  },
  {
    author: 'Ahamed Unni',
    initials: 'AU',
    rating: 5,
    relativeDate: 'a week ago',
    quote:
      "I was thoroughly impressed with Rayenna's quality of work, professionalism and the support they provided throughout the project. The team was extremely helpful at every stage. The quality of the structure, the provisions they made for easy maintenance and the quality of the materials used were all top class. I am very happy with their work and will definitely recommend them.",
  },
  {
    author: 'Flaron Shafeeq',
    initials: 'FS',
    rating: 5,
    relativeDate: 'a week ago',
    quote:
      'As an NRI working in the Middle East, I needed a trustworthy and credible partner for the solar project at my paternal home in Kollam, and the Rayenna team was exactly that. They handled the project end to end and were with me throughout the journey. It was completed on time and very efficiently. They were also extremely cost-competitive and flexible. Overall, I am very happy with their work.',
  },
  {
    author: 'Mahima Reghunath',
    initials: 'MR',
    rating: 5,
    relativeDate: '2 months ago',
    quote:
      'Excellent service and a very good experience overall. The team was professional, friendly, and responsive throughout the entire process. They explained everything clearly, completed the installation efficiently, and made sure all our queries were addressed. Really happy with the quality of work and after-sales support. The service was smooth, reliable, and hassle-free. Highly recommended.',
  },
  {
    author: 'Sinto Thomas',
    initials: 'ST',
    rating: 5,
    relativeDate: 'a month ago',
    quote:
      'Excellent experience with Rayenna Energy for our solar installation! The team was professional, responsive, and completed the installation efficiently. The quality of work and overall service were very good. Highly recommended for anyone planning to install a solar power system!',
  },
  {
    author: 'Snoby Babu',
    initials: 'SB',
    rating: 5,
    relativeDate: '6 months ago',
    quote:
      'Had an excellent experience with Rayenna Solar. From the very beginning, their team provided a clear and detailed briefing on the plans, installation steps, and approval process. They guided me through each stage with professionalism and transparency, making the entire journey smooth and stress-free. The installation itself was carried out with precision and efficiency, and the final setup exceeded my expectations. Their dedication and expertise truly stood out, and I’m very happy with the solar system they installed for my home. Highly recommend them!',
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
  {
    author: 'Angelo Thomas',
    initials: 'AT',
    rating: 5,
    relativeDate: '6 months ago',
    quote: 'Good service & support',
  },
  {
    author: 'Babu Joseph',
    initials: 'BJ',
    rating: 5,
    relativeDate: '5 months ago',
    quote: 'Highly recommended!!',
  },
  {
    author: 'Nisha Narendran',
    initials: 'NN',
    rating: 5,
    relativeDate: '6 months ago',
    quote: 'Amazing',
  },
  {
    author: 'Arjun Arju',
    initials: 'AA',
    rating: 5,
    relativeDate: 'a year ago',
    quote: 'I Highly recommended this business',
  },
];
