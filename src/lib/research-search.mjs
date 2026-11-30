// Pure client-side search; also exercised by Node's built-in test runner.
export function normalise(value) {
  return value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[’']/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

export function rankEntries(entries, query) {
  const phrase = normalise(query);
  if (phrase.length < 2) return [];
  const terms = [...new Set(phrase.split(' '))];
  const contains = (text, term) => term.length <= 2 ? (' ' + text + ' ').includes(' ' + term + ' ') : text.includes(term);
  return entries.map(entry => {
    const title = normalise(entry.title);
    const section = normalise(entry.section);
    const body = normalise(entry.body);
    const kind = normalise(entry.kind);
    const combined = [title, section, body, kind].join(' ');
    if (!terms.every(term => contains(combined, term))) return null;
    let score = (title === phrase ? 100 : 0) + (title.includes(phrase) ? 32 : 0) +
      (section.includes(phrase) ? 24 : 0) + (body.includes(phrase) ? 8 : 0);
    for (const term of terms) score += (contains(title, term) ? 10 : 0) + (contains(section, term) ? 8 : 0) + (contains(body, term) ? 2 : 0);
    if (entry.kind === 'Primary source' || entry.kind === 'Biography revision') score += 4;
    if (!entry.section) score += 1;
    return { entry, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score || a.entry.title.localeCompare(b.entry.title)).map(hit => hit.entry);
}

export function snippet(body, query, max = 180) {
  const lower = body.toLowerCase();
  const terms = normalise(query).split(' ').filter(term => term.length >= 2);
  const positions = terms.map(term => lower.indexOf(term)).filter(i => i >= 0);
  let start = positions.length ? Math.max(0, Math.min(...positions) - 45) : 0;
  if (start > 0) {
    const boundary = body.indexOf(' ', start);
    if (boundary >= 0 && boundary - start < 20) start = boundary + 1;
  }
  let end = Math.min(body.length, start + max);
  if (end < body.length) {
    const boundary = body.lastIndexOf(' ', end);
    if (boundary > start) end = boundary;
  }
  return (start ? '…' : '') + body.slice(start, end) + (end < body.length ? '…' : '');
}
