# Photos on listings

How we choose, prepare and show operator photos on psychedelicretreats.com.au. Read this before you add `images` to a listing. CONTENT.md still applies, including the neutral-mode rule: Australian clinical listings get a logo at most, never photos.

## 1. Permission first

- Only use photos the operator (or the photographer) has told us we can use. Don't take them from booking sites, Instagram or Google Images. The `photo-hold/` folder exists because BookRetreats photos have **not** been cleared.
- Add a line to the permissions log at the bottom of this file: who said yes, when, and how (email, form, call).
- Don't add a photo credit line under the gallery by default. The `photoCredit` field exists only for an operator who specifically asks to be credited.
- If an operator asks us to take photos down, remove them that day.

## 2. Only show the place we list

A listing covers a specific retreat in a specific jurisdiction. Its photos must come from **that** venue. Many operators run retreats in more than one country (Alalaho runs in Spain as well as the Netherlands). Showing their Spanish villa on a Netherlands listing misleads readers about where they'd actually be, and it can blur the legality line we're careful about.

If you can't tell where a photo was taken, leave it out, or ask the operator.

## 3. The main photo (`images[0]`)

This one appears on listing cards and at the top of the listing page, cropped to 4:3 on cards. On the page it keeps its own shape, trimmed only if it's outside 4:3 to 16:9.

Pick a photo that:

- **Shows where the work happens.** The ceremony room, the circle, the building it's in. If the inside is dark or cluttered, lead with the outside and put the room second.
- **Is landscape, ideally 3:2.** Portrait photos crop badly on cards.
- **Is at least 1,500px wide.** 1,000px is the floor and looks soft on large screens.
- **Is warm and well lit.** Natural light and real people in the space. No stock photos, no heavy filters.
- **Doesn't make anyone the subject.** Groups in a circle are fine. Close-up portraits of participants aren't.

Avoid: logos or text-heavy graphics, illustrations, selfies, food, a lone landscape that could be anywhere, and anything showing a substance being taken.

## 4. Gallery photos (`images[1]` onward)

These sit under the main photo in rows of three, or two where three wouldn't come out even. Each keeps its own shape. Aim for **6** (two rows), with a maximum of 8.

Cover the stay, roughly in this order:

1. **The space set up and empty**: the room before people arrive.
2. **Something that says where it is**: a sign, the building, the local landscape.
3. **A ceremony detail**: an altar, candles, a set-up circle.
4. **Facilities**: bedroom, sauna, dining area, garden.
5. **The surroundings**: the land around the venue at a good time of day.
6. **People in the space**, if the operator has photos where nobody is the focus.

Portrait photos are fine in the gallery.

## 5. What we never use

- Photos of identifiable participants in vulnerable moments: lying down mid-ceremony, crying, being held.
- Close-ups of identifiable participants. Staff portraits are OK only if the operator offers them, and we don't use them as the main photo.
- Photos of mushrooms, truffles, brews or other substances being prepared or consumed. Decorative objects (like Alalaho's stone mushroom ornaments) are fine.
- Medical or clinical-looking imagery on retreat listings.
- Anything AI-generated or stock presented as the venue.

## 6. How they're shown

`src/components/ListingPhotos.astro` does this on listing pages. You only supply the images.

- **Nothing is drawn over a photo.** No pattern, colour block or label. The triangles and squares belong to maps and colour fields. (The old corner overlay was removed in December 2026.)
- Photos sit beside the facts, on the first screen. On phones the gallery is one strip to swipe.
- Selecting any photo opens it full size and uncropped, with its alt text as the caption. So write alt text that reads well as a caption too.
- Cards show the main photo on its own, cropped to 4:3.

## 7. Preparing the files

1. Save photos in `public/images/listings/<listing-slug>/`.
2. Name them in display order with a short description: `01-ceremony-room-circle.jpg`, `02-ceremony-room-set-up.jpg`.
3. Export as JPEG, quality around 78, longest side **no more than 1,600px**. Don't upscale smaller originals. Ask the operator for a bigger file instead. On a Mac: `sips -s format jpeg -s formatOptions 78 -Z 1600 in.webp --out 01-name.jpg` (only use `-Z` when the original is bigger than 1,600px).
4. Keep each file under about 500KB. Dense forest photos may need quality 45 to get there.
5. Look at the edges of every photo at full size for people. Crop them out, or leave the photo out.

## 8. Adding them to a listing

```yaml
images:
  - src: "/images/listings/alalaho-netherlands/01-ceremony-room-circle.jpg"
    alt: "A group seated in a circle on a wooden floor around flowers and candles, with gongs by the windows"
  - src: "/images/listings/alalaho-netherlands/02-ceremony-room-set-up.jpg"
    alt: "The ceremony room set up before a retreat, with floor cushions arranged in a circle"
```

- **Alt text** describes what's in the frame in one plain sentence. Don't guess who people are ("facilitators", "the founder") unless the operator has told us. Don't start with "Image of".
- Plain string paths still work, but they get generic alt text. Use the `src`/`alt` form.
- Bump `updatedAt` when you add or change photos.

## Permissions log

| Listing | Source | Permission | Date recorded | Photos used |
| --- | --- | --- | --- | --- |
| alalaho-netherlands | alalaho.org | Alalaho told Adam we can use images from their site (record the email/message here) | 2026-12-02 | 7, all from the Netherlands venue |
| confluence-retreats-oregon | confluenceretreats.org | Operator agreed by email to photos from its website or BookRetreats page | 2026-12-27 | 7, no people: the session room, and the winter house (Illuminate Retreat) its site shows for December to March |
| entheogenesis-netherlands | entheogenesis.nl | Operator agreed by email to photos from its website | 2026-12-28 | 5, no people, all from AVANI (Helvoirt), matched by the pond, forest and yurts the operator describes there. An altar photo was left out: its fireplace fits another venue. None yet from 't Zonnehuis or The Place To Be |
