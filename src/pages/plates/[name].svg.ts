import type { APIRoute } from 'astro';
import data from '../../data/plates.json';
import { plateSvg, type PlateKey } from '../../lib/plates';

/** /plates/<country>-w.svg for dark fields, -k.svg for light ones. Shared files, so pages stay small. */
export function getStaticPaths() {
  return [
    ...(Object.keys(data) as PlateKey[]).flatMap((key) =>
      (['w', 'k'] as const).map((ink) => ({ params: { name: `${key}-${ink}` }, props: { key, ink, home: false } })),
    ),
    // The homepage map picks out the countries we list. Everywhere else the world stays plain, because a
    // highlighted country on a category or legality page would read as "legal here".
    { params: { name: 'world-home' }, props: { key: 'world' as const, ink: 'w' as const, home: true } },
  ];
}

export const GET: APIRoute = ({ props }) => {
  const { key, ink, home } = props as { key: PlateKey; ink: 'w' | 'k'; home: boolean };
  const colour = ink === 'w' ? '#fbfaf6' : '#0d0d0d';
  const plain = key === 'world' && !home;
  const focus = home ? '#ffc21a' : colour;
  return new Response(plateSvg(key, focus, colour, key === 'world' ? 0.3 : 0.45, plain), {
    headers: { 'Content-Type': 'image/svg+xml' },
  });
};
