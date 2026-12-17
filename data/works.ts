/**
 * Everything HyperlandHQ has shipped, in display order. Feeds the Works ring
 * on the homepage.
 *
 * To add a product: put a screenshot in public/images (WebP, about 1600px wide)
 * and add an entry here. Ring size, scroll length and the counter follow from
 * the list. Keep "Your product" last.
 */
export interface Work {
  name: string;
  sector: string;
  engagement: string;
  description: string;
  /** Internal route (`to`) or external URL (`href`). */
  link: { label: string; to?: string; href?: string };
  /** Follow the link as soon as the print is clicked, skipping the project view. Needs `link.to`. */
  direct?: boolean;
  /** Leave out to hang a plain brand-green card with the name on it. */
  image?: string;
  /** Print size on the ring, in px of a 1440x900 screen. Default 420x300. */
  print?: { width: number; height: number };
  /** Which part of the image survives cropping, 0..1 on each axis. Default centre. */
  focus?: { x: number; y: number };
}

export const works: Work[] = [
  {
    name: "Caselify",
    sector: "Legal tech",
    engagement: "Product & platform",
    description:
      "Modern case management software built for legal practitioners and justice systems. Streamlines filings, workflows, and client records so legal teams spend less time on paperwork and more time on cases.",
    link: { label: "Visit Caselify", href: "https://caselify.com/" },
    image: "/images/caselify.webp",
    print: { width: 464, height: 330 },
  },
  {
    name: "VendorDigit",
    sector: "Commerce",
    engagement: "MVP to launch",
    description:
      "Straightforward inventory, pricing, and stock management for small retail teams. Built to cut out spreadsheet chaos so business owners can focus on what sells.",
    link: { label: "Visit VendorDigit", href: "https://vendordigit.com/" },
    image: "/images/vendordigit.webp",
    print: { width: 464, height: 332 },
  },
  {
    name: "CaptionHype",
    sector: "Social media",
    engagement: "Design & build",
    description:
      "A fast, purpose-built content tool for social media teams and creators. Enhance photos and generate ready-to-post captions in seconds.",
    link: { label: "Visit CaptionHype", to: "/works/caption-hype" },
    image: "/images/captionhype/hero.webp",
    print: { width: 400, height: 400 },
  },
  {
    name: "Jotta Note",
    sector: "Productivity",
    engagement: "Design & build",
    description:
      "A browser extension for capturing thoughts in the moment. Rich text, no sign-up, and nothing in the way.",
    link: {
      label: "Chrome Web Store",
      href: "https://chromewebstore.google.com/detail/jlfafdancjekjfhmajfggchmpbgolefk?utm_source=item-share-cb",
    },
    image: "/images/jotta-note.webp",
    print: { width: 320, height: 404 },
    focus: { x: 1, y: 0.5 },
  },
  {
    name: "CareFusion",
    sector: "Health tech",
    engagement: "Product design",
    description: "A healthcare service assistant that links patient records to the practitioners who need them.",
    link: { label: "Visit website", href: "https://carefusion.health/" },
    image: "/images/carefusion.webp",
    print: { width: 470, height: 316 },
    focus: { x: 0.45, y: 0 },
  },
  {
    name: "Your product",
    sector: "Next in line",
    engagement: "Let's talk",
    description:
      "Have a product to launch—or an existing platform that needs senior technical direction? Let's map out the smartest path from concept to launch.",
    link: { label: "Start a Conversation", to: "/contact#form" },
    direct: true,
    print: { width: 320, height: 420 },
  },
];
