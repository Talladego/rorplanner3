import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { loadoutService } from '../services/loadout/loadoutService';
import { loadoutStoreAdapter } from '../store/loadout/loadoutStoreAdapter';
import { useLoadoutStore } from '../store/loadout/loadoutStore';
import { initialStats } from '../store/loadout/state';
import { urlService } from '../services/loadout/urlService';
import { Career, EquipSlot, ItemType, Race, type Loadout, type LoadoutItem } from '../types';
import { makeItem } from './factories';
import { UNEQUIP_OFF_HAND_FIRST } from '../utils/items';
import { setBlockInvalidItems } from '../services/ui/selectorPrefs';

function resetStore() {
  useLoadoutStore.setState((state) => ({
    ...state,
    loadouts: [],
    currentLoadoutId: null,
    activeSide: 'A',
    sideLoadoutIds: { A: null, B: null },
    sideCareerLoadoutIds: { A: {}, B: {} },
    statsSummary: initialStats,
  }));
}

function blankItems(): Record<EquipSlot, LoadoutItem> {
  const items = {} as Record<EquipSlot, LoadoutItem>;
  for (const slot of Object.values(EquipSlot)) items[slot] = { item: null, talismans: [] };
  return items;
}

function installWindow(): void {
  const g = globalThis as unknown as {
    window: { location: { href: string; hash: string; search: string } };
  };
  g.window = { location: { href: 'https://rorplanner.pages.dev/', hash: '', search: '' } };
}

