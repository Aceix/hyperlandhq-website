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
    name: "CaptionHype",
    sector: "Social media",
    engagement: "Design & build",
    description:
      "The purpose-built design platform for every social media person. Generate captions and enhance photos in seconds.",
    link: { label: "See CaptionHype", to: "/works/caption-hype" },
    image: "/images/captionhype/hero.webp",
    print: { width: 400, height: 400 },
  },
  {
    name: "Caselify",
    sector: "Legal tech",
    engagement: "Product & platform",
    description:
      "Integrated case management platform for legal practitioners and justice systems. Reimagined for modern efficiency.",
    link: { label: "Visit website", href: "https://caselify.com/" },
    image: "/images/caselify.webp",
    print: { width: 464, height: 330 },
  },
  {
    name: "EazySales",
    sector: "Commerce",
    engagement: "MVP to launch",
    description: "Simple tool for managing products, prices, and stock levels for small teams. Focus on what sells.",
    link: { label: "Visit website", href: "https://eazysales.online/" },
    image: "/images/eazysales.webp",
    print: { width: 440, height: 372 },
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
    description: "Your vision, engineered. We partner with founders to build the next category-defining product.",
    link: { label: "Get started", to: "/contact#form" },
    direct: true,
    print: { width: 320, height: 420 },
  },
];
