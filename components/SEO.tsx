import React from 'react';
import { Helmet } from 'react-helmet-async';

export const SITE_URL = 'https://hyperlandhq.com';

/** Link preview image. Always a 1200x630 opaque PNG under 300 KB; apps reject or crop anything else. */
interface ShareImage {
  path: string;
  alt: string;
}

// Apps cache previews by image URL, so give a redesigned image a new filename.
const DEFAULT_SHARE_IMAGE: ShareImage = {
  path: '/images/og-hyperlandhq.png',
  alt: 'HyperlandHQ: We build standout software products and help you ship yours',
};

interface SEOProps {
  title: string;
  description: string;
  path: string;
  image?: ShareImage;
  type?: 'website' | 'article' | 'product';
  jsonLd?: object | object[];
  noindex?: boolean;
}

export const SEO: React.FC<SEOProps> = ({
  title,
  description,
  path,
  image = DEFAULT_SHARE_IMAGE,
  type = 'website',
  jsonLd,
  noindex = false,
}) => {
  // Netlify serves every page at a trailing slash and redirects the bare path.
  const url = `${SITE_URL}${path.replace(/\/?$/, '/')}`;
  const imageUrl = `${SITE_URL}${image.path}`;
  const jsonLdList = jsonLd ? (Array.isArray(jsonLd) ? jsonLd : [jsonLd]) : [];

  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}

      <meta property="og:type" content={type} />
      <meta property="og:site_name" content="HyperlandHQ" />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:locale" content="en_US" />
      <meta property="og:image" content={imageUrl} />
      <meta property="og:image:type" content="image/png" />
      <meta property="og:image:width" content="1200" />
      <meta property="og:image:height" content="630" />
      <meta property="og:image:alt" content={image.alt} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
      <meta name="twitter:image:alt" content={image.alt} />

      {jsonLdList.map((entry, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(entry)}
        </script>
      ))}
    </Helmet>
  );
};
