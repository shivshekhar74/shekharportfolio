export interface Project {
  name: string;
  group: 0 | 1 | 2;
  category: string;
  owner: string;
  duration: string;
  status: string;
  description: string;
  features: string[];
  tags: string[];
  url: string;
  color: string;
  screens: string[];
  framedArtwork?: boolean;
  screenLabels?: string[];
  logo: string;
}
