/** Listing images may be plain paths or { src, alt }; this gives every one an alt. */
export interface ListingImage {
  src: string;
  alt: string;
}

export function listingImages(images: (string | ListingImage)[], name: string): ListingImage[] {
  return images.map((img, i) =>
    typeof img === 'string' ? { src: img, alt: i === 0 ? `${name} retreat` : `${name} retreat, photo ${i + 1}` } : img,
  );
}