describe('two-hand and off-hand store guard', () => {
  beforeEach(() => resetStore());

  it('refuses a two-handed main hand in the store while an off-hand is slotted, even when service validation is bypassed', async () => {
    const id = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const oneHand = makeItem({ id: '1h', slot: EquipSlot.MAIN_HAND, type: ItemType.SWORD, twoHanded: false });
    const off = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
    const twoHand = makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, twoHanded: true });
    await loadoutService.updateItemForLoadout(id, EquipSlot.MAIN_HAND, oneHand);
    await loadoutService.updateItemForLoadout(id, EquipSlot.OFF_HAND, off);

    loadoutService.beginBulkApply();
    try {
      await loadoutService.updateItemForLoadout(id, EquipSlot.MAIN_HAND, twoHand);
    } finally {
      loadoutService.endBulkApply();
    }
    loadoutStoreAdapter.setItemForLoadout(id, EquipSlot.MAIN_HAND, twoHand);

    const items = loadoutStoreAdapter.getLoadouts().find(l => l.id === id)!.items;
    expect(items[EquipSlot.MAIN_HAND]?.item?.id).toBe('1h');
    expect(items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');
  });

  it('reports the unequip reason when block-invalid is off and does not clear the off-hand', async () => {
    setBlockInvalidItems(false);
    try {
      const id = loadoutService.createLoadout('Test', 40, 80);
      loadoutStoreAdapter.setCareer(Career.SLAYER);
      const oneHand = makeItem({ id: '1h', slot: EquipSlot.MAIN_HAND, type: ItemType.SWORD, twoHanded: false });
      const off = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
      const twoHand = makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, twoHanded: true });
      await loadoutService.updateItemForLoadout(id, EquipSlot.MAIN_HAND, oneHand);
      await loadoutService.updateItemForLoadout(id, EquipSlot.OFF_HAND, off);
      await expect(loadoutService.updateItemForLoadout(id, EquipSlot.MAIN_HAND, twoHand)).rejects.toThrow(UNEQUIP_OFF_HAND_FIRST);
      const items = loadoutStoreAdapter.getLoadouts().find(l => l.id === id)!.items;
      expect(items[EquipSlot.MAIN_HAND]?.item?.id).toBe('1h');
      expect(items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');
    } finally {
      setBlockInvalidItems(true);
    }
  });

  it('reports the career or race reason when that, not the off-hand, is why a two-hander cannot equip', async () => {
    setBlockInvalidItems(false);
    try {
      const id = loadoutService.createLoadout('Test', 40, 80);
      loadoutStoreAdapter.setCareer(Career.SLAYER);
      const off = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
      await loadoutService.updateItemForLoadout(id, EquipSlot.OFF_HAND, off);
      const careerLocked = makeItem({
        id: 'career-2h',
        slot: EquipSlot.MAIN_HAND,
        type: ItemType.AXE,
        twoHanded: true,
        careerRestriction: [Career.CHOPPA],
      });
      await expect(loadoutService.updateItemForLoadout(id, EquipSlot.MAIN_HAND, careerLocked)).rejects.toThrow('Not usable by this career');
      const raceLocked = makeItem({
        id: 'race-2h',
        slot: EquipSlot.MAIN_HAND,
        type: ItemType.AXE,
        twoHanded: true,
        raceRestriction: [Race.EMPIRE],
      });
      await expect(loadoutService.updateItemForLoadout(id, EquipSlot.MAIN_HAND, raceLocked)).rejects.toThrow('Not usable by this race');
      const items = loadoutStoreAdapter.getLoadouts().find(l => l.id === id)!.items;
      expect(items[EquipSlot.MAIN_HAND]?.item).toBeNull();
      expect(items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');
    } finally {
      setBlockInvalidItems(true);
    }
  });

  it('refuses an off-hand write in the store while a two-handed main hand is equipped', async () => {
    const id = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const twoHand = makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, twoHanded: true });
    const off = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD, talismanSlots: 1 });
    const talisman = makeItem({ id: 'tal', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT });
    await loadoutService.updateItemForLoadout(id, EquipSlot.MAIN_HAND, twoHand);

    loadoutService.beginBulkApply();
    try {
      await loadoutService.updateItemForLoadout(id, EquipSlot.OFF_HAND, off);
      await loadoutService.updateTalismanForLoadout(id, EquipSlot.OFF_HAND, 0, talisman);
    } finally {
      loadoutService.endBulkApply();
    }

    const items = loadoutStoreAdapter.getLoadouts().find(l => l.id === id)!.items;
    expect(items[EquipSlot.MAIN_HAND]?.item?.id).toBe('2h');
    expect(items[EquipSlot.OFF_HAND]?.item).toBeNull();
    expect(items[EquipSlot.OFF_HAND]?.talismans ?? []).toEqual([]);
  });

  it('keeps the two-handed weapon and drops the off-hand when copying an illegal snapshot', () => {
    const sourceId = loadoutService.createLoadout('Source', 40, 80);
    const targetId = loadoutService.createLoadout('Target', 40, 80);
    const twoHand = makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, twoHanded: true });
    const off = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
    const talisman = makeItem({ id: 'tal-off', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT });
    useLoadoutStore.setState((state) => ({
      ...state,
      loadouts: state.loadouts.map((l) => l.id === sourceId ? {
        ...l,
        items: {
          ...l.items,
          [EquipSlot.MAIN_HAND]: { item: twoHand, talismans: [] },
          [EquipSlot.OFF_HAND]: { item: off, talismans: [talisman] },
        },
      } : l),
    }));

    loadoutStoreAdapter.copyLoadoutOnto(targetId, sourceId);
    const target = loadoutStoreAdapter.getLoadouts().find(l => l.id === targetId)!;
    const source = loadoutStoreAdapter.getLoadouts().find(l => l.id === sourceId)!;
    expect(target.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('2h');
    expect(target.items[EquipSlot.OFF_HAND]?.item).toBeNull();
    expect(target.items[EquipSlot.OFF_HAND]?.talismans).toEqual([]);
    expect(source.items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');

    const clonedId = loadoutService.cloneLoadout(sourceId, 'Clone');
    const cloned = loadoutStoreAdapter.getLoadouts().find(l => l.id === clonedId)!;
    expect(cloned.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('2h');
    expect(cloned.items[EquipSlot.OFF_HAND]?.item).toBeNull();
  });

  it('copies a one-handed main hand together with its off-hand', () => {
    const sourceId = loadoutService.createLoadout('Source', 40, 80);
    const targetId = loadoutService.createLoadout('Target', 40, 80);
    const oneHand = makeItem({ id: '1h', slot: EquipSlot.MAIN_HAND, type: ItemType.SWORD, twoHanded: false });
    const off = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
    loadoutStoreAdapter.setItemForLoadout(sourceId, EquipSlot.MAIN_HAND, oneHand);
    loadoutStoreAdapter.setItemForLoadout(sourceId, EquipSlot.OFF_HAND, off);
    loadoutStoreAdapter.copyLoadoutOnto(targetId, sourceId);
    const target = loadoutStoreAdapter.getLoadouts().find(l => l.id === targetId)!;
    expect(target.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('1h');
    expect(target.items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');
  });
});

describe('share link two-hand and off-hand', () => {
  const originalGetSearchParams = urlService.getSearchParams.bind(urlService);
  const originalAuto = urlService.isAutoUpdateEnabled();

  beforeEach(() => {
    resetStore();
    installWindow();
    urlService.setAutoUpdateEnabled(false);
  });

  afterEach(() => {
    urlService.getSearchParams = originalGetSearchParams;
    urlService.setAutoUpdateEnabled(originalAuto);
    urlService.setNavigationHandlingEnabled(false);
    vi.restoreAllMocks();
    loadoutService.endBulkApply();
  });

  function shareQuery(loadout: Loadout): string {
    const url = urlService.buildCompareShareUrl(loadout, null);
    return url.split('#/?')[1] ?? '';
  }

  it('keeps the two-handed main hand and skips the off-hand even when the off-hand fetch resolves first', async () => {
    const calls: string[] = [];
    vi.spyOn(loadoutService, 'getItemWithDetails').mockImplementation(async (id: string) => {
      calls.push(id);
      if (id === '2h') {
        await new Promise((resolve) => setTimeout(resolve, 20));
        return makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, twoHanded: true, talismanSlots: 1 });
      }
      if (id === '2h-tal') return makeItem({ id: '2h-tal', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT });
      if (id === 'off') return makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD, talismanSlots: 1 });
      if (id === 'off-tal') return makeItem({ id: 'off-tal', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT });
      if (id === 'helm') return makeItem({ id: 'helm', slot: EquipSlot.HELM, type: ItemType.MEDIUM_ARMOR });
      return null;
    });

    const items = blankItems();
    items[EquipSlot.MAIN_HAND] = {
      item: makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, twoHanded: true }),
      talismans: [makeItem({ id: '2h-tal', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT })],
    };
    items[EquipSlot.OFF_HAND] = {
      item: makeItem({ id: 'off', slot: EquipSlot.OFF_HAND }),
      talismans: [makeItem({ id: 'off-tal', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT })],
    };
    items[EquipSlot.HELM] = {
      item: makeItem({ id: 'helm', slot: EquipSlot.HELM, type: ItemType.MEDIUM_ARMOR }),
      talismans: [],
    };
    const qs = shareQuery({
      id: 'lo',
      name: 'lo',
      career: Career.SLAYER,
      level: 40,
      renownRank: 80,
      items,
    });
    urlService.getSearchParams = () => new URLSearchParams(qs);
    await urlService.handleCompareFromUrl();

    const loaded = loadoutStoreAdapter.getLoadoutForSide('A');
    expect(loaded?.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('2h');
    expect(loaded?.items[EquipSlot.MAIN_HAND]?.item?.twoHanded).toBe(true);
    expect(loaded?.items[EquipSlot.MAIN_HAND]?.talismans?.[0]?.id).toBe('2h-tal');
    expect(loaded?.items[EquipSlot.OFF_HAND]?.item).toBeNull();
    expect(loaded?.items[EquipSlot.OFF_HAND]?.talismans ?? []).toEqual([]);
    expect(loaded?.items[EquipSlot.HELM]?.item?.id).toBe('helm');
    expect(calls.indexOf('off')).toBeGreaterThanOrEqual(0);
    expect(calls.indexOf('2h')).toBeGreaterThanOrEqual(0);
  });

  it('with URL navigation on, a shared two-handed main hand replaces a leftover off-hand', async () => {
    urlService.setNavigationHandlingEnabled(true);
    expect(urlService.isNavigationHandlingEnabled()).toBe(true);
    const id = loadoutService.ensureSideLoadout('A');
    const stale = makeItem({ id: 'stale-off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD, talismanSlots: 1 });
    const staleTalisman = makeItem({ id: 'stale-tal', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT });
    loadoutStoreAdapter.setItemForLoadout(id, EquipSlot.OFF_HAND, stale);
    loadoutStoreAdapter.setTalismanForLoadout(id, EquipSlot.OFF_HAND, 0, staleTalisman);

    vi.spyOn(loadoutService, 'getItemWithDetails').mockImplementation(async (itemId: string) => {
      if (itemId === '2h') {
        return makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, twoHanded: true });
      }
      return null;
    });

    const items = blankItems();
    items[EquipSlot.MAIN_HAND] = {
      item: makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, twoHanded: true }),
      talismans: [],
    };
    const qs = shareQuery({
      id: 'lo',
      name: 'lo',
      career: Career.SLAYER,
      level: 40,
      renownRank: 80,
      items,
    });
    urlService.getSearchParams = () => new URLSearchParams(qs);
    await urlService.handleCompareFromUrl();

    const loaded = loadoutStoreAdapter.getLoadoutForSide('A');
    expect(loaded?.id).toBe(id);
    expect(loaded?.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('2h');
    expect(loaded?.items[EquipSlot.MAIN_HAND]?.item?.twoHanded).toBe(true);
    expect(loaded?.items[EquipSlot.OFF_HAND]?.item).toBeNull();
    expect(loaded?.items[EquipSlot.OFF_HAND]?.talismans ?? []).toEqual([]);
  });

  it('loads the rest of a share link when a Beastlord piece is missing', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    vi.spyOn(loadoutService, 'getItemWithDetails').mockImplementation(async (id: string) => {
      if (id === '999001') throw new Error('Item 999001 not found');
      if (id === '907280') return makeItem({ id: '907280', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT });
      if (id === '1925') return makeItem({ id: '1925', name: 'Beastlord Greathelm', slot: EquipSlot.HELM, type: ItemType.HEAVY_ARMOR });
      if (id === '1901') return makeItem({ id: '1901', name: 'Beastlord Klad', slot: EquipSlot.BODY, type: ItemType.HEAVY_ARMOR });
      if (id === '2021') return makeItem({ id: '2021', name: 'Beastlord Warchain', slot: EquipSlot.JEWELLERY1, type: ItemType.ACCESSORY });
      if (id === '193') return makeItem({ id: '193', slot: EquipSlot.NONE, type: ItemType.ENHANCEMENT });
      return null;
    });
    const legacy = [
      'a.c=0', 'a.l=40', 'a.r=80',
      'a.i.hm=1925', 'a.i.bd=1901', 'a.i.j1=2021', 'a.t.j1.0=193',
      'a.i.bt=999001', 'a.t.bt.0=907280',
    ].join('&');
    urlService.getSearchParams = () => new URLSearchParams(legacy);
    await expect(urlService.handleCompareFromUrl()).resolves.toBeUndefined();
    const loaded = loadoutStoreAdapter.getLoadoutForSide('A');
    expect(loaded?.career).toBe(Career.IRON_BREAKER);
    expect(loaded?.items[EquipSlot.HELM]?.item?.id).toBe('1925');
    expect(loaded?.items[EquipSlot.BODY]?.item?.id).toBe('1901');
    expect(loaded?.items[EquipSlot.JEWELLERY1]?.item?.id).toBe('2021');
    expect(loaded?.items[EquipSlot.JEWELLERY1]?.talismans?.[0]?.id).toBe('193');
    expect(loaded?.items[EquipSlot.BOOTS]?.item ?? null).toBeNull();
    expect(loaded?.items[EquipSlot.BOOTS]?.talismans ?? []).toEqual([]);
    expect(warn).toHaveBeenCalled();
    warn.mockRestore();
  });

  it('loads a one-handed main hand and an off-hand from a share link', async () => {
    vi.spyOn(loadoutService, 'getItemWithDetails').mockImplementation(async (id: string) => {
      if (id === '1h') return makeItem({ id: '1h', slot: EquipSlot.MAIN_HAND, type: ItemType.SWORD, twoHanded: false });
      if (id === 'off') return makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
      return null;
    });
    const items = blankItems();
    items[EquipSlot.MAIN_HAND] = { item: makeItem({ id: '1h', slot: EquipSlot.MAIN_HAND, twoHanded: false }), talismans: [] };
    items[EquipSlot.OFF_HAND] = { item: makeItem({ id: 'off', slot: EquipSlot.OFF_HAND }), talismans: [] };
    const qs = shareQuery({
      id: 'lo',
      name: 'lo',
      career: Career.SLAYER,
      level: 40,
      renownRank: 80,
      items,
    });
    urlService.getSearchParams = () => new URLSearchParams(qs);
    await urlService.handleCompareFromUrl();
    const loaded = loadoutStoreAdapter.getLoadoutForSide('A');
    expect(loaded?.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('1h');
    expect(loaded?.items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');
  });
});
