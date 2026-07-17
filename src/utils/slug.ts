export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

export function ensureUniqueSlug(name: string, existingSlugs: string[]): string {
  let slug = slugify(name);
  if (!slug) slug = `product-${Date.now()}`;
  let counter = 1;
  const base = slug;
  while (existingSlugs.includes(slug)) {
    slug = `${base}-${counter++}`;
  }
  return slug;
}

export function categoryToSlug(category: string): string {
  return slugify(category);
}

export function slugToCategory(slug: string, categories: string[]): string | null {
  const match = categories.find((c) => categoryToSlug(c) === slug);
  return match ?? null;
}
