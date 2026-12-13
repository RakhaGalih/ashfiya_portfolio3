import compUiUxImg from "../../assets/photos/projects/disakerja_fortex/uiux.png";
import type { CaseStudy, EditorialProjectCard } from "./types";

export const DISAKERJA_FORTEX_PROJECT: CaseStudy = {
  id: "disakerja-fortex",
  issueNumber: "03",
  category: "competitions",
  categoryLabel: "UI/UX Competition",
  title: "DisaKerja — FORTEX 5.0",
  clientOrContext: "National UI/UX Competition",
  timeframe: "2025",
  badgeText: "2nd Place",
  badgeVariant: "warning",
  summary:
    "Disability employment research, community interviews, and app prototyping awarded Juara II.",
  challenge:
    "Mainstream job portals rarely address accessibility and hiring barriers faced by people with disabilities.",
  process: [
    "Analyzed disability unemployment data and social barriers.",
    "Interviewed disability communities directly and helped prototype DisaKerja.",
  ],
  impactHeadline: "Juara II — FORTEX 5.0 UI/UX Competition (Rp 1.150.000)",
  metrics: [
    { label: "Placement", value: "2nd Place" },
    { label: "Method", value: "Interviews + Data" },
    { label: "App", value: "DisaKerja" },
    { label: "Year", value: "2025" },
  ],
  copySnippets: [
    {
      label: "What I Did",
      text: "Disability employment research, unemployment data analysis, community interviews, and app prototyping.",
    },
  ],
  tags: ["UX Research", "Interviews"],
  images: [{ src: compUiUxImg, caption: "Juara II FORTEX 5.0 UI/UX Competition (2025)" }],
};

export const DISAKERJA_FORTEX_CARD: EditorialProjectCard = {
  id: "disakerja-fortex",
  caseId: "disakerja-fortex",
  topLeftTag: "UI/UX COMPETITION",
  topRightBadge: "2ND PLACE",
  kicker: "JUARA II · FORTEX 5.0 NATIONAL WINNER",
  title: "DISAKERJA — FORTEX 5.0",
  subtitle: "Disability Employment Research, Interviews & App Prototype",
  imageSrc: compUiUxImg,
  imagePosition: "center 22%",
};
