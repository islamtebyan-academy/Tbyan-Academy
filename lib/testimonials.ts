// Old installations used slots 1–6 before the per-language list was introduced.
export function testimonialIdsFor(value?: string | null) {
  if (value == null) return [1, 2, 3, 4, 5, 6];
  const ids = value.split(',').map(Number).filter(id => Number.isSafeInteger(id) && id > 0);
  return [...new Set(ids)];
}

export function publicTestimonials(get: (key: string) => string | undefined | null) {
  return testimonialIdsFor(get('testimonials_active_ids')).flatMap(id => {
    const field = (key: string) => get('testimonial' + id + '_' + key)?.trim();
    const quote = field('quote');
    if (!quote) return [];
    const name = field('name');
    return [name ? { quote, name, role: field('role'), persona: field('persona') } : { quote }];
  });
}
