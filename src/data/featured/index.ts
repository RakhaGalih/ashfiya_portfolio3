import type { CaseStudy, ReelAsset } from "../projects/types";

export interface FeaturedArticle {
  src: string;
  tag: string;
  title: string;
  caption: string;
  url: string;
}

export interface FeaturedWorkEntry {
  key: string;
  caseStudy: CaseStudy;
  reels?: ReelAsset[];
  articles?: FeaturedArticle[];
}

function isCaseStudy(val: unknown): val is CaseStudy {
  return (
    typeof val === "object" &&
    val !== null &&
    "category" in val &&
    "title" in val &&
    "metrics" in val
  );
}

function isReelArray(val: unknown): val is ReelAsset[] {
  return (
    Array.isArray(val) &&
    val.length > 0 &&
    typeof val[0] === "object" &&
    val[0] !== null &&
    "hook" in val[0] &&
    "tag" in val[0]
  );
}

function isArticleArray(val: unknown): val is FeaturedArticle[] {
  return (
    Array.isArray(val) &&
    val.length > 0 &&
    typeof val[0] === "object" &&
    val[0] !== null &&
    "url" in val[0] &&
    "title" in val[0]
  );
}

const featuredModules = import.meta.glob<Record<string, unknown>>(
  ["./*.ts", "!./index.ts"],
  { eager: true }
);

// Order goodstats after hooapyn if both exist, otherwise alphabetical
const sortedEntries = Object.entries(featuredModules).sort(([a], [b]) => {
  if (a.includes("hooapyn") && b.includes("goodstats")) return -1;
  if (a.includes("goodstats") && b.includes("hooapyn")) return 1;
  return a.localeCompare(b);
});

export const FEATURED_WORKS: FeaturedWorkEntry[] = [];

for (const [key, mod] of sortedEntries) {
  let caseStudy: CaseStudy | undefined;
  let reels: ReelAsset[] | undefined;
  let articles: FeaturedArticle[] | undefined;

  for (const value of Object.values(mod)) {
    if (isCaseStudy(value)) caseStudy = value;
    else if (isReelArray(value)) reels = value;
    else if (isArticleArray(value)) articles = value;
  }

  if (caseStudy) {
    FEATURED_WORKS.push({ key, caseStudy, reels, articles });
  }
}

export const FEATURED_CASE_STUDIES: CaseStudy[] = FEATURED_WORKS.map(
  (w) => w.caseStudy
);
