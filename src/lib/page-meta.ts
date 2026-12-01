import { getEntry } from 'astro:content';

/** SEO title/description for a code-built page, from src/content/pages/<key>.md. Fails the build if missing. */
export async function getPageMeta(key: string) {
  const entry = await getEntry('pages', key);
  if (!entry) throw new Error(`Missing src/content/pages/${key}.md (page SEO metadata)`);
  return entry.data;
}
