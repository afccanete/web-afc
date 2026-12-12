import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const imageCreditSchema = z.object({
  src: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  alt: z.string().min(1),
  credit: z.string().min(1),
});

const participantSchema = z.object({
  name: z.string().min(1),
  profileName: z.string().min(1).optional(),
  category: z.enum(['guest']).optional(),
  slug: z.string().min(1),
  country: z.string().min(1).optional(),
  city: z.string().min(1).optional(),
  email: z.email().optional(),
  instagramHandle: z.string().regex(/^@[A-Za-z0-9._]+$/).optional(),
  authorPresentation: z.string().min(1).optional(),
  introductoryText: z.string().min(1).optional(),
  workTitle: z.string().min(1).optional(),
  workDescription: z.string().min(1).optional(),
  workClosing: z.string().min(1).optional(),
  biography: z.string().optional(),
  portrait: imageCreditSchema.optional(),
  featuredWorkImage: imageCreditSchema.optional(),
  selectedPhotos: z.array(imageCreditSchema).max(4).default([]),
});

const editionSchema = z.object({
  year: z.number().int().min(2023),
  editionNumber: z.number().int().positive().optional(),
  title: z.string().min(1),
  theme: z.string().optional(),
  denomination: z.string().optional(),
  status: z.enum(['upcoming', 'current', 'archive']),
  inaugurationDate: z.coerce.date().optional(),
  convocationTime: z.string().optional(),
  startDate: z.coerce.date().optional(),
  endDate: z.coerce.date().optional(),
  venue: z.string().optional(),
  description: z.string().min(1),
  poster: imageCreditSchema.optional(),
  callAxes: z.array(z.object({
    title: z.string().min(1),
    description: z.string().min(1),
  })).default([]),
  participants: z.array(participantSchema).default([]),
  coverImage: imageCreditSchema.optional(),
  program: z.array(z.object({
    title: z.string().min(1),
    date: z.coerce.date(),
    startTime: z.string().optional(),
    endTime: z.string().optional(),
    venue: z.string().optional(),
    description: z.string().optional(),
  })).default([]),
  guests: z.array(z.object({
    name: z.string().min(1),
    slug: z.string().min(1),
    country: z.string().min(1),
    specialty: z.string().min(1),
    biography: z.string().min(1),
  })).default([]),
  activities: z.array(z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    date: z.coerce.date().optional(),
    venue: z.string().optional(),
  })).default([]),
  spaces: z.array(z.object({
    name: z.string().min(1),
    address: z.string().optional(),
    description: z.string().optional(),
  })).default([]),
  collaborators: z.array(z.object({
    name: z.string().min(1),
    role: z.string().optional(),
    url: z.url().optional(),
  })).default([]),
  galleries: z.array(z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    images: z.array(imageCreditSchema).default([]),
  })).default([]),
  documents: z.array(z.object({
    title: z.string().min(1),
    description: z.string().optional(),
    src: z.string().min(1),
    format: z.enum(['image', 'pdf']).default('image'),
  })).default([]),
});

const editions = defineCollection({
  loader: glob({ base: './src/content/editions', pattern: '**/*.md' }),
  schema: editionSchema,
});

const photographers = defineCollection({
  loader: glob({ base: './src/content/photographers', pattern: '**/*.md' }),
  schema: z.object({
    name: z.string().min(1),
    country: z.string().min(1),
    city: z.string().min(1),
    specialty: z.string().min(1),
    biography: z.string().min(1),
    portrait: imageCreditSchema,
    editions: z.array(z.number().int().min(2023)).min(1),
    selectedPhotos: z.tuple([
      imageCreditSchema,
      imageCreditSchema,
      imageCreditSchema,
      imageCreditSchema,
    ]),
    website: z.url().optional(),
    socialLinks: z.array(z.object({
      label: z.string().min(1),
      url: z.url(),
    })).default([]),
  }),
});

const news = defineCollection({
  loader: glob({ base: './src/content/news', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    publishedAt: z.coerce.date(),
    status: z.enum(['draft', 'published']).default('draft'),
    coverImage: imageCreditSchema.optional(),
  }),
});

const mediaMentions = defineCollection({
  loader: glob({ base: './src/content/media-mentions', pattern: '**/*.md' }),
  schema: z.object({
    medium: z.string().min(1),
    title: z.string().min(1),
    publishedAt: z.coerce.date(),
    url: z.url(),
    summary: z.string().min(1),
  }),
});

const resources = defineCollection({
  loader: glob({ base: './src/content/resources', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    summary: z.string().min(1),
    author: z.string().optional(),
    format: z.string().optional(),
    publishedAt: z.coerce.date().optional(),
    downloadUrl: z.url().optional(),
    downloadPath: z.string().regex(/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\.[A-Za-z0-9]+$/).optional(),
    linkPath: z.string().regex(/^[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*\/$/).optional(),
    coverImage: imageCreditSchema.optional(),
  }),
});

export const collections = { editions, photographers, news, mediaMentions, resources };
