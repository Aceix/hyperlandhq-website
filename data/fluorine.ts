/**
 * Project Fluorine archive — pro-bono prototypes and proofs of concept built
 * by HyperlandHQ for selected individuals and businesses.
 *
 * To add a completed build: append a new entry below with the next compound
 * code (`F-02`, `F-03`, ...). Screenshots are optional; when provided, place a
 * WebP image in `public/images/fluorine/` and reference it via `image`.
 */
export const FLUORINE_ANNOUNCEMENT_URL =
  'https://x.com/HyperlandHQ/status/2136878415231721760';

export const FLUORINE_REQUEST_LINK = '/contact?project=fluorine#form';

/** Shared value between `pages/Contact.vue` and query-param pre-selection. */
export const FLUORINE_SERVICE_VALUE = 'Project Fluorine';

export type FluorineRecipient = 'Individual' | 'Business' | 'Community';

export interface FluorineProject {
  /** Periodic-inspired build code, e.g. `F-01`. */
  code: string;
  name: string;
  recipient: string;
  recipientType: FluorineRecipient;
  kind: string;
  summary: string;
  liveUrl: string;
  postUrl?: string;
  image?: string;
  shipped?: string;
}

export const fluorineProjects: FluorineProject[] = [
  {
    code: 'F-01',
    name: 'PapesV',
    recipient: 'PapesV — Upcoming Artiste',
    recipientType: 'Individual',
    kind: 'Website Prototype',
    summary:
      'A dedicated artist website prototype built for upcoming artiste PapesV—giving listeners and collaborators one focused home for music, identity, and updates.',
    liveUrl: 'https://fluorine-papesv.netlify.app/',
    shipped: '2026',
  },
];
