/**
 * Central coach/brand configuration.
 * To reuse this template for a different coach, edit the values below —
 * most of the site (nav, hero, footer, contact links) reads from here.
 */

export const coachConfig = {
  name: "Nat Srisawat",
  displayName: "Coach Nat",
  brandName: "COACH NAT",
  brandNameTh: "โค้ชนัท",
  certification: "NASM Certified Personal Trainer (CPT)",
  experienceYears: "7+",
  clientsCoached: "200+",
  location: "Bangkok, Thailand",

  // Social / contact — swap these for the real coach's details
  instagram: "https://instagram.com/coachnat.fit",
  instagramHandle: "@coachnat.fit",
  line: "https://line.me/ti/p/~coachnat",
  lineId: "@coachnat",
  whatsapp: "https://wa.me/66800000000",
  email: "hello@coachnat.com",
  phone: "+66 80-000-0000",

  // Primary conversion link — point this at a booking tool, LINE, or the on-page contact form
  consultationUrl: "#contact",

  siteUrl: "https://coachnat-template.vercel.app",
} as const;

export type CoachConfig = typeof coachConfig;
