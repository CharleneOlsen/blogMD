import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";
import { SITE } from "@/config";

export const BLOG_PATH = "src/data/blog";
export const POETRY_PATH = "src/data/scriptorium/poems";
export const WORKBENCH_PATH = "src/data/workbench";
export const GALLERY_PATH = "src/data/scriptorium/gallery";
export const SCIENTIST_PATH = "src/data/scientist";
export const SETTINGS_PATH = "src/data";
export const SETTINGS_FILE = "settings.md";

const blog = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${BLOG_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(SITE.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
      ogImage: image().or(z.string()).optional(),
      description: z.string(),
      canonicalURL: z.string().optional(),
      hideEditPost: z.boolean().optional(),
      timezone: z.string().optional(),

      image: image().optional(),
    }),
});

const poems = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${POETRY_PATH}` }),
  schema: ({ image }) =>
    z.object({
      author: z.string().default(SITE.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      slug: z.string().optional(),
      draft: z.boolean().optional(),
      description: z.string().optional(),
      canonicalURL: z.string().optional(),
      timezone: z.string().optional(),

      image: image().optional(),
    }),
});

const workbench = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${WORKBENCH_PATH}` }),
  schema: () =>
    z.object({
      author: z.string().default(SITE.author),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      title: z.string(),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default(["others"]),
    }),
});

const gallery = defineCollection({
  loader: glob({ pattern: "**/[^_]*.md", base: `./${GALLERY_PATH}` }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      artist: z.string(),
      year: z.string().optional(),
      medium: z.string().optional(),
      museum: z.string().optional(),
      city: z.string().optional(),
      image: image(),
      imageAlt: z.string(),
      imageCredit: z.string().optional(),
      pubDatetime: z.date(),
      modDatetime: z.date().optional().nullable(),
      mine: z.boolean().default(false),
      featured: z.boolean().default(false),
      draft: z.boolean().optional(),
      tags: z.array(z.string()).default([]),
      description: z.string(),
    }),
});

const timelineItem = z.object({
  period: z.string(),
  title: z.string(),
  place: z.string(),
  url: z.string().optional(),
  note: z.string().optional(),
});

const scientist = defineCollection({
  loader: glob({ pattern: "profile.md", base: `./${SCIENTIST_PATH}` }),
  schema: () =>
    z.object({
      name: z.string(),
      role: z.string(),
      links: z
        .array(z.object({ label: z.string(), url: z.string().default("") }))
        .default([]),
      toolkit: z.array(z.string()).default([]),
      education: z.array(timelineItem).default([]),
      experience: z.array(timelineItem).default([]),
    }),
});

const conferences = defineCollection({
  loader: glob({
    pattern: "[^_]*.md",
    base: `./${SCIENTIST_PATH}/conferences`,
  }),
  schema: ({ image }) =>
    z.object({
      event: z.string(),
      eventUrl: z.string().optional(),
      date: z.date(),
      city: z.string(),
      kind: z.enum(["poster", "talk", "attended"]).default("poster"),
      title: z.string().optional(),
      coauthors: z.string().optional(),
      poster: z.string().optional(),
      posterImage: image().optional(),
      paper: z.string().optional(),
      award: z.string().optional(),
      draft: z.boolean().optional(),
    }),
});

const settings = defineCollection({
  loader: glob({ pattern: SETTINGS_FILE, base: `./${SETTINGS_PATH}` }),
  schema: z.object({
    reading: z.string().min(1),
    listening: z.string().min(1),
  }),
});

export const collections = {
  blog,
  poems,
  workbench,
  gallery,
  scientist,
  conferences,
  settings,
};
