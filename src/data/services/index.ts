import type { ServiceItem } from "./types";

function isServiceItem(val: unknown): val is ServiceItem {
  return (
    typeof val === "object" &&
    val !== null &&
    "id" in val &&
    "title" in val &&
    "description" in val &&
    "icon" in val
  );
}

const serviceModules = import.meta.glob<Record<string, unknown>>(
  ["./*.ts", "!./index.ts", "!./types.ts"],
  { eager: true }
);

const discovered: { key: string; item: ServiceItem }[] = [];

for (const [key, mod] of Object.entries(serviceModules)) {
  for (const value of Object.values(mod)) {
    if (isServiceItem(value)) {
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

export const SERVICES: ServiceItem[] = discovered.map((d) => d.item);

export * from "./types";
