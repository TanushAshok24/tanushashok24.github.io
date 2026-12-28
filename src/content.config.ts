import { defineCollection, type SchemaContext } from 'astro:content';
import { glob, file } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Any string field may be the literal `TODO` or `TODO: note`. Components render
 * those through <Todo>, and the deploy fails while any remain in the built HTML.
 */

// Dates: "2026-06", "2026", "Spring 2025" / "Summer 2025" / "Fall 2025", or TODO.
// Shown as written, so no month is ever invented for a term-only date.
export const DATE_PATTERN = /^(TODO\b.*|\d{4}(-(0[1-9]|1[0-2]))?|(Spring|Summer|Fall) \d{4})$/;
const date = z.string().regex(DATE_PATTERN, 'Use YYYY-MM, YYYY, "Spring|Summer|Fall YYYY", or TODO');

const link = z.object({
  label: z.string().min(1),
  // Absolute URL, site path (/docs/x.pdf, /projects/slug), or TODO.
  href: z.string().min(1),
});

export const SECTIONS = ['project', 'research', 'paper', 'experience'] as const;
export type Section = (typeof SECTIONS)[number];

/** The one shared schema. Each collection pins `section` to its own value. */
const entrySchema = (section: Section) => ({ image }: SchemaContext) =>
  z.object({
    title: z.string().min(1),
    org: z.string().min(1),
    /** Omit when there is no role to state (e.g. a group paper). */
    role: z.string().min(1).optional(),
    /** Kind of work, e.g. "Group lab report". Shown after org. */
    kind: z.string().min(1).optional(),
    dateStart: date,
    // Omit for single-point dates (a paper's semester).
    dateEnd: z.union([date, z.literal('present')]).optional(),
    status: z.string().optional(),
    /** One-line skim that adds to the body. Omit it rather than repeat the body. */
    summary: z.string().min(1).optional(),
    tools: z.array(z.string()).default([]),
    links: z.array(link).default([]),
    figure: z
      .object({
        // An image path, or TODO while the image hasn't been supplied (renders a placeholder).
        src: z.union([z.string().regex(/^TODO\b/), image()]),
        alt: z.string().min(1, 'Every image needs alt text'),
        caption: z.string().optional(),
        /** Link shown under the figure, e.g. the full-size PDF. Missing files render as TODO. */
        link: link.optional(),
        /** Below 768 px the image keeps this width (px) and scrolls sideways instead of shrinking. */
        minWidth: z.number().int().positive().optional(),
      })
      .optional(),
    section: z.literal(section).default(section),
    /** Hidden from production builds (no card, no detail page, no links to it). */
    draft: z.boolean().default(false),
    /** Manual ordering within a section; lower first. Unordered entries sort by date. */
    order: z.number().optional(),
    /** Generates /projects/<id> with the full body. */
    detail: z.boolean().default(false),
    verification: z
      .object({
        checked: z.array(z.string()).default([]),
        pending: z.array(z.string()).default([]),
      })
      .optional(),
  });

const entries = (dir: string, section: Section) =>
  defineCollection({
    loader: glob({ pattern: '**/*.md', base: `./src/content/${dir}` }),
    schema: entrySchema(section),
  });

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  }),
});

const profile = defineCollection({
  loader: file('./src/content/profile.yaml'),
  schema: z.object({
    name: z.string(),
    discipline: z.string(),
    school: z.string(),
    graduation: z.string(),
    focus: z.string(),
    email: z.email().or(z.string().regex(/^TODO\b/)),
    linkedin: z.url().or(z.string().regex(/^TODO\b/)),
    resume: z.string(),
  }),
});

const photos = defineCollection({
  loader: file('./src/content/photos.yaml'),
  // Served as-is from public/photos/ (no re-encoding); width and height are read from the file.
  schema: z.object({
    src: z.string().regex(/^\/photos\/[\w.-]+\.jpe?g$/i, 'Use a /photos/<file>.jpg path in public/'),
    alt: z.string().min(1, 'Every image needs alt text'),
    caption: z.string().optional(),
    order: z.number().optional(),
  }),
});

export const collections = {
  projects: entries('projects', 'project'),
  research: entries('research', 'research'),
  papers: entries('papers', 'paper'),
  experience: entries('experience', 'experience'),
  pages,
  profile,
  photos,
};
