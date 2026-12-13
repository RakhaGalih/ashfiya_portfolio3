import type { TestimonialItem } from "./types";

function isTestimonialItem(val: unknown): val is TestimonialItem {
  return (
    typeof val === "object" &&
    val !== null &&
    "id" in val &&
    "quote" in val &&
    "author" in val
  );
}

const testimonialModules = import.meta.glob<Record<string, unknown>>(
  ["./*.ts", "!./index.ts", "!./types.ts"],
  { eager: true }
);

const discovered: { key: string; item: TestimonialItem }[] = [];

for (const [key, mod] of Object.entries(testimonialModules)) {
  for (const value of Object.values(mod)) {
    if (isTestimonialItem(value)) {
      discovered.push({ key, item: value });
    }
  }
}

discovered.sort((a, b) => {
  const orderA = a.item.order ?? 999;
  const orderB = b.item.order ?? 999;
  if (orderA !== orderB) return orderA - orderB;
  return a.key.localeCompare(b.key);
});

export const TESTIMONIALS: TestimonialItem[] = discovered.map((d) => d.item);

export * from "./types";
