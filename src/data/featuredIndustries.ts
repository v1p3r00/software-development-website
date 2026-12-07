import type { L10n } from './lang';

/** The six industries linked from the footer and the check pages. Kept apart from
 *  the full industry data so that the footer does not pull it into every page. */
export const featuredIndustries: { slug: string; nav: L10n }[] = [
  { slug: 'dentists', nav: { en: 'Dentists & clinics', hu: 'Fogorvosok és klinikák', sk: 'Zubári a kliniky' } },
  { slug: 'restaurants', nav: { en: 'Restaurants & cafés', hu: 'Éttermek és kávézók', sk: 'Reštaurácie a kaviarne' } },
  { slug: 'hotels', nav: { en: 'Hotels & guesthouses', hu: 'Szállodák és panziók', sk: 'Hotely a penzióny' } },
  { slug: 'webshops', nav: { en: 'Webshops', hu: 'Webshopok', sk: 'E-shopy' } },
  { slug: 'law-firms', nav: { en: 'Law firms', hu: 'Ügyvédi irodák', sk: 'Advokátske kancelárie' } },
  { slug: 'ai-startups', nav: { en: 'AI startups & SaaS', hu: 'MI-startupok és SaaS', sk: 'AI startupy a SaaS' } },
];
