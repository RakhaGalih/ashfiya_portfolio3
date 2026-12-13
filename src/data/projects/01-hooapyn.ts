import sosmedFeedImg from "../../assets/photos/projects/hooapyn/feed.png";
import sosmed1Img from "../../assets/photos/projects/hooapyn/sosmed1.png";
import sosmed3Img from "../../assets/photos/projects/hooapyn/sosmed3.png";
import sosmed4Img from "../../assets/photos/projects/hooapyn/sosmed4.png";
import reels1Video from "../../assets/videos/reels/reels1.mp4";
import reels2Video from "../../assets/videos/reels/reels2.mp4";
import reels3Video from "../../assets/videos/reels/reels3.mp4";
import type { CaseStudy, ReelAsset } from "./types";

export const HOOAPYN_SOSMED: ReelAsset[] = [
  {
    id: "reel-1",
    src: sosmed4Img,
    tag: "Reel · 1.7K Views",
    hook: "“My therapist said: You should chase what you love.”",
    videoSrc: reels1Video,
    reelCode: "DfQ8ZqbT2Gd",
    igUrl: "https://www.instagram.com/reel/DfQ8ZqbT2Gd/",
  },
  {
    id: "reel-2",
    src: sosmed3Img,
    tag: "Reel · 1.7K Views",
    hook: "“Toast!!” — Sweet & savory campus bite.",
    videoSrc: reels2Video,
    reelCode: "DfbIIitTiJ1",
    igUrl: "https://www.instagram.com/reel/DfbIIitTiJ1/",
  },
  {
    id: "reel-3",
    src: sosmed1Img,
    tag: "Reel · 2K Views",
    hook: "Park coffee & toast reel near Telkom University.",
    videoSrc: reels3Video,
    reelCode: "DfTV3NLz_FQ",
    igUrl: "https://www.instagram.com/reel/DfTV3NLz_FQ/",
  },
  {
    id: "feed-1",
    src: sosmedFeedImg,
    tag: "Carousel · 748 Views",
    hook: "“Get to Know Hooapyn!” — Brand intro slides.",
  },
];

export const HOOAPYN_PROJECT: CaseStudy = {
  id: "hooapyn-fb",
  issueNumber: "01",
  category: "social",
  categoryLabel: "F&B Social Media",
  title: "Hooapyn! Kawantawa",
  clientOrContext: "@hooapyn · Bojongsoang, Bandung",
  timeframe: "Oct – Nov",
  badgeText: "23.3K Engagements",
  badgeVariant: "success",
  summary:
    "Social copywriting, Reels hooks, and content editing for a delivery-only toast brand near Telkom University.",
  challenge:
    "Starting at 166 followers with delivery-only service, generic product shots weren't bringing new eyes.",
  process: [
    "Built short-form video hooks around campus humor and daily cravings.",
    "Paired casual Reels with a clear 4-slide 'Get to Know Hooapyn!' intro.",
    "Simplified the bio and WhatsApp link so viewers knew how to order in seconds.",
  ],
  impactHeadline: "23.3K engagements in 2 weeks (30 Oct – 9 Nov)",
  metrics: [
    { label: "2-Week Engagements", value: "23.3K" },
    { label: "30-Day Views", value: "23.2K" },
    { label: "Content Pieces", value: "> 10" },
    { label: "Top Reels", value: "1.7K – 2K" },
  ],
  copySnippets: [
    {
      label: "Reel Hook",
      text: "My therapist said: 'You should chase what you love.'",
      note: "1.7K organic views",
    },
    {
      label: "Carousel Intro",
      text: "Get to Know Hooapyn!",
      note: "4-slide brand story · 748 views",
    },
  ],
  tags: ["Social Copy", "Reels", "F&B"],
  externalUrl: "https://www.instagram.com/reel/DfTV3NLz_FQ/",
  externalLabel: "Watch on Instagram ↗",
  images: HOOAPYN_SOSMED.map((s) => ({
    src: s.src,
    caption: `${s.tag} — ${s.hook}`,
    videoSrc: s.videoSrc,
    reelCode: s.reelCode,
    igUrl: s.igUrl,
  })),
};
