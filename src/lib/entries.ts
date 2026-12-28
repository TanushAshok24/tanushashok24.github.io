import { getCollection, type CollectionEntry } from 'astro:content';
import { isTodo } from './todo';

export type EntryCollection = 'projects' | 'research' | 'papers' | 'experience';
export type Entry = CollectionEntry<EntryCollection>;

/** Drafts show in `astro dev` (with a badge) and are dropped from production builds. */
export const includeDrafts = !import.meta.env.PROD;

export async function getVisible<C extends EntryCollection>(name: C): Promise<CollectionEntry<C>[]> {
  const all = await getCollection(name, ({ data }) => includeDrafts || !data.draft);
  return (all as CollectionEntry<C>[]).sort(compareEntries);
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const TERM_MONTH: Record<string, number> = { Spring: 1, Summer: 5, Fall: 8 };

/** Sort key in months. TODO dates sort last; "present" sorts first. */
function dateKey(value: string | undefined): number {
  if (!value || isTodo(value)) return -Infinity;
  if (value === 'present') return Infinity;
  const term = value.match(/^(Spring|Summer|Fall) (\d{4})$/);
  if (term) return Number(term[2]) * 12 + TERM_MONTH[term[1]];
  const [y, m] = value.split('-');
  return Number(y) * 12 + (m ? Number(m) : 1);
}

/** Manual `order` first, then most recent end date, then most recent start date. */
export function compareEntries(a: Entry, b: Entry): number {
  const ao = a.data.order ?? Infinity;
  const bo = b.data.order ?? Infinity;
  if (ao !== bo) return ao - bo;
  const end = dateKey(b.data.dateEnd ?? b.data.dateStart) - dateKey(a.data.dateEnd ?? a.data.dateStart);
  if (end !== 0 && !Number.isNaN(end)) return end;
  return dateKey(b.data.dateStart) - dateKey(a.data.dateStart);
}

/** "2026-06" -> "Jun 2026"; "Spring 2025" and "2026" as written; "present" -> "Present". */
export function formatDate(value: string): string {
  if (value === 'present') return 'Present';
  const ym = value.match(/^(\d{4})-(\d{2})$/);
  if (ym) return `${MONTHS[Number(ym[2]) - 1]} ${ym[1]}`;
  return value;
}

/** URL of a project detail page. */
export const detailHref = (entry: Entry) => `/projects/${entry.id}`;
