import ashfiyaPortrait from "../assets/photos/profile/ASHFIYA's Photo.png";
import {
  FEATURED_CASE_STUDIES,
  FEATURED_WORKS,
  type FeaturedArticle,
  type FeaturedWorkEntry,
} from "./featured";
import { GOODSTATS_PROFILE_URL } from "./featured/goodstats";
import { PROJECT_CASE_STUDIES, type CaseStudy } from "./projects";

export {
  FEATURED_WORKS,
  GOODSTATS_PROFILE_URL,
  type FeaturedArticle,
  type FeaturedWorkEntry,
};

export {
  OTHER_PROJECTS,
  type CaseStudy,
  type CopySnippet,
  type EditorialProjectCard,
  type ReelAsset,
  type WorkCategory,
  type WorkMetric,
} from "./projects";

export const CASE_STUDIES: CaseStudy[] = [
  ...FEATURED_CASE_STUDIES,
  ...PROJECT_CASE_STUDIES,
];

export const ASSETS = {
  portrait: ashfiyaPortrait,
};

export const PROFILE = {
  brandTitle: "Ashfiya's Portfolio",
  roleLabel: "Copywriter",
  fullName: "Dilla Agustin Nurul Ashfiya",
  degree: "S-2 Manajemen · Telkom University",
  location: "Bandung, Indonesia",
  motto: "Terbang, bebas dan lepas.",
  bioQuote:
    "A curious, research-driven problem solver who enjoys exploring complex information, uncovering insights, and translating them into meaningful stories, strategies, and solutions.",
};

export const CONTACT_INFO = {
  email: "daylxyz2330@gmail.com",
  cvUrl: "/CV-Dilla-Agustin-Nurul-Ashfiya.pdf",
  instagramHandle: "@dashfiya_",
  instagramUrl: "https://www.instagram.com/dashfiya_",
  linkedinLabel: "Dilla Agustin",
  linkedinUrl: "https://www.linkedin.com/in/dilla-agustin/",
  goodstatsLabel: "GoodStats",
  goodstatsUrl: GOODSTATS_PROFILE_URL,
};
