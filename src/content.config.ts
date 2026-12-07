import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    author: z.string().default('CMC Care Team'),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
  }),
});

const jobs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/jobs' }),
  schema: z.object({
    title: z.string(),
    dept: z.string(),
    type: z.string(),
    place: z.string().default('All clinics'),
    order: z.number().default(0),
  }),
});

const branches = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/branches' }),
  schema: z.object({
    name: z.string(),
    area: z.string(),
    address: z.string().default(''),
    phone: z.string().default(''),
    hours: z.string().default(''),
    note: z.string().optional(),
    status: z.enum(['open', 'upcoming']).default('open'),
    detail: z.string().optional(),
    order: z.number().default(0),
  }),
});

const services = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/services' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    points: z.array(z.string()).default([]),
    order: z.number().default(0),
  }),
});

const doctors = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/doctors' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    specialties: z.array(z.string()).default([]),
    branch: z.string().optional(),
    photo: z.string().optional(),
    order: z.number().default(0),
  }),
});

const settings = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/settings' }),
  schema: z.object({
    bannerEnabled: z.boolean().default(false),
    bannerText: z.string().default(''),
    bannerLink: z.string().default(''),
    phone: z.string().default(''),
    emergencyPhone: z.string().default(''),
    whatsapp: z.string().default(''),
    email: z.string().default(''),
    address: z.string().default(''),
  }),
});

export const collections = { blog, jobs, branches, services, doctors, settings };
