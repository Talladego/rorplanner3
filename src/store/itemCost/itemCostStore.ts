import { create } from 'zustand';
import type { ChapterSource, CostOption, QuestSource } from '../../services/loadout/itemCosts';

export interface ItemCostRecord {
  status: 'ready' | 'error';
  /** Normalized options before realm filtering. Empty means the item is not sold by a vendor. */
  options: CostOption[];
  /** Quests that reward the item, before realm and career filtering. */
  quests?: QuestSource[];
  /** rewardedFromQuests.totalCount, which can be larger than the fetched page. */
  questTotal?: number;
  /** How many quest nodes this page returned. */
  questFetched?: number;
  /** Influence chapters that reward the item, before realm filtering. */
  chapters?: ChapterSource[];
  /** rewardedFromChapters.totalCount, which can be larger than the fetched page. */
  chapterTotal?: number;
  /** How many chapter nodes this page returned. */
  chapterFetched?: number;
  /** A vendor, quest, or chapter page stopped before its totalCount. */
  truncated?: boolean;
}

interface ItemCostState {
  byId: Record<string, ItemCostRecord>;
  upsert: (records: Record<string, ItemCostRecord>) => void;
  reset: () => void;
}

export const useItemCostStore = create<ItemCostState>((set) => ({
  byId: {},
  upsert: (records) => set((state) => ({ byId: { ...state.byId, ...records } })),
  reset: () => set({ byId: {} }),
}));
