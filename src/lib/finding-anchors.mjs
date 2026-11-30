export function findingSlug(heading) {
  return 'finding-' + (heading.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase()
    .replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section');
}

export function resolveFindingAnchors(sections, registered = []) {
  const used = new Set(registered.map(record => record.id));
  const counts = new Map();
  let legacy = Math.max(0, ...registered.map(record => record.legacy));
  return sections.map(section => {
    const occurrence = (counts.get(section.heading) ?? 0) + 1;
    counts.set(section.heading, occurrence);
    const known = registered.find(record => record.heading === section.heading && record.occurrence === occurrence);
    if (known) return known;
    const base = findingSlug(section.heading);
    let id = base;
    for (let suffix = 2; used.has(id); suffix++) id = base + '-' + suffix;
    used.add(id);
    return { heading: section.heading, occurrence, id, legacy: ++legacy };
  });
}
