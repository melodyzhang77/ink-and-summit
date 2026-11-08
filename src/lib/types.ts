export type Language = "en" | "cn";

export type Topology = "flower" | "tree" | "shrub" | "river";

export interface Method {
  id: string;
  titleEn: string;
  titleCn: string;
  summaryEn: string;
  summaryCn: string;
  howEn: string;
  howCn: string;
  sampleEn: string;
  sampleCn: string;
  scholar: string;
  paperUrl: string;
  topology: Topology;
  /** Percentage coordinates on the map, 0–100 (x: left→right, y: top→bottom). */
  x: number;
  y: number;
}
