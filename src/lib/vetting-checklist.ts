import { getEntry } from 'astro:content';

export const CHECKLIST_GUIDE_PATH = '/guides/retreat-vetting-checklist-12-questions/';
export const CHECKLIST_PRINT_PATH = '/tools/vetting-checklist/';

export type ChecklistSection = { heading: string; questions: { n: number; text: string }[] };

/**
 * The Retreat Vetting Checklist questions, read from the guide's own body at build time (its "## Section"
 * headings and "N. **Question**" lines), so every place that shows them stays in step with the guide.
 * Fails the build if fewer than 12 questions are found.
 */
export async function getChecklistSections(): Promise<{ sections: ChecklistSection[]; total: number }> {
  const guide = await getEntry('guides', 'retreat-vetting-checklist-12-questions');
  if (!guide) throw new Error('Vetting checklist guide not found');
  const sections: ChecklistSection[] = [];
  for (const line of (guide.body ?? '').split('\n')) {
    const h = line.match(/^##\s+(.+)$/);
    if (h) {
      sections.push({ heading: h[1].trim(), questions: [] });
      continue;
    }
    const q = line.match(/^(\d+)\.\s+\*\*(.+?)\*\*/);
    if (q && sections.length) sections[sections.length - 1].questions.push({ n: Number(q[1]), text: q[2].trim() });
  }
  const withQuestions = sections.filter((s) => s.questions.length > 0);
  const total = withQuestions.reduce((sum, s) => sum + s.questions.length, 0);
  if (total < 12) throw new Error(`Vetting checklist: found only ${total} questions in the guide body`);
  return { sections: withQuestions, total };
}
