export interface Satellite {
  name: string;
  speed: number;
  radius: number;
  color: string;
}

export interface DramaProject {
  id: string;
  title: string;
  role: string;
  size: number;
  color: string;
  borderColor: string;
  glowColor: string;
  desc: string;
  rating?: string;
  year: string;
  tags: string[];
  satellites: Satellite[];
  stats: {
    sweetness: number;
    breakthrough: number;
    popularity: number;
  };
}

export interface Milestone {
  year: string;
  event: string;
  detail: string;
}
