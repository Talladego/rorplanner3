import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { GetCharacterDocument, GetCharactersDocument } from '../generated/graphql';
import { loadoutService } from '../services/loadout/loadoutService';
import { loadoutStoreAdapter } from '../store/loadout/loadoutStoreAdapter';
import { useLoadoutStore } from '../store/loadout/loadoutStore';
import { initialStats } from '../store/loadout/state';
import { EquipSlot } from '../types';

const importedItem = {
  twoHanded: true as boolean,
  dps: 50,
};

const importedOffHand = {
  include: false,
};

vi.mock('../lib/apollo-client', () => {
  return {
    default: {
      query: vi.fn(async ({ query }) => {
        if (query === GetCharactersDocument) {
          return {
            data: {
              characters: {
                edges: [{ node: { id: 'char-1', name: 'Teefz' } }],
              },
            },
          };
        }
        if (query === GetCharacterDocument) {
          return {
            data: {
              character: {
                id: 'char-1',
                name: 'Teefz',
                level: 40,
                renownRank: 80,
                career: 'SLAYER',
                items: [
                  {
                    equipSlot: 'MAIN_HAND',
                    item: {
                      id: 'axe-1',
                      name: 'Big Axe',
                      description: '',
                      type: 'AXE',
                      slot: 'MAIN_HAND',
                      rarity: 'RARE',
                      armor: 0,
                      dps: importedItem.dps,
                      speed: 40,
                      levelRequirement: 40,
                      renownRankRequirement: 0,
                      itemLevel: 40,
                      uniqueEquipped: false,
                      twoHanded: importedItem.twoHanded,
                      stats: [],
                      careerRestriction: [],
                      raceRestriction: [],
                      iconUrl: '',
                      talismanSlots: 0,
                      itemSet: null,
                      abilities: [],
                      buffs: [],
                    },
                    talismans: [],
                  },
                  ...(importedOffHand.include ? [{
                    equipSlot: 'OFF_HAND',
                    item: {
                      id: 'off-1',
                      name: 'Side Blade',
                      description: '',
                      type: 'SWORD',
                      slot: 'OFF_HAND',
                      rarity: 'RARE',
                      armor: 0,
                      dps: 20,
                      speed: 40,
                      levelRequirement: 40,
                      renownRankRequirement: 0,
                      itemLevel: 40,
                      uniqueEquipped: false,
                      twoHanded: false,
                      stats: [],
                      careerRestriction: [],
                      raceRestriction: [],
                      iconUrl: '',
                      talismanSlots: 1,
                      itemSet: null,
                      abilities: [],
                      buffs: [],
                    },
                    talismans: [{
                      id: 'tal-off',
                      name: 'Off Talisman',
                      description: '',
                      type: 'ENHANCEMENT',
                      slot: 'NONE',
                      rarity: 'COMMON',
                      armor: 0,
                      dps: 0,
                      speed: 0,
                      levelRequirement: 1,
                      renownRankRequirement: 0,
                      itemLevel: 1,
                      uniqueEquipped: false,
                      twoHanded: false,
                      stats: [],
                      careerRestriction: [],
                      raceRestriction: [],
                      iconUrl: '',
                      talismanSlots: 0,
                      itemSet: null,
                      abilities: [],
                      buffs: [],
                    }],
                  }] : []),
                ],
              },
            },
          };
        }
        throw new Error('Unexpected query document');
      }),
    },
  };
});

function resetStore() {
  useLoadoutStore.setState((state) => ({
    ...state,
    loadouts: [],
    currentLoadoutId: null,
    sideLoadoutIds: { A: null, B: null },
    sideCareerLoadoutIds: { A: {}, B: {} },
    statsSummary: initialStats,
  }));
}

describe('character import twoHanded', () => {
  beforeEach(() => {
    resetStore();
    importedItem.twoHanded = true;
    importedItem.dps = 50;
    importedOffHand.include = false;
  });
  afterEach(() => {
    vi.clearAllMocks();
  });

  it('copies the API flag onto the imported item', async () => {
    await loadoutService.loadFromNamedCharacter('Teefz');
    const loadout = loadoutStoreAdapter.getCurrentLoadout();
    expect(loadout?.items[EquipSlot.MAIN_HAND]?.item?.twoHanded).toBe(true);
    expect(loadout?.items[EquipSlot.MAIN_HAND]?.item?.dps).toBe(50);
  });

  it('stores a high-DPS weapon as one-handed when the API flag is false', async () => {
    importedItem.twoHanded = false;
    importedItem.dps = 700;
    await loadoutService.loadFromNamedCharacter('Teefz');
    const item = loadoutStoreAdapter.getCurrentLoadout()?.items[EquipSlot.MAIN_HAND]?.item;
    expect(item?.dps).toBe(700);
    expect(item?.twoHanded).toBe(false);
  });

  it('keeps a two-handed main hand and skips the off-hand when an import contains both', async () => {
    importedOffHand.include = true;
    await loadoutService.loadFromNamedCharacter('Teefz');
    const items = loadoutStoreAdapter.getCurrentLoadout()?.items;
    expect(items?.[EquipSlot.MAIN_HAND]?.item?.id).toBe('axe-1');
    expect(items?.[EquipSlot.MAIN_HAND]?.item?.twoHanded).toBe(true);
    expect(items?.[EquipSlot.OFF_HAND]?.item).toBeNull();
    expect(items?.[EquipSlot.OFF_HAND]?.talismans ?? []).toEqual([]);
  });

  it('imports an off-hand when the main hand is not two-handed', async () => {
    importedItem.twoHanded = false;
    importedOffHand.include = true;
    await loadoutService.loadFromNamedCharacter('Teefz');
    const items = loadoutStoreAdapter.getCurrentLoadout()?.items;
    expect(items?.[EquipSlot.MAIN_HAND]?.item?.id).toBe('axe-1');
    expect(items?.[EquipSlot.MAIN_HAND]?.item?.twoHanded).toBe(false);
    expect(items?.[EquipSlot.OFF_HAND]?.item?.id).toBe('off-1');
    expect(items?.[EquipSlot.OFF_HAND]?.talismans?.[0]?.id).toBe('tal-off');
  });
});
