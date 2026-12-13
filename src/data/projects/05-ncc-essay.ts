import compEssayImg from "../../assets/photos/projects/ncc_essay/essay.png";
import type { CaseStudy, EditorialProjectCard } from "./types";

export const NCC_ESSAY_PROJECT: CaseStudy = {
  id: "ncc-essay-2026",
  issueNumber: "05",
  category: "competitions",
  categoryLabel: "Essay Competition",
  title: "Blockchain Essay — NCC",
  clientOrContext: "Nusantara Creative Competition",
  timeframe: "2026",
  badgeText: "3rd Place",
  badgeVariant: "warning",
  summary:
    "Research, process flowchart modeling, and narrative writing on Blockchain.",
  challenge:
    "Explaining Blockchain models clearly enough for a multidisciplinary jury.",
  process: [
    "Researched and conceptualized the Blockchain use case.",
    "Designed process flowcharts and wrote the competition narrative.",
  ],
  impactHeadline: "Bronze Medal (3rd Place) — Nusantara Creative Competition",
  metrics: [
    { label: "Placement", value: "3rd Place" },
    { label: "Topic", value: "Blockchain" },
    { label: "Format", value: "Essay & Flowchart" },
    { label: "Year", value: "2026" },
  ],
  copySnippets: [
    {
      label: "What I Did",
      text: "Research & conceptualization (Blockchain), process flowchart development, and narrative writing.",
    },
  ],
  tags: ["Essay", "Blockchain"],
  images: [{ src: compEssayImg, caption: "Bronze Medal — Nusantara Creative Competition (2026)" }],
};

export const NCC_ESSAY_CARD: EditorialProjectCard = {
  id: "ncc-essay-2026",
  caseId: "ncc-essay-2026",
  topLeftTag: "ANALYTICAL ESSAY",
  topRightBadge: "3RD PLACE",
  kicker: "BRONZE MEDALIST · NUSANTARA CREATIVE COMP.",
  title: "BLOCKCHAIN ESSAY — NCC",
  subtitle: "Conceptual Research, Process Flowchart & Narrative Writing",
  imageSrc: compEssayImg,
  imagePosition: "center 22%",
};
