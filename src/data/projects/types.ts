export type WorkCategory =
  | "all"
  | "social"
  | "editorial"
  | "research"
  | "competitions";

export interface WorkMetric {
  label: string;
  value: string;
}

export interface CopySnippet {
  label: string;
  text: string;
  note?: string;
}

export interface ReelAsset {
  id: string;
  src: string;
  tag: string;
  hook: string;
  videoSrc?: string;
  reelCode?: string;
  igUrl?: string;
}

export interface CaseStudy {
  id: string;
  issueNumber: string;
  category: Exclude<WorkCategory, "all">;
  categoryLabel: string;
  title: string;
  clientOrContext: string;
  timeframe: string;
  badgeText: string;
  badgeVariant: "success" | "warning" | "neutral_400";
  summary: string;
  challenge: string;
  process: string[];
  impactHeadline: string;
  metrics: WorkMetric[];
  copySnippets: CopySnippet[];
  tags: string[];
  externalUrl?: string;
  externalLabel?: string;
  images?: {
    src: string;
    caption: string;
    videoSrc?: string;
    reelCode?: string;
    igUrl?: string;
  }[];
}

export interface EditorialProjectCard {
  id: string;
  caseId: string;
  topLeftTag: string;
  topRightBadge: string;
  kicker: string;
  title: string;
  subtitle: string;
  imageSrc: string;
  imagePosition?: string;
  wide?: boolean;
}
