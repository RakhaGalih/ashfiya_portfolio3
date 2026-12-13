import kpiImg from "../../assets/photos/projects/ima_kpi/kpi.png";
import type { CaseStudy, EditorialProjectCard } from "./types";

export const IMA_KPI_ASSET = {
  src: kpiImg,
  tag: "IMA Sc Telkom University 2025",
  caption: "Quarterly KPI Dashboard managing 40 staff members across 6 divisions every 3 months.",
};

export const IMA_KPI_PROJECT: CaseStudy = {
  id: "ima-kpi-system",
  issueNumber: "07",
  category: "research",
  categoryLabel: "Organization Project",
  title: "Build KPI System — IMA Sc Telkom University",
  clientOrContext: "IMA Sc Telkom University · 2025",
  timeframe: "2025",
  badgeText: "40 Staff · Every 3 Months",
  badgeVariant: "neutral_400",
  summary:
    "Built the 2025 Dashboard KPI system for managing 40 staff members, evaluated every 3 months.",
  challenge:
    "Six divisions (Inti, HCM, ENE, ER, MCR, Database) needed one transparent quarterly evaluation scorecard.",
  process: [
    "Structured scoring around Attendance (Presensi), Tasks (Tugas), and Peer Review.",
    "Tracked individual and division KPI scores across 40 staff members every 3 months.",
  ],
  impactHeadline: "For managing 40 staff members · Managed every 3 months",
  metrics: [
    { label: "Staff Managed", value: "40 Members" },
    { label: "Review Cycle", value: "Every 3 Months" },
    { label: "Divisions", value: "6 Units" },
    { label: "Metrics", value: "3 Pillars" },
  ],
  copySnippets: [
    {
      label: "Organization Impact",
      text: "Dashboard KPI IMA Sc Telkom University 2025 — for managing 40 staff members, managed every 3 months.",
    },
  ],
  tags: ["KPI System", "Management", "Dashboard"],
  images: [
    { src: kpiImg, caption: "Dashboard KPI IMA Sc Telkom University 2025 (40 Staff)" },
  ],
};

export const IMA_KPI_CARD: EditorialProjectCard = {
  id: "ima-kpi-system",
  caseId: "ima-kpi-system",
  topLeftTag: "ORGANIZATION SYSTEM",
  topRightBadge: "40 STAFF · 6 DIVISIONS",
  kicker: "IMA SC TELKOM UNIVERSITY · QUARTERLY SCORECARD",
  title: "BUILD KPI SYSTEM — IMA SC TELKOM",
  subtitle: "End-to-End Performance Evaluation Dashboard Managed Every 3 Months",
  imageSrc: kpiImg,
  imagePosition: "center top",
};
