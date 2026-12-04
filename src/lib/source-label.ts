/** Turn a source URL into a readable link label, e.g. "alalaho.org: Health and safety". */
export function sourceLabel(url: string): string {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^www\./, '');
    const segment = u.pathname.split('/').filter(Boolean).pop();
    if (!segment) return `${host}: home page`;
    const words = decodeURIComponent(segment)
      .replace(/\.(html?|php|aspx?|pdf)$/i, '')
      .replace(/[-_+]+/g, ' ')
      .trim();
    if (!words || /^\d+$/.test(words)) return host;
    const label = words.replace(/\b(faqs|faq|tga|pdf|mdma)\b/gi, (w) => (w.toLowerCase() === "faqs" ? "FAQs" : w.toUpperCase()));
    return `${host}: ${label.charAt(0).toUpperCase()}${label.slice(1)}`;
  } catch {
    return url;
  }
}
