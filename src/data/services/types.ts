export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: "chart" | "reel" | "search" | "sparkle" | "target" | "pitch";
  order?: number;
}
