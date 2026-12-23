import type { CollectionEntry } from 'astro:content';
import { CATEGORY_META, PRICE_BANDS } from './site';
import { CATEGORY_FIELD, type FieldColor } from './pattern';
import { listingImages } from './images';
import { isPlate, placeOf, type LatLon, type PlateKey } from './plates';

/** The display facts every card, row and listing page shares, so they can't drift apart. */
export function listingFacts(listing: CollectionEntry<'listings'>) {
  const d = listing.data;
  const primary = d.categories[0];
  const days = (n: number) => `${n} ${n === 1 ? 'day' : 'days'}`;
  return {
    href: `/listing/${listing.id}/`,
    location: d.region ? `${d.region}, ${d.country}` : d.country,
    category: CATEGORY_META[primary]?.label ?? primary,
    color: (CATEGORY_FIELD[primary] ?? 'sky') as FieldColor,
    duration: d.durationLabel ?? (d.durationDays ? days(d.durationDays) : undefined),
    price: d.priceFrom ? `From ${d.priceFrom}` : d.priceBandAUD ? PRICE_BANDS[d.priceBandAUD] : undefined,
    image: d.mode === 'standard' ? listingImages(d.images, d.name)[0] : undefined,
    plate: (isPlate(d.destinationSlug) ? d.destinationSlug : 'world') as PlateKey,
    place: placeOf(listing) as LatLon | undefined,
  };
}
