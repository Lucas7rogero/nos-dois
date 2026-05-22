"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { nanoid } from "nanoid";
import type {
  CoupleBasics,
  CouplePersonality,
  CoupleStory,
  CreateStep,
  GeneratedContent,
  PhotoItem,
} from "./types";
import { CREATE_STEPS } from "./types";
import { generateNarrative } from "./narrative";

const emptyBasics: CoupleBasics = {
  partner1Name: "",
  partner2Name: "",
  nickname1: "",
  nickname2: "",
  metDate: "",
  relationshipDate: "",
  city: "",
  status: "namorando",
};

const emptyStory: CoupleStory = {
  howMet: "",
  bestMoment: "",
  challenge: "",
  whatILove: "",
  song: "",
  trip: "",
  memory: "",
};

const emptyPersonality: CouplePersonality = {
  apologizesFirst: "",
  slowReplier: "",
  picksMovie: "",
  moreJealous: "",
  lovesMore: "",
  arrivedSafe: "",
  sendsReels: "",
};

interface CreateStore {
  step: CreateStep;
  basics: CoupleBasics;
  story: CoupleStory;
  personality: CouplePersonality;
  photos: PhotoItem[];
  generated: GeneratedContent | null;
  retrospectiveId: string | null;
  slug: string | null;

  setStep: (step: CreateStep) => void;
  setBasics: (data: Partial<CoupleBasics>) => void;
  setStory: (data: Partial<CoupleStory>) => void;
  setPersonality: (data: Partial<CouplePersonality>) => void;
  addPhotos: (files: PhotoItem[]) => void;
  removePhoto: (id: string) => void;
  reorderPhotos: (from: number, to: number) => void;
  regeneratePreview: () => void;
  nextStep: () => void;
  prevStep: () => void;
  getProgress: () => number;
  reset: () => void;
}

export const useCreateStore = create<CreateStore>()(
  persist(
    (set, get) => ({
      step: "basics",
      basics: emptyBasics,
      story: emptyStory,
      personality: emptyPersonality,
      photos: [],
      generated: null,
      retrospectiveId: null,
      slug: null,

      setStep: (step) => set({ step }),

      setBasics: (data) =>
        set((s) => {
          const basics = { ...s.basics, ...data };
          return { basics, generated: generateNarrative(basics, s.story, s.personality) };
        }),

      setStory: (data) =>
        set((s) => {
          const story = { ...s.story, ...data };
          return { story, generated: generateNarrative(s.basics, story, s.personality) };
        }),

      setPersonality: (data) =>
        set((s) => {
          const personality = { ...s.personality, ...data };
          return {
            personality,
            generated: generateNarrative(s.basics, s.story, personality),
          };
        }),

      addPhotos: (items) =>
        set((s) => ({
          photos: [...s.photos, ...items].slice(0, 20),
        })),

      removePhoto: (id) =>
        set((s) => ({
          photos: s.photos.filter((p) => p.id !== id),
        })),

      reorderPhotos: (from, to) =>
        set((s) => {
          const photos = [...s.photos];
          const [item] = photos.splice(from, 1);
          photos.splice(to, 0, item);
          return { photos };
        }),

      regeneratePreview: () => {
        const { basics, story, personality } = get();
        set({ generated: generateNarrative(basics, story, personality) });
      },

      nextStep: () => {
        const idx = CREATE_STEPS.indexOf(get().step);
        if (idx < CREATE_STEPS.length - 1) {
          const next = CREATE_STEPS[idx + 1];
          get().regeneratePreview();
          set({ step: next });
        }
      },

      prevStep: () => {
        const idx = CREATE_STEPS.indexOf(get().step);
        if (idx > 0) {
          set({ step: CREATE_STEPS[idx - 1] });
        }
      },

      getProgress: () => {
        const idx = CREATE_STEPS.indexOf(get().step);
        return Math.round(((idx + 1) / CREATE_STEPS.length) * 100);
      },

      reset: () =>
        set({
          step: "basics",
          basics: emptyBasics,
          story: emptyStory,
          personality: emptyPersonality,
          photos: [],
          generated: null,
          retrospectiveId: null,
          slug: null,
        }),
    }),
    {
      name: "nos-dois-create",
      partialize: (s) => ({
        step: s.step,
        basics: s.basics,
        story: s.story,
        personality: s.personality,
        photos: s.photos,
        generated: s.generated,
        retrospectiveId: s.retrospectiveId,
        slug: s.slug,
      }),
    }
  )
);

export function ensureRetrospectiveId() {
  const state = useCreateStore.getState();
  if (!state.retrospectiveId) {
    const id = nanoid(12);
    const slug =
      slugify(
        `${state.basics.nickname1 || state.basics.partner1Name}-${state.basics.nickname2 || state.basics.partner2Name}`
      ) || id;
    useCreateStore.setState({ retrospectiveId: id, slug: `${slug}-${id.slice(0, 6)}` });
  }
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
