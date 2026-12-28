import type { CollectionEntry } from 'astro:content';
import { CATEGORY_META, PRICE_BANDS, isRetreatCategory } from './site';
import { CATEGORY_FIELD, type FieldColor } from './pattern';
import { listingImages } from './images';
import { getEurToAudRate, getUsdToAudRate } from './fx';
import { isPlate, placeOf, type LatLon, type PlateKey } from './plates';

const RATE = { AUD: 1, USD: (await getUsdToAudRate()).rate, EUR: await getEurToAudRate() };

/** The lowest published price in Australian dollars, to the nearest $10. */
export function audPrice({ data: d }: CollectionEntry<'listings'>): number | undefined {
  if (d.priceCurrency === 'AUD') return d.priceAmount;
  return d.priceAmount && d.priceCurrency ? Math.round((d.priceAmount * RATE[d.priceCurrency]) / 10) * 10 : undefined;
}

/** False once an operator says a retreat has ended: its page stays up but it leaves every list and count. */
export const isOffered = (l: CollectionEntry<'listings'>) => l.data.availability?.status !== 'ended';

/** The retreats we count on the homepage and in the published-details guide. Never an Australian clinic (neutral mode). */
export const isCountedRetreat = (l: CollectionEntry<'listings'>) => l.data.mode === 'standard' && isOffered(l) && l.data.categories.some(isRetreatCategory);

/** Paid placements first (always labelled), then most recently updated. */
const tier = (l: CollectionEntry<'listings'>) => (l.data.featuredTier === 'premium' ? 2 : l.data.featuredTier ? 1 : 0);
export const byDefault = (a: CollectionEntry<'listings'>, b: CollectionEntry<'listings'>) =>
  tier(b) - tier(a) || b.data.updatedAt.valueOf() - a.data.updatedAt.valueOf() || a.id.localeCompare(b.id);

/** The display facts every card, row and listing page shares, so they can't drift apart. */
export function listingFacts(listing: CollectionEntry<'listings'>) {
  const d = listing.data;
  const primary = d.categories[0];
  const aud = audPrice(listing);
  const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;
  return {
    href: `/listing/${listing.id}/`,
    location: d.region ? `${d.region}, ${d.country}` : d.country,
    category: CATEGORY_META[primary]?.label ?? primary,
    color: (CATEGORY_FIELD[primary] ?? 'sky') as FieldColor,
    duration: d.durationLabel ?? (d.durationDays ? days(d.durationDays) : d.priceFrom?.includes('session') ? 'Single session' : undefined),
    aud,
    /** The comparable A$ figure; `price` is the operator's own wording. */
    audLabel: aud ? `${d.priceCurrency === 'AUD' ? '' : 'About '}A$${aud.toLocaleString('en-AU')}` : undefined,
    /** The operator's own price, or just "for 2 days" when it was already in A$. */
    priceNote: d.priceCurrency === 'AUD' ? d.priceFrom?.replace(/^A\$[\d,]+ /, '') : d.priceFrom,
    priceFull: aud ? (d.priceCurrency === 'AUD' ? d.priceFrom : `About A$${aud.toLocaleString('en-AU')} (${d.priceFrom})`) : undefined,
    price: d.priceFrom ? `From ${d.priceFrom}` : d.priceBandAUD ? PRICE_BANDS[d.priceBandAUD] : undefined,
    image: d.mode === 'standard' ? listingImages(d.images, d.name)[0] : undefined,
    plate: (isPlate(d.destinationSlug) ? d.destinationSlug : 'world') as PlateKey,
    place: placeOf(listing) as LatLon | undefined,
  };
}
