import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';

const vettingStatus = z.enum(['stated', 'unverified']);

const listings = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/listings' }),
  schema: z.object({
    name: z.string(),
    categories: z.array(
      z.enum(['psilocybin', 'ayahuasca', 'san-pedro-and-other', 'breathwork', 'cannabis', 'luxury', 'ketamine', 'psychedelic-assisted-therapy', 'integration']),
    ),
    mode: z.enum(['standard', 'neutral']),
    destinationSlug: z.string(),
    country: z.string(),
    region: z.string().optional(),
    // Town or area the listing page's map shows, e.g. "Loenen, Apeldoorn, Netherlands". Never a street
    // address: leave it out if the operator doesn't say where it is, or runs in several places.
    mapArea: z.string().optional(),
    // The operator's lowest published price, in their own currency, e.g. "€1,990 for 3 days".
    priceFrom: z.string().optional(),
    // The same price as a number, so retreats can be compared, sorted and filtered in A$ (converted at build
    // time). Include compulsory extras the operator adds on top, e.g. VAT.
    priceAmount: z.number().positive().optional(),
    priceCurrency: z.enum(['AUD', 'USD', 'EUR']).optional(),
    // Set when there is nothing to book. 'ended' takes the listing out of the directory but keeps its page.
    // 'site-offline' is for an operator whose own website can't be reached; it doesn't mean they have closed.
    availability: z.object({
      status: z.enum(['none-listed', 'ended', 'site-offline']),
      note: z.string(),
      checked: z.coerce.date(),
    }).optional(),
    // Use instead of the durationDays figure when there is more than one length, e.g. "3 or 5 days".
    durationLabel: z.string().optional(),
    // Older field, only used when there is no priceAmount.
    priceBandAUD: z.enum(['under3k', '3k-6k', '6k-10k', '10kplus']).optional(),
    durationDays: z.number().int().positive().optional(),
    languages: z.array(z.string()).default(['English']),
    groupSizeMax: z.number().int().positive().optional(),
    website: z.url(),
    affiliateUrl: z.url().optional(),
    // Name of the booking site an affiliateUrl points to (e.g. "BookRetreats"); shown on the button.
    affiliatePartner: z.string().optional(),
    enquiryEnabled: z.boolean().default(false),
    contactEmail: z.email().optional(),
    claimed: z.boolean().default(false),
    featuredTier: z.enum(['featured', 'premium']).optional(),
    vetting: z.object({
      legalJurisdiction: vettingStatus,
      medicalScreening: vettingStatus,
      facilitatorExperience: vettingStatus,
      emergencyProtocol: vettingStatus,
      independentReviews: vettingStatus,
      pricingDisclosed: vettingStatus,
    }),
    sourceUrls: z.array(z.url()).min(1),
    // A path, or { src, alt }. images[0] is the main listing photo (card + top of page);
    // the rest form the gallery. Only add photos we have permission for — see PHOTOS.md.
    images: z.array(z.union([z.string(), z.object({ src: z.string(), alt: z.string() })])).default([]),
    // Shown under the gallery, e.g. "Photos courtesy of Alalaho, used with permission."
    photoCredit: z.string().optional(),
    summary: z.string().max(200),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
  }),
});

const sourceSchema = z.object({ title: z.string(), url: z.url() });
const faqSchema = z.object({ q: z.string(), a: z.string() });

const guides = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    cluster: z.enum(['legal', 'retreats', 'safety', 'adjacent', 'news']).optional(),
    authorSlug: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    lastReviewed: z.coerce.date().optional(),
    sources: z.array(sourceSchema).default([]),
    faq: z.array(faqSchema).default([]),
    relatedListings: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  }),
});

const news = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/news' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
    cluster: z.literal('news').default('news'),
    authorSlug: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date(),
    lastReviewed: z.coerce.date().optional(),
    sources: z.array(sourceSchema).default([]),
    faq: z.array(faqSchema).default([]),
    relatedListings: z.array(z.string()).default([]),
    draft: z.boolean().default(true),
  }),
});

const destinations = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/destinations' }),
  schema: z.object({
    name: z.string(),
    legalStatus: z.object({
      summary: z.string(),
      details: z.string(),
      sourceUrls: z.array(z.url()).min(1),
    }),
    costTableAUD: z.array(
      z.object({
        item: z.string(),
        low: z.number(),
        high: z.number(),
        notes: z.string().optional(),
      }),
    ),
    faq: z.array(faqSchema).default([]),
  }),
});

const authors = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/authors' }),
  schema: z.object({
    name: z.string(),
    role: z.string(),
    bio: z.string(),
    avatar: z.string().optional(),
  }),
});

// SEO title/description for index and tool pages whose layout lives in code (/guides/, /tools/legality-map/ ...).
// Kept as content so the growth sprint can edit them as `auto` metadata changes. File name = page key.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(200),
  }),
});

export const collections = { listings, guides, news, destinations, authors, pages };
