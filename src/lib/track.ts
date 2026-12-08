/**
 * Conversion events: contact button clicks, form start and success, and the
 * steps from an article to a service, a case study or an enquiry.
 *
 * The site's only analytics today is Cloudflare Web Analytics, which counts page
 * views and has no API for custom events. So each event is pushed to
 * `window.dataLayer` (read by Google Tag Manager, GA4 and most tag managers) and
 * sent as a `dm:track` DOM event, which any future tool can listen to. Nothing is
 * recorded until such a tool is added.
 *
 * Never pass form contents (name, email, message, phone) in `props`: only ids such
 * as a section, an article slug or a service.
 */
export type TrackEvent =
  | 'contact_cta_click'
  | 'contact_form_start'
  | 'contact_form_success'
  | 'contact_form_error'
  | 'article_to_service'
  | 'article_to_case_study'
  | 'article_to_demo'
  | 'article_contact_click'
  | 'article_lead'
  | 'job_click'
  | 'jobs_hire_click'
  | 'facebook_follow_click'
  | 'youtube_click';

type Props = Record<string, string | number | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
  }
}

export function track(event: TrackEvent, props: Props = {}) {
  if (typeof window === 'undefined') return;
  const detail = { event, ...props };
  try {
    (window.dataLayer ??= []).push(detail);
    window.dispatchEvent(new CustomEvent('dm:track', { detail }));
  } catch {
    /* analytics must never break the page */
  }
  if (import.meta.env.DEV) console.debug('[track]', detail);
}

/* ---------- where an enquiry came from ---------- */

/**
 * When a reader clicks "write to me about this" at the end of an article, the article
 * and its topic are remembered for this browser tab, so the contact form can show the
 * topic and the success event can say the lead came from an article.
 */
const ORIGIN_KEY = 'dm.contact.origin';

export interface ContactOrigin {
  slug: string;
  title: string;
  topic: string;
}

export function setContactOrigin(origin: ContactOrigin | null) {
  try {
    if (origin) window.sessionStorage.setItem(ORIGIN_KEY, JSON.stringify(origin));
    else window.sessionStorage.removeItem(ORIGIN_KEY);
  } catch {
    /* private mode: the form simply shows no topic */
  }
  window.dispatchEvent(new CustomEvent('dm:contact-origin'));
}

export function getContactOrigin(): ContactOrigin | null {
  try {
    const raw = window.sessionStorage.getItem(ORIGIN_KEY);
    return raw ? (JSON.parse(raw) as ContactOrigin) : null;
  } catch {
    return null;
  }
}
