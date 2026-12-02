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

This one appears on listing cards and at the top of the listing page, cropped to 4:3 on cards and 16:9 on the page. A colour block with pattern sits in its bottom-right corner (see section 6).

Pick a photo that:

- **Shows where the work happens.** The ceremony room, the circle, the main space. A reader should get a feel for the retreat itself from a thumbnail.
- **Is landscape, ideally 3:2.** Portrait photos crop badly to 16:9.
- **Is at least 1,500px wide.** 1,000px is the floor and looks soft on large screens.
- **Is warm and well lit.** Natural light and real people in the space. No stock photos, no heavy filters.
- **Keeps the bottom-right corner quiet.** The colour block covers roughly the bottom-right fifth of the frame. Floor, grass or wall can go there. A face can't.
- **Doesn't make anyone the subject.** Groups in a circle are fine. Close-up portraits of participants aren't.

Avoid: logos or text-heavy graphics, illustrations, selfies, food, a lone landscape that could be anywhere, and anything showing a substance being taken.

## 4. Gallery photos (`images[1]` onward)

These sit under the main photo in a two-column grid, all cropped to 4:3. Aim for **4 or 6** so the grid ends evenly (with a maximum of 8).

Cover the stay, roughly in this order:

1. **The space set up and empty**: the room before people arrive.
2. **Something that says where it is**: a sign, the building, the local landscape.
3. **A ceremony detail**: an altar, candles, a set-up circle.
4. **Facilities**: bedroom, sauna, dining area, garden.
5. **The surroundings**: the land around the venue at a good time of day.
6. **People in the space**, if the operator has photos where nobody is the focus.

Portrait photos are fine in the gallery as long as the subject is centred, because the centre survives the 4:3 crop.

## 5. What we never use

- Photos of identifiable participants in vulnerable moments: lying down mid-ceremony, crying, being held.
- Close-ups of identifiable participants. Staff portraits are OK only if the operator offers them, and we don't use them as the main photo.
- Photos of mushrooms, truffles, brews or other substances being prepared or consumed. Decorative objects (like Alalaho's stone mushroom ornaments) are fine.
- Medical or clinical-looking imagery on retreat listings.
- Anything AI-generated or stock presented as the venue.

## 6. The geometric overlay

Photos are drawn by `src/components/PhotoField.astro` so they carry the same Albers-style pattern as our plain colour blocks (`FieldArt`). It runs automatically. You only supply the images.

- **Main photo and cards (`variant="block"`)**: a flat square in the listing's category colour sits in the bottom-right corner (cobalt for psilocybin, forest for ayahuasca and so on, from `CATEGORY_FIELD` in `src/lib/pattern.ts`). On cards the colour follows the same rotation as the plain blocks, so a row of cards stays varied. The triangle-and-square pattern starts dense inside the block and thins out across the photo. Shapes inside the block use the block's own ink. Once they cross onto the photo they turn white, with a faint shadow so they still read on pale images.
- **Gallery photos (`variant="scatter"`)**: no colour block, just a small white cluster, alternating top-right and bottom-left. A grid full of coloured squares would be too much.
- The pattern is seeded from the listing slug, so each listing always gets the same arrangement.
- The overlay is decorative (`aria-hidden`) and never covers the category label on cards.

If the block lands on something important in a particular photo, choose a different main photo instead of moving the block. A consistent corner is part of what makes the cards look like a set.

## 7. Preparing the files

1. Save photos in `public/images/listings/<listing-slug>/`.
2. Name them in display order with a short description: `01-ceremony-room-circle.jpg`, `02-ceremony-room-set-up.jpg`.
3. Export as JPEG, quality around 78, longest side **no more than 1,600px**. Don't upscale smaller originals. Ask the operator for a bigger file instead. On a Mac: `sips -s format jpeg -s formatOptions 78 -Z 1600 in.webp --out 01-name.jpg` (only use `-Z` when the original is bigger than 1,600px).
4. Keep each file under about 500KB.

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
