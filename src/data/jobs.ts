import data from './jobs/jobs.json';

/**
 * IT job listings, collected every morning by scripts/jobs/fetch-jobs.mjs from the
 * public job-board APIs of company career pages and from Remotive. We keep only
 * the title, company, place and the link to the original job page.
 */
export type JobCountry = 'HU' | 'SK' | 'REMOTE';
export type JobCat = 'frontend' | 'backend' | 'fullstack' | 'mobile' | 'devops' | 'data' | 'qa' | 'security' | 'design' | 'lead' | 'dev' | 'other';

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  country: JobCountry;
  remote: boolean;
  cat: JobCat;
  /** the job's own page, where people apply */
  url: string;
  source: string;
  /** a board whose terms ask for a credit ("via Remotive") */
  via?: string;
  /** when the company published it (YYYY-MM-DD), if the source says */
  posted: string | null;
  /** the first day our collector saw it */
  seen: string;
  checked?: string;
}

export const jobsUpdated: string = data.updated;
export const jobs = data.jobs as Job[];

export const JOB_CATS: JobCat[] = ['frontend', 'backend', 'fullstack', 'mobile', 'devops', 'data', 'qa', 'security', 'design', 'lead', 'dev', 'other'];
export const JOB_COUNTRIES: JobCountry[] = ['HU', 'SK', 'REMOTE'];

/** where a credited board lives, for the "via" link */
export const VIA_URL: Record<string, string> = { Remotive: 'https://remotive.com' };
