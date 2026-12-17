import type { Work } from "./works";

/**
 * Scheduling page for the "Book a ... Call" buttons, e.g. "https://cal.com/...".
 * While empty, they lead to the contact form.
 */
const BOOKING_URL = "";

export const bookingLink: Omit<Work["link"], "label"> = BOOKING_URL ? { href: BOOKING_URL } : { to: "/contact#form" };

export const SITE_DESCRIPTION =
  "HyperlandHQ is a product-focused software studio and consultancy. We build original digital products and partner with founders to design, engineer, and scale custom web and mobile apps.";
