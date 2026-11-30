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
});
