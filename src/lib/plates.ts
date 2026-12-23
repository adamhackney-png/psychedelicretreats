/**
 * Map plates: real coastlines drawn in the site's squares and triangles (traced by
 * scripts/build-plates.mjs). The featured country is solid shapes, its neighbours are small dots.
 */
import type { CollectionEntry } from 'astro:content';
import data from '../data/plates.json';
import places from '../data/places.json';

export type PlateKey = keyof typeof data;
export type LatLon = [number, number];

export const isPlate = (key: string): key is PlateKey => key in data;

/** Town-level position of a listing, if its mapArea is in src/data/places.json. */
export function placeOf(listing: CollectionEntry<'listings'>): LatLon | undefined {
  const area = listing.data.mapArea;
  return area ? ((places as Record<string, number[]>)[area] as LatLon | undefined) : undefined;
}

/** Where a point falls on a plate, as percentages from the top left. */
export function project(key: PlateKey, [lat, lon]: LatLon): { x: number; y: number } {
  const p = data[key];
  const east = lon < p.west ? lon + 360 : lon;
  return {
    x: ((east - p.west) / (p.cols * p.lonStep)) * 100,
    y: ((p.north - lat) / (p.rows * p.latStep)) * 100,
  };
}

const SYDNEY: LatLon = [-33.87, 151.21];

/** Straight-line distance from Sydney, rounded to the nearest 100 km. */
export function kmFromSydney([lat, lon]: LatLon): number {
  const r = Math.PI / 180;
  const h =
    Math.sin(((lat - SYDNEY[0]) * r) / 2) ** 2 +
    Math.cos(lat * r) * Math.cos(SYDNEY[0] * r) * Math.sin(((lon - SYDNEY[1]) * r) / 2) ** 2;
  return Math.round((12742 * Math.asin(Math.sqrt(h))) / 100) * 100;
}

/** One cell's outline as a path: 0 is a square, 1-4 a triangle with that corner cut off. */
function cell(x: number, y: number, cut: number, gap: number): string {
  const a = +(x + gap).toFixed(2);
  const b = +(y + gap).toFixed(2);
  const s = +(1 - gap * 2).toFixed(2);
  if (cut === 0) return `M${a} ${b}h${s}v${s}h-${s}z`;
  const c = +(a + s).toFixed(2);
  const d = +(b + s).toFixed(2);
  const corners = [[a, b], [c, b], [c, d], [a, d]].filter((_, i) => i !== cut - 1);
  return `M${corners.map((p) => p.join(' ')).join('L')}z`;
}

export function plateSvg(key: PlateKey, focusInk: string, landInk: string, landOpacity: number, plain = false): string {
  const { cells, cols, rows } = data[key];
  const world = key === 'world';
  let focus = '';
  let land = '';
  cells.forEach((row, y) =>
    [...row].forEach((ch, x) => {
      if (ch === '.') return;
      const f = 'abcde'.indexOf(ch);
      if (f < 0 || plain) {
        land += cell(x, y, f < 0 ? Number(ch) : f, world ? 0.16 : 0.33);
        return;
      }
      // A fixed scatter of whole squares become triangles, so the fill reads as pattern, not a slab.
      const n = (x * 73856093) ^ (y * 19349663);
      const cut = f === 0 && !world && Math.abs(n) % 7 < 2 ? (Math.abs(n >> 3) % 4) + 1 : f;
      focus += cell(x, y, cut, 0.08);
    }),
  );
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cols} ${rows}"><path fill="${landInk}" fill-opacity="${landOpacity}" d="${land}"/><path fill="${focusInk}" d="${focus}"/></svg>`;
}
