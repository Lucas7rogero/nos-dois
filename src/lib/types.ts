export type RelationshipStatus =
  | "namorando"
  | "noivos"
  | "casados"
  | "ficando"
  | "distancia";

export interface CoupleBasics {
  partner1Name: string;
  partner2Name: string;
  nickname1: string;
  nickname2: string;
  metDate: string;
  relationshipDate: string;
  city: string;
  status: RelationshipStatus;
}

export interface CoupleStory {
  howMet: string;
  bestMoment: string;
  challenge: string;
  whatILove: string;
  song: string;
  trip: string;
  memory: string;
}

export interface CouplePersonality {
  apologizesFirst: string;
  slowReplier: string;
  picksMovie: string;
  moreJealous: string;
  lovesMore: string;
  arrivedSafe: string;
  sendsReels: string;
}

export interface PhotoItem {
  id: string;
  url: string;
  caption?: string;
}

export interface GeneratedChapter {
  title: string;
  content: string;
}

export interface GeneratedStat {
  label: string;
  value: string;
  emoji: string;
}

export interface GeneratedContent {
  coverTitle: string;
  subtitle: string;
  chapters: GeneratedChapter[];
  stats: GeneratedStat[];
  shareableQuotes: string[];
  finalMessage: string;
}

export interface Retrospective {
  id: string;
  slug: string;
  createdAt: string;
  paid: boolean;
  basics: CoupleBasics;
  story: CoupleStory;
  personality: CouplePersonality;
  photos: PhotoItem[];
  generated?: GeneratedContent;
}

export type CreateStep =
  | "basics"
  | "story-met"
  | "story-moment"
  | "story-challenge"
  | "story-love"
  | "story-song"
  | "story-trip"
  | "story-memory"
  | "photos"
  | "personality-apologizes"
  | "personality-reply"
  | "personality-movie"
  | "personality-jealous"
  | "personality-loves"
  | "personality-safe"
  | "personality-reels"
  | "preview"
  | "checkout";

export const CREATE_STEPS: CreateStep[] = [
  "basics",
  "story-met",
  "story-moment",
  "story-challenge",
  "story-love",
  "story-song",
  "story-trip",
  "story-memory",
  "photos",
  "personality-apologizes",
  "personality-reply",
  "personality-movie",
  "personality-jealous",
  "personality-loves",
  "personality-safe",
  "personality-reels",
  "preview",
  "checkout",
];

export const PRICE_BRL = 9.9;
