import research1Img from "../../assets/photos/projects/lecture_research/research1.png";
import research2Img from "../../assets/photos/projects/lecture_research/research2.png";
import type { CaseStudy, EditorialProjectCard } from "./types";

export const LECTURE_RESEARCH_ASSETS = [
  {
    src: research1Img,
    tag: "SmartPLS · Bootstrapping Group",
    caption: "Path Coefficient Analysis — Baby Boomer vs. Gen X cohorts.",
  },
  {
    src: research2Img,
    tag: "Demographic Table · N = 306",
    caption: "Respondent profile across age, generation (72% Millennial / 28% Gen Z), and institution type.",
  },
];

export const LECTURE_RESEARCH_PROJECT: CaseStudy = {
  id: "lecture-quant-research",
  issueNumber: "06",
  category: "research",
  categoryLabel: "Education · S-2 Manajemen",
  title: "Research Contribution (Lecture Projects)",
  clientOrContext: "S-2 Manajemen · Telkom University",
  timeframe: "2024 – 2026",
  badgeText: "Excel · SPSS · SmartPLS · EViews",
  badgeVariant: "neutral_400",
  summary:
    "Data collection & analysis, research writing & paper development using Excel, SPSS, SmartPLS, and EViews.",
  challenge:
    "Testing technology trust and adoption paths across Baby Boomer, Gen X, Millennial, and Gen Z cohorts.",
  process: [
    "Collected survey responses across 306 business and non-business respondents.",
    "Analyzed bootstrapping path coefficients (CR, PR, PEOU, PU, TR, IU) across age cohorts.",
    "Co-authored structured research writing and academic paper sections.",
  ],
  impactHeadline: "N = 306 Respondents · Excel, SPSS, SmartPLS & EViews",
  metrics: [
    { label: "Respondents", value: "306" },
    { label: "Cohorts", value: "72% Millennial / 28% Z" },
    { label: "Tools", value: "4 Statistical Apps" },
    { label: "Output", value: "Research Papers" },
  ],
  copySnippets: [
    {
      label: "Research Contribution",
      text: "Data collection & analysis, research writing & paper development — familiar using Excel, SPSS, SmartPLS & EViews.",
    },
  ],
  tags: ["Excel", "SPSS", "SmartPLS", "EViews"],
  images: [
    { src: research1Img, caption: "Bootstrapping Group (Path Coefficient) — Baby Boomer vs. Gen X" },
    { src: research2Img, caption: "Table 1 Demografi Responden (N = 306)" },
  ],
};

export const LECTURE_RESEARCH_CARD: EditorialProjectCard = {
  id: "lecture-quant-research",
  caseId: "lecture-quant-research",
  topLeftTag: "ACADEMIC RESEARCH",
  topRightBadge: "N = 306",
  kicker: "EXCEL · SPSS · SMARTPLS · EVIEWS",
  title: "QUANTITATIVE RESEARCH PROJECTS",
  subtitle: "Generational Cohort Path Analysis & Academic Paper Writing",
  imageSrc: research1Img,
  imagePosition: "center top",
};
