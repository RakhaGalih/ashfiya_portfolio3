import compBusinessImg from "../../assets/photos/projects/business_pitch/business.png";
import type { CaseStudy, EditorialProjectCard } from "./types";

export const BUSINESS_PITCH_PROJECT: CaseStudy = {
  id: "business-pitch-2023",
  issueNumber: "04",
  category: "competitions",
  categoryLabel: "Business Pitching",
  title: "Our Priority — Business Pitch",
  clientOrContext: "Business Pitching Competition",
  timeframe: "2023",
  badgeText: "2nd Place",
  badgeVariant: "warning",
  summary:
    "Problem identification, app prototyping, and live business pitch demo for Our Priority.",
  challenge:
    "Defining a clear target market and pitching an early app concept persuasively in minutes.",
  process: [
    "Identified core problem gaps and framed customer target segments.",
    "Assisted app prototyping and delivered the live business pitch.",
  ],
  impactHeadline: "2nd Place — Business Pitching Competition (2023)",
  metrics: [
    { label: "Placement", value: "2nd Place" },
    { label: "Prototype", value: "Our Priority" },
    { label: "Deliverable", value: "Pitch & Demo" },
    { label: "Year", value: "2023" },
  ],
  copySnippets: [
    {
      label: "What I Did",
      text: "Problem identification & analysis, app prototyping, and live business pitching.",
    },
  ],
  tags: ["Pitching", "Strategy"],
  images: [{ src: compBusinessImg, caption: "Business Pitching Competition Demo (2023)" }],
};

export const BUSINESS_PITCH_CARD: EditorialProjectCard = {
  id: "business-pitch-2023",
  caseId: "business-pitch-2023",
  topLeftTag: "BUSINESS PITCH",
  topRightBadge: "2ND PLACE",
  kicker: "JUARA II · BUSINESS PITCHING DEMO",
  title: "OUR PRIORITY — BUSINESS PITCH",
  subtitle: "Problem Analysis, App Prototyping & Live Pitch Narrative",
  imageSrc: compBusinessImg,
  imagePosition: "center 22%",
};
