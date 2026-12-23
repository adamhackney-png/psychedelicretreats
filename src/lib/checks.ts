import type { CollectionEntry } from 'astro:content';

export type Vetting = CollectionEntry<'listings'>['data']['vetting'];

/** The six things we look for on every operator's own site, in the order they're always shown. */
export const CHECKS: { key: keyof Vetting; label: string; short: string; ask: string }[] = [
  { key: 'legalJurisdiction', label: 'Legal jurisdiction disclosed', short: 'Legal basis', ask: 'What is your legal basis for running this here?' },
  { key: 'medicalScreening', label: 'Medical / psychological screening process', short: 'Medical screening', ask: 'What does your screening involve, and who reviews it?' },
  { key: 'facilitatorExperience', label: 'Facilitator training & experience', short: 'Facilitator experience', ask: 'Who are the facilitators, and what training do they have?' },
  { key: 'emergencyProtocol', label: 'Emergency protocol in place', short: 'Emergency plan', ask: 'What happens in a medical emergency, and how far away is the nearest hospital?' },
  { key: 'independentReviews', label: 'Independent reviews findable', short: 'Independent reviews', ask: "Where can I read reviews that aren't on your own site?" },
  { key: 'pricingDisclosed', label: 'Pricing disclosed upfront', short: 'Price', ask: 'What does it cost in full, and what is extra?' },
];

/** The checks we couldn't find published, named in plain words: "legal basis, emergency plan". */
export const missingNames = (v: Vetting) => CHECKS.filter((c) => v[c.key] !== 'stated').map((c) => c.short.toLowerCase()).join(', ');

export const statedCount = (v: Vetting) => CHECKS.filter((c) => v[c.key] === 'stated').length;
