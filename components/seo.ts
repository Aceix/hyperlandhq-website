export const SITE_URL = 'https://hyperlandhq.com';

/** Link preview image. Always a 1200x630 opaque PNG under 300 KB; apps reject or crop anything else. */
export interface ShareImage {
  path: string;
  alt: string;
}

// Apps cache previews by image URL, so give a redesigned image a new filename.
export const DEFAULT_SHARE_IMAGE: ShareImage = {
  path: '/images/og-hyperlandhq.png',
  alt: 'HyperlandHQ: We build standout software products and help you ship yours',
};
