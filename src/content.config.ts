import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    lang: z.enum(['vi', 'en']),
    slugKey: z.string(),
    order: z.number().int().min(1),
    section: z.enum([
      'general',
      'operation',
      'sig-specific',
      'machines-eu',
      'machines-jp-kr',
      'machines-tw-in',
      'machines-cn',
    ]),
    brand: z.string().optional(),
    maxSpeed: z.string().optional(),
    webWidth: z.string().optional(),
    driveType: z.string().optional(),
    diagramId: z.string().optional(),
    keywords: z.string().optional(),
    ogImage: z.string().optional(),
    searchTags: z.array(z.string()).optional(),
    sourcePdf: z.string().optional(),
  }),
});

const partSchema = z.object({
  id: z.string(),
  code: z.string(),
  name: z.string(),
  zone: z.string(),
  x: z.number().min(0).max(100),
  y: z.number().min(0).max(100),
  summary: z.string(),
  specs: z.array(
    z.object({
      label: z.string(),
      value: z.string(),
    })
  ),
  maintenance: z.string(),
  defects: z.string(),
});

const diagrams = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/data/diagrams' }),
  schema: z.object({
    lang: z.enum(['vi', 'en']),
    diagramKey: z.enum(['press-line', 'printing-unit', 'cylinder-structure']),
    title: z.string(),
    subtitle: z.string(),
    aspectRatio: z.string().default('16 / 9'),
    parts: z.array(partSchema).min(1),
  }),
});

export const ACCESSORY_DOMAIN_IDS = ['pre-press', 'press-room', 'spare-parts', 'service'] as const;

export const ACCESSORY_SUBCATEGORY_IDS = [
  'galvanic-prep',
  'surface-finishing',
  'engraving-tools',
  'cylinder-correction',
  'prepress-metrology',
  'web-splicing',
  'doctor-blades',
  'press-qc',
  'cleaning-strobes',
  'chuck-web-handling',
  'ink-pumps-pneumatics',
  'register-drive-electronics',
  'lab-service',
] as const;

const localizedTextSchema = z.object({
  vi: z.string(),
  en: z.string(),
});

const accessoryTaxonomy = defineCollection({
  loader: glob({ pattern: 'taxonomy.json', base: './src/data/accessories-meta' }),
  schema: z.object({
    domains: z.array(
      z.object({
        id: z.enum(ACCESSORY_DOMAIN_IDS),
        order: z.number().int().min(1),
        title: localizedTextSchema,
        description: localizedTextSchema,
      })
    ),
    subCategories: z.array(
      z.object({
        id: z.enum(ACCESSORY_SUBCATEGORY_IDS),
        domain: z.enum(ACCESSORY_DOMAIN_IDS),
        order: z.number().int().min(1),
        image: z.string(),
        title: localizedTextSchema,
        summary: localizedTextSchema,
      })
    ),
  }),
});

const accessoryItemSchema = z.object({
  id: z.string(),
  domain: z.enum(ACCESSORY_DOMAIN_IDS),
  subCategory: z.enum(ACCESSORY_SUBCATEGORY_IDS),
  orderNo: z.string(),
  pageRef: z.string(),
  name: localizedTextSchema,
  application: localizedTextSchema,
  specs: z.array(
    z.object({
      label: localizedTextSchema,
      value: z.string(),
    })
  ),
});

const accessories = defineCollection({
  loader: glob({ pattern: '**/*.json', base: './src/data/accessories' }),
  schema: z.object({
    machineId: z.string(),
    brand: z.string(),
    catalogTitle: localizedTextSchema,
    sourceDoc: z.string(),
    summary: localizedTextSchema,
    items: z.array(accessoryItemSchema).min(1),
  }),
});

export const collections = { docs, diagrams, accessoryTaxonomy, accessories };
