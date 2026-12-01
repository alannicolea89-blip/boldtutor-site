/**
 * ─────────────────────────────────────────────────────────────────────────────
 * PRICING COPY
 * ─────────────────────────────────────────────────────────────────────────────
 * Single source of truth for the wording that has to read identically on every
 * page: how in-person sessions are priced, the family / longer-session
 * discount, and the booking & cancellation policy.
 *
 * Online rates stay inline on each page (they differ per subject and year
 * level). In-person sessions are quoted individually, so the explanation
 * lives here and is rendered through:
 *   → src/components/InPersonQuote.astro      (the explainer card, id="in-person")
 *   → src/components/InPersonBadge.astro      (the short price-strip badge)
 *   → src/components/DiscountCallout.astro
 *   → src/components/CancellationPolicy.astro
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const pricing = {
  inPerson: {
    /** Short form for price strips and table rows. */
    badge: 'In-person: by quote',
    minimum: '90-minute minimum',

    /** One-line rationale shown wherever the badge appears. */
    shortNote:
      'In-person sessions across Sydney are quoted individually with a 90-minute minimum, because travel, subject, year group, and timeslot all change what a visit costs.',

    heading: 'In-person sessions are quoted individually',
    intro:
      'Online rates are fixed and published for every subject and year level. In-person sessions across Sydney are quoted individually and booked for a minimum of 90 minutes, which covers the travel involved and leaves enough time to finish a full draft or a timed response in one sitting.',
    reasonsIntro: 'A single Sydney-wide hourly rate would be misleading, because four things genuinely change the cost of a visit:',
    reasons: [
      {
        label: 'Travel',
        text: 'Sydney is wide, and in-person days are tied to where I already am: Mortdale on Tuesday and Wednesday, Chippendale on Thursday, and the Greater Liverpool area on Monday, Friday, Saturday and Sunday. Travel to your suburb is priced into the quote.',
      },
      {
        label: 'Subject',
        text: 'Specialist work such as Society and Culture PIP support, English Extension, and university humanities carries more preparation and marking than general high school English.',
      },
      {
        label: 'Year group',
        text: 'Primary (Years 3 to 6), Years 7 to 10, and Years 11 to 12 are quoted separately, because the assessment load and the preparation behind each session increase with the year group.',
      },
      {
        label: 'Timeslot',
        text: 'Weekday afternoons and weekends are the most requested slots and the most limited, so the quote reflects the time you need rather than an average.',
      },
    ],
    outro:
      'Message us on WhatsApp with your suburb, subject, year group, and preferred times. You receive a fixed rate before anything is booked, and there are no lock-in term deposits.',
  },

  discount: {
    heading: 'Discounts for families and longer sessions',
    body: 'Households with two or more students receive a discounted rate that applies across different year levels and subjects. Longer sessions also attract a discount, whether you have one student or several, and this is already built into every in-person quote. Message us on WhatsApp and we will tailor a rate for you.',
  },

  cancellation: {
    heading: 'Booking & cancellation policy',
    paragraphs: [
      "Please give at least 3 hours' notice to cancel or reschedule a session. Cancellations made with 3 hours' notice or more are not charged.",
      "Sessions cancelled with less than 3 hours' notice, or missed without notice, are charged in full at the agreed session rate. This reflects the time reserved for you and, for in-person sessions, the travel already committed to your location.",
      'In-person sessions are booked for a minimum of 90 minutes at a rate quoted before the first session. There are no lock-in term deposits, so you pay only for the sessions you book.',
    ],
  },
} as const;

export type Pricing = typeof pricing;
