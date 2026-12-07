export type Lang = 'en' | 'hu' | 'sk';

/** every language the site is published in, in switcher order */
export const LANGS: readonly Lang[] = ['en', 'hu', 'sk'];
export type L10n = Record<Lang, string>;
