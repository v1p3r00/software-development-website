/** What every panel gets. */
import type { FitReport } from '../engine/garment';
import type { Measures } from '../engine/human';
import type { Dict } from '../i18n';
import type { AppState, Lang } from '../state';

export interface PanelProps {
  state: AppState;
  /** merges into one part of the state */
  set: <K extends 'body' | 'top' | 'pants' | 'look'>(key: K, patch: Partial<AppState[K]>) => void;
  t: Dict;
  lang: Lang;
  measures: Measures;
  fit: FitReport;
}

export const GARMENT_COLORS = ['#f2f1ec', '#17181a', '#8d9096', '#2c3a52', '#3f6fa3', '#a9c4d8', '#4d5b3e', '#8fa58a', '#7a2230', '#c8452f', '#e0a92e', '#e3b7b3'];
export const PANTS_COLORS = ['#2c3a52', '#5b7794', '#9fb3c5', '#17181a', '#55585d', '#b3b2ac', '#c4a981', '#e6dfd0', '#4d5b3e', '#5a3d2b'];
export const SHOE_COLORS = ['#f4f4f2', '#1d1e22', '#8d9096', '#2f6fce', '#4a2e1f', '#7a5230', '#c4a981', '#c8452f', '#4d5b3e'];
