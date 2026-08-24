// Image paths, kept separate from copy so a new coach's photos can be dropped
// in without touching content.ts. Arrays line up by index with content.ts.

export const media = {
  coach: {
    hero: "/images/coach/coach-hero.jpg",
    about: "/images/coach/coach-about-new.jpg",
  },
  programs: [
    "/images/programs/program-personal-training.jpg",
    "/images/programs/program-online-coaching.jpg",
    "/images/programs/program-transformation.jpg",
  ],
  transformations: [
    {
      before: "/images/transformations/client-01-before.jpg",
      after: "/images/transformations/client-01-after.jpg",
    },
    {
      before: "/images/transformations/client-02-before.jpg",
      after: "/images/transformations/client-02-after.jpg",
    },
    {
      before: "/images/transformations/client-03-before.jpg",
      after: "/images/transformations/client-03-after.jpg",
    },
  ],
  testimonials: [
    "/images/testimonials/testimonial-01.jpg",
    "/images/testimonials/testimonial-02.jpg",
    "/images/testimonials/testimonial-03.jpg",
  ],
  ogImage: "/images/og/og-image.jpg",
} as const;
