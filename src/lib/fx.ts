// Fetched once at build time and memoized so every listing page reuses the same rate.
const FALLBACK_RATE = 1.5396;
const FALLBACK_DATE = '2026-12-22';

let cached: Promise<{ rate: number; date: string }> | null = null;

async function fetchRate(): Promise<{ rate: number; date: string }> {
  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=USD&to=AUD');
    if (!res.ok) throw new Error(`FX API responded with ${res.status}`);
    const data = (await res.json()) as { date: string; rates: Record<string, number> };
    const rate = data.rates?.AUD;
    if (typeof rate !== 'number') throw new Error('FX API response missing AUD rate');
    return { rate, date: data.date };
  } catch (err) {
    console.warn(`[fx] Live USD→AUD rate fetch failed, using fallback rate: ${err}`);
    return { rate: FALLBACK_RATE, date: FALLBACK_DATE };
  }
}

/** Euros to Australian dollars, from the same source; falls back to the 22 December 2026 rate. */
export async function getEurToAudRate(): Promise<number> {
  try {
    const res = await fetch('https://api.frankfurter.app/latest?from=EUR&to=AUD');
    if (!res.ok) throw new Error(`FX API responded with ${res.status}`);
    const rate = ((await res.json()) as { rates: Record<string, number> }).rates?.AUD;
    if (typeof rate !== 'number') throw new Error('FX API response missing AUD rate');
    return rate;
  } catch (err) {
    console.warn(`[fx] Live EUR→AUD rate fetch failed, using fallback rate: ${err}`);
    return 1.6458;
  }
}

export function getUsdToAudRate(): Promise<{ rate: number; date: string }> {
  if (!cached) cached = fetchRate();
  return cached;
}

export async function usdToAud(usd: number): Promise<number> {
  const { rate } = await getUsdToAudRate();
  return Math.round(usd * rate);
}
