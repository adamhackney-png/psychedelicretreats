/**
 * Draws the site's map plates: real coastlines (Natural Earth, public domain) traced on a grid of
 * squares and triangles. Run `node scripts/build-plates.mjs` only when adding a country; the output
 * is committed. A new listing in an existing country only needs its town in src/data/places.json.
 *
 * Each plate is a list of rows, one character per cell:
 *   .      water
 *   0-4    land outside the featured country   (0 = whole square, 1-4 = the corner cut off: TL TR BR BL)
 *   a-e    the featured country, same order
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { feature } from 'topojson-client';

const load = (p) => JSON.parse(readFileSync(new URL(`../node_modules/${p}`, import.meta.url)));
const toPolys = (geojson) =>
  geojson.features.flatMap((f) => {
    const g = f.geometry;
    if (!g) return [];
    return (g.type === 'Polygon' ? [g.coordinates] : g.coordinates).map((rings) => {
      const xs = rings[0].map((p) => p[0]);
      const ys = rings[0].map((p) => p[1]);
      return { name: f.properties.name, rings, box: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)] };
    });
  });
const inRing = (x, y, ring) => {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [xi, yi] = ring[i];
    const [xj, yj] = ring[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside;
  }
  return inside;
};
const at = (polys, x, y) =>
  polys.find((p) => x >= p.box[0] && x <= p.box[2] && y >= p.box[1] && y <= p.box[3] && p.rings.filter((r) => inRing(x, y, r)).length % 2 === 1)?.name;

const fine = load('world-atlas/countries-10m.json');
const coarse = load('world-atlas/countries-50m.json');
const us = load('us-atlas/states-10m.json');
const countries = toPolys(feature(fine, fine.objects.countries));
const world = toPolys(feature(coarse, coarse.objects.countries));
const states = toPolys(feature(us, us.objects.states));

function trace({ polys, focus, west, north, lonStep, latStep, cols, rows }) {
  const names = [];
  for (let j = 0; j <= rows; j++) {
    names.push([]);
    for (let i = 0; i <= cols; i++) {
      let lon = west + i * lonStep;
      if (lon > 180) lon -= 360;
      names[j].push(at(polys, lon, north - j * latStep));
    }
  }
  const shape = (corners) => {
    const n = corners.filter(Boolean).length;
    return n === 4 ? 0 : n === 3 ? corners.indexOf(false) + 1 : -1;
  };
  const out = [];
  for (let j = 0; j < rows; j++) {
    let row = '';
    for (let i = 0; i < cols; i++) {
      const c = [names[j][i], names[j][i + 1], names[j + 1][i + 1], names[j + 1][i]];
      const f = shape(c.map((n) => focus.includes(n)));
      const l = shape(c.map(Boolean));
      row += f >= 0 ? 'abcde'[f] : l >= 0 ? String(l) : '.';
    }
    out.push(row);
  }
  return out;
}

const COLS = 44;
const ROWS = 33;
/** Frame a plate on a centre point; `width` is degrees of longitude across. */
const plate = (polys, focus, lon, lat, width) => {
  const lonStep = width / COLS;
  const latStep = lonStep * Math.cos((lat * Math.PI) / 180);
  const west = lon - width / 2;
  const north = lat + (latStep * ROWS) / 2;
  return { west, north, lonStep, latStep, cols: COLS, rows: ROWS, cells: trace({ polys, focus, west, north, lonStep, latStep, cols: COLS, rows: ROWS }) };
};

const plates = {
  netherlands: plate(countries, ['Netherlands'], 5.3, 52.15, 7.2),
  jamaica: plate(countries, ['Jamaica'], -77.3, 18.12, 2.75),
  peru: plate(countries, ['Peru'], -75.2, -9.2, 25.5),
  oregon: plate([...states, ...countries.filter((p) => p.name === 'Canada')], ['Oregon'], -120.7, 44.1, 11.6),
  australia: plate(countries, ['Australia'], 134, -27.2, 50),
};
plates['costa-rica'] = plate(countries, ['Costa Rica'], -84.2, 9.75, 5.6);
const oregonFirst = [...states.filter((p) => p.name === 'Oregon'), ...world];
const w = { west: -26, north: 64.3, lonStep: 1.8, latStep: 1.8, cols: 200, rows: 63 };
plates.world = { ...w, cells: trace({ polys: oregonFirst, focus: ['Oregon', 'Netherlands', 'Jamaica', 'Peru', 'Australia'], ...w }) };

writeFileSync(new URL('../src/data/plates.json', import.meta.url), JSON.stringify(plates));
for (const [k, p] of Object.entries(plates)) if (process.argv.includes('--show')) console.log(k + '\n' + p.cells.join('\n'));
