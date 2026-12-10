import { create } from 'zustand';
import type { CostOption } from '../../services/loadout/itemCosts';

export interface ItemCostRecord {
  status: 'ready' | 'error';
  /** Normalized options before realm filtering. Empty means the item is not sold by a vendor. */
  options: CostOption[];
  /** The vendor page stopped before soldByVendors.totalCount. Prices may be incomplete. */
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
