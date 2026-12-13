import type { CaseStudy, EditorialProjectCard } from "./types";

function isCaseStudy(val: unknown): val is CaseStudy {
  return (
    typeof val === "object" &&
    val !== null &&
    "category" in val &&
    "title" in val &&
    "metrics" in val
  );
}

function isProjectCard(val: unknown): val is EditorialProjectCard {
  return (
    typeof val === "object" &&
    val !== null &&
    "caseId" in val &&
    "topLeftTag" in val &&
    "title" in val
  );
}

const projectModules = import.meta.glob<Record<string, unknown>>(
  ["./*.ts", "!./index.ts", "!./types.ts"],
  { eager: true }
);

const sortedEntries = Object.entries(projectModules).sort(([a], [b]) =>
  a.localeCompare(b)
);

export const PROJECT_CASE_STUDIES: CaseStudy[] = [];
export const OTHER_PROJECTS: EditorialProjectCard[] = [];

for (const [, mod] of sortedEntries) {
  for (const value of Object.values(mod)) {
    if (isCaseStudy(value)) {
      PROJECT_CASE_STUDIES.push(value);
    } else if (isProjectCard(value)) {
      OTHER_PROJECTS.push(value);
    }
  }
}

export * from "./types";
