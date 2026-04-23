export type ArcKey =
  | "East"
  | "Alabasta"
  | "Skypiea"
  | "Water7"
  | "Thriller"
  | "Marineford";

export interface ArcInfo {
  label: string;
  cls:   string;
  color: string;
  text:  string;
}

export type StatTag = [label: string, value: string];

export interface Island {
  name: string;
  arc:  ArcKey;
  icon: string;
  ep:   string;
  desc: string;
  tags: StatTag[];
}
