import { createElement, lazy, useState } from 'react';
import type { ComponentType } from 'react';
import { stripLang } from '../i18n/paths';
import { parseArticlePath, parseListPath } from '../lib/routes';

/**
 * React.lazy with a preload(): once preloaded, the page renders straight away
 * instead of suspending for a frame — a page transition can then capture the real
 * page rather than the loading placeholder.
 */
function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  let Loaded: ComponentType | null = null;
  let pending: Promise<void> | null = null;
  const preload = () =>
    (pending ??= load().then((m) => {
      Loaded = m.default;
    }));
  const Lazy = lazy(() => preload().then(() => ({ default: Loaded as ComponentType })));
  function Page() {
    // fixed per mount, so a later preload doesn't swap the component type under React
    const [C] = useState<ComponentType>(() => Loaded ?? Lazy);
    return createElement(C);
  }
  return Object.assign(Page, { preload });
}

// the news front page and the portfolio
export const NewsHomePage = lazyPage(() => import('./NewsHome'));
export const HomePage = lazyPage(() => import('./Home'));
// the case-study pages
export const ProjectDetailPage = lazyPage(() => import('./ProjectDetail'));
// the rubric pages and the archive, an article, and the search
export const ArticlesPage = lazyPage(() => import('./Articles'));
export const ArticlePage = lazyPage(() => import('./Article'));
export const SearchPage = lazyPage(() => import('./Search'));
// the IT job listings
export const JobsPage = lazyPage(() => import('./Jobs'));
// the interview simulator and its question sets
export const InterviewPage = lazyPage(() => import('./Interview'));
export const InterviewTrackPage = lazyPage(() => import('./InterviewTrack'));
// the CV maker, its templates and guide
export const CvMakerPage = lazyPage(() => import('./CvMaker'));
// the full-stack course
export const CoursePage = lazyPage(() => import('./Course'));
export const CourseLessonPage = lazyPage(() => import('./CourseLesson'));
// the before/after modernization showcase
export const ModernizationPage = lazyPage(() => import('./Modernization'));
// the landing page showcase: the gallery and the full-screen stage (each landing page is its own chunk)
export const LandingPagesPage = lazyPage(() => import('./LandingPages'));
export const LandingStagePage = lazyPage(() => import('./LandingStage'));

// the free website check and the industry pages
export const WebsiteCheckPage = lazyPage(() => import('./WebsiteCheck'));
export const IndustryPage = lazyPage(() => import('./Industry'));

// the 3D configurators
export const GarageDesignerPage = lazyPage(() => import('./GarageDesigner'));
export const ShirtDesignerPage = lazyPage(() => import('./ShirtDesigner'));
export const CameraStudyPage = lazyPage(() => import('./CameraStudy'));
// the effects gallery (each effect is its own chunk)
export const EffectsPage = lazyPage(() => import('./Effects'));

/** preloaders for the interactive projects, by `labs` id */
export const labPreload: Record<string, () => Promise<void>> = {
  interview: InterviewPage.preload,
  cv: CvMakerPage.preload,
  course: CoursePage.preload,
  modernization: ModernizationPage.preload,
  landing: LandingPagesPage.preload,
  garage: GarageDesignerPage.preload,
  shirt: ShirtDesignerPage.preload,
  camera: CameraStudyPage.preload,
};

type Page = { preload: () => Promise<void> };

/** the page component of an address, by the first part of its path, and its source file in src/pages */
const BY_PREFIX: [RegExp, Page, string][] = [
  [/^\/$/, NewsHomePage, 'NewsHome'],
  [/^\/portfolio\b/, HomePage, 'Home'],
  [/^\/search\b/, SearchPage, 'Search'],
  [/^\/jobs\b/, JobsPage, 'Jobs'],
  [/^\/project\//, ProjectDetailPage, 'ProjectDetail'],
  [/^\/interview\/[^/]+/, InterviewTrackPage, 'InterviewTrack'],
  [/^\/interview\b/, InterviewPage, 'Interview'],
  [/^\/cv-maker\b/, CvMakerPage, 'CvMaker'],
  [/^\/course\/[^/]+/, CourseLessonPage, 'CourseLesson'],
  [/^\/course\b/, CoursePage, 'Course'],
  [/^\/modernization\b/, ModernizationPage, 'Modernization'],
  [/^\/landing-pages\/[^/]+/, LandingStagePage, 'LandingStage'],
  [/^\/landing-pages\b/, LandingPagesPage, 'LandingPages'],
  [/^\/website-check\b/, WebsiteCheckPage, 'WebsiteCheck'],
  [/^\/industries\b/, IndustryPage, 'Industry'],
  [/^\/garage-designer\b/, GarageDesignerPage, 'GarageDesigner'],
  [/^\/shirt-designer\b/, ShirtDesignerPage, 'ShirtDesigner'],
  [/^\/camera-study\b/, CameraStudyPage, 'CameraStudy'],
  [/^\/effects\b/, EffectsPage, 'Effects'],
];

function routeOf(url: string): [Page, string] | null {
  const bare = stripLang(url.split(/[?#]/)[0]);
  if (parseListPath(bare)) return [ArticlesPage, 'Articles'];
  if (parseArticlePath(bare)) return [ArticlePage, 'Article'];
  const hit = BY_PREFIX.find(([re]) => re.test(bare));
  return hit ? [hit[1], hit[2]] : null;
}

/**
 * Loads the code of the page at an address (with or without the /hu, /sk prefix).
 * The browser calls it before hydrating, so the prerendered page is picked up at once.
 */
export function preloadRoute(url: string): Promise<void> {
  return routeOf(url)?.[0].preload() ?? Promise.resolve();
}

/** the source file of the page at an address (src/pages/Article.tsx), for the prerenderer's preload links */
export const routeFile = (url: string) => {
  const r = routeOf(url);
  return r ? `src/pages/${r[1]}.tsx` : null;
};
