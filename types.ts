export interface Chapter {
  id: number;
  title: string;
  url: string;
}

export interface Subject {
  id: string;
  code: string;
  name: string;
  icon: string;
  color: string;
  image: string; // URL for the background image
}

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  subject: string;
  chapter: string;
  rank: number;
}