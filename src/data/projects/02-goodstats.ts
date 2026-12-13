import article1Img from "../../assets/photos/projects/goodstats/article1.png";
import article2Img from "../../assets/photos/projects/goodstats/article2.png";
import article3Img from "../../assets/photos/projects/goodstats/article3.png";
import articleProfileImg from "../../assets/photos/projects/goodstats/profile.png";
import type { CaseStudy } from "./types";

export const GOODSTATS_PROFILE_URL = "https://goodstats.id/u/daylxyz2330?page=8";

export const GOODSTATS_ARTICLES = [
  {
    src: articleProfileImg,
    tag: "Author Profile · Joined 8 Oct 2024",
    title: "Dilla Agustin Nurul Ashfiya — GoodStats",
    caption: "Dilla Agustin Nurul Ashfiya · 80 published articles · 70K+ total readers.",
    url: GOODSTATS_PROFILE_URL,
  },
  {
    src: article1Img,
    tag: "Nasional · 9 Mei 2025",
    title: "Rata-Rata Upah Buruh Indonesia Februari 2025, Sektor Mana Paling Tinggi?",
    caption: "BPS Rp3,09 juta/bulan · “Apa kabar dompet para buruh Indonesia di tahun 2025?”",
    url: GOODSTATS_PROFILE_URL,
  },
  {
    src: article3Img,
    tag: "Ekonomi & Bisnis · 15 Mei 2025",
    title: "Perusahaan Makanan Terbesar Indonesia: Siapa Pimpin Pasar?",
    caption: "USDA report covering 8,593 food & beverage producers.",
    url: GOODSTATS_PROFILE_URL,
  },
  {
    src: article2Img,
    tag: "Sosial · 10 Juli 2025",
    title: "Kasus Intoleransi di Indonesia: Jumlah, Penyebab, Pelaku dan Contohnya",
    caption: "477 events and 731 cases tracked across 2023–2024.",
    url: GOODSTATS_PROFILE_URL,
  },
];

export const GOODSTATS_PROJECT: CaseStudy = {
  id: "goodstats-editorial",
  issueNumber: "02",
  category: "editorial",
  categoryLabel: "Data Journalism",
  title: "GoodStats Indonesia",
  clientOrContext: "Data Journalist · Joined Oct 2024",
  timeframe: "2024 – 2025",
  badgeText: "Top 3 Best Intern",
  badgeVariant: "success",
  summary:
    "80 published articles turning BPS, USDA, and national survey data into clear, everyday stories.",
  challenge:
    "Public datasets are accurate but dry. Headlines and leads needed context people could feel right away.",
  process: [
    "Pulled primary numbers from BPS, USDA, and social trend reports.",
    "Opened stories with plain questions—like asking how workers' wallets fared in 2025.",
  ],
  impactHeadline: "80 articles · 70K+ readers · 14K peak views",
  metrics: [
    { label: "Published", value: "80 Articles" },
    { label: "Total Readers", value: "70K+" },
    { label: "Peak Views", value: "14K" },
    { label: "Recognition", value: "Top 3 Intern" },
  ],
  copySnippets: [
    {
      label: "Nasional · 9 Mei 2025",
      text: "Rata-Rata Upah Buruh Indonesia Februari 2025, Sektor Mana Paling Tinggi?",
      note: "“Apa kabar dompet para buruh Indonesia di tahun 2025?”",
    },
    {
      label: "Ekonomi & Bisnis · 15 Mei 2025",
      text: "Perusahaan Makanan Terbesar Indonesia: Siapa Pimpin Pasar?",
      note: "8,593 food & beverage producers (USDA)",
    },
  ],
  tags: ["Data Journalism", "Headlines", "Editorial"],
  externalUrl: GOODSTATS_PROFILE_URL,
  externalLabel: "Read on GoodStats ↗",
  images: GOODSTATS_ARTICLES.map((a) => ({
    src: a.src,
    caption: `${a.tag} — ${a.title}`,
  })),
};
