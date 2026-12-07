/**
 * ─────────────────────────────────────────────────────────────────────────────
 * CONTACT LINKS
 * ─────────────────────────────────────────────────────────────────────────────
 * Every WhatsApp, SMS and phone link on the site is built here so the number
 * lives in one place (src/data/client.ts) and so enquiries arrive already
 * saying what they are about.
 *
 * The `subject` is woven into a normal sentence rather than tagged on as a
 * source code: people read the prefilled message before sending it, and a
 * sentence that sounds like something they would write survives, while
 * "[ref: subjects/english-advanced]" gets deleted.
 * ─────────────────────────────────────────────────────────────────────────────
 */
import { client } from '../data/client';

/** Digits only, as wa.me requires: 61416419270 */
const waNumber = client.phoneForTel.replace(/\D/g, '');

function message(subject: string): string {
  return `Hi Alan, I am enquiring about ${subject}.`;
}

/**
 * WhatsApp deep link. Pass what the visitor is looking at, lower case and
 * without a trailing full stop: whatsappUrl('HSC English Advanced tutoring').
 */
export function whatsappUrl(subject?: string): string {
  const base = `https://wa.me/${waNumber}`;
  return subject ? `${base}?text=${encodeURIComponent(message(subject))}` : base;
}

/**
 * SMS link, for the fifth of enquirers who text rather than use WhatsApp.
 * The `?&body=` form is the one both iOS and Android accept.
 */
export function smsUrl(subject?: string): string {
  const base = `sms:${client.phoneForTel}`;
  return subject ? `${base}?&body=${encodeURIComponent(message(subject))}` : base;
}

/** Phone link. */
export function telUrl(): string {
  return `tel:${client.phoneForTel}`;
}
