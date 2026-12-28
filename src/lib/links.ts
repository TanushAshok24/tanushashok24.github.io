import fs from 'node:fs';
import path from 'node:path';
import { getVisible } from './entries';
import { isTodo } from './todo';

export type ResolvedLink =
  | { kind: 'link'; label: string; href: string; external: boolean }
  | { kind: 'todo'; label: string; note: string }
  | { kind: 'hidden' };

const publicDir = path.join(process.cwd(), 'public');

/**
 * Resolves a link at build time:
 * - TODO href -> visible placeholder
 * - /docs/... (or any /file.ext) missing from public/ -> visible placeholder, so a
 *   file you add later becomes a real link with no content edit
 * - /projects/<id> for a draft or missing project -> hidden (drafts leave no trace)
 */
export async function resolveLink(label: string, href: string): Promise<ResolvedLink> {
  if (isTodo(href)) return { kind: 'todo', label, note: href };

  if (href.startsWith('/projects/')) {
    const id = href.replace(/^\/projects\//, '').replace(/\/$/, '');
    const projects = await getVisible('projects');
    const target = projects.find((p) => p.id === id && p.data.detail);
    return target ? { kind: 'link', label, href, external: false } : { kind: 'hidden' };
  }

  if (href.startsWith('/') && path.extname(href)) {
    const exists = fs.existsSync(path.join(publicDir, decodeURIComponent(href)));
    return exists
      ? { kind: 'link', label, href, external: false }
      : { kind: 'todo', label, note: `TODO: add ${href.split('/').pop()}` };
  }

  return { kind: 'link', label, href, external: /^https?:\/\//.test(href) };
}
