import { loadoutService } from '../services/loadout/loadoutService';
import { loadoutStoreAdapter } from '../store/loadout/loadoutStoreAdapter';
import { useLoadoutStore } from '../store/loadout/loadoutStore';
import { initialStats } from '../store/loadout/state';
import { EquipSlot, Career, ItemType } from '../types';
import { makeItem } from './factories';

function resetStore() {
  useLoadoutStore.setState((state: any) => ({
    ...state,
    loadouts: [],
    currentLoadoutId: null,
    sideLoadoutIds: { A: null, B: null },
    sideCareerLoadoutIds: { A: {}, B: {} },
    statsSummary: initialStats,
  }));
}

describe('Weapon slot rules', () => {
  beforeEach(() => resetStore());

  it('allows equipping EITHER_HAND weapon in main hand', async () => {
    const loadoutId = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const either = makeItem({ id: 'either1', slot: EquipSlot.EITHER_HAND, type: ItemType.SWORD });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, either);
    const lo = loadoutStoreAdapter.getLoadouts().find(l => l.id === loadoutId)!;
    expect(lo.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('either1');
  });

  it('blocks off-hand equip when main hand is flagged two-handed', async () => {
    const loadoutId = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const twoHand = makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, dps: 50, levelRequirement: 40, talismanSlots: 2, twoHanded: true });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, twoHand);
    const offHand = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
    await expect(loadoutService.updateItemForLoadout(loadoutId, EquipSlot.OFF_HAND, offHand)).rejects.toThrow(/two-handed weapon/i);
  });

  it('allows off-hand when a high-DPS main hand is not flagged two-handed', async () => {
    const loadoutId = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const main = makeItem({ id: 'main-dps', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, dps: 700, levelRequirement: 40, talismanSlots: 2, twoHanded: false });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, main);
    const offHand = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.OFF_HAND, offHand);
    const lo = loadoutStoreAdapter.getLoadouts().find(l => l.id === loadoutId)!;
    expect(lo.items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');
  });

  it('permits off-hand when main hand is one-handed', async () => {
    const loadoutId = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const main = makeItem({ id: 'main1', slot: EquipSlot.MAIN_HAND, type: ItemType.SWORD });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, main);
    const off = makeItem({ id: 'off1', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.OFF_HAND, off);
    const lo = loadoutStoreAdapter.getLoadouts().find(l => l.id === loadoutId)!;
    expect(lo.items[EquipSlot.OFF_HAND]?.item?.id).toBe('off1');
  });

  it('blocks a two-handed main hand while an off-hand is equipped and leaves both slots unchanged', async () => {
    const loadoutId = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const oneHand = makeItem({ id: '1h', slot: EquipSlot.MAIN_HAND, type: ItemType.SWORD, twoHanded: false });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, oneHand);
    const off = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.OFF_HAND, off);
    const twoHand = makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, dps: 50, twoHanded: true });
    await expect(loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, twoHand)).rejects.toThrow(/off-hand/i);
    const lo = loadoutStoreAdapter.getLoadouts().find(l => l.id === loadoutId)!;
    expect(lo.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('1h');
    expect(lo.items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');
  });

  it('allows a two-handed main hand when the off-hand is empty', async () => {
    const loadoutId = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const twoHand = makeItem({ id: '2h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, dps: 50, twoHanded: true });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, twoHand);
    const lo = loadoutStoreAdapter.getLoadouts().find(l => l.id === loadoutId)!;
    expect(lo.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('2h');
    expect(lo.items[EquipSlot.OFF_HAND]?.item).toBeNull();
  });

  it('still equips a one-handed weapon while an off-hand is present', async () => {
    const loadoutId = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const off = makeItem({ id: 'off', slot: EquipSlot.OFF_HAND, type: ItemType.SWORD });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.OFF_HAND, off);
    const oneHand = makeItem({ id: '1h', slot: EquipSlot.MAIN_HAND, type: ItemType.AXE, dps: 700, twoHanded: false });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, oneHand);
    const lo = loadoutStoreAdapter.getLoadouts().find(l => l.id === loadoutId)!;
    expect(lo.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('1h');
    expect(lo.items[EquipSlot.MAIN_HAND]?.item?.twoHanded).toBe(false);
    expect(lo.items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');
  });

  it('keeps staff-only careers requiring a staff, and still accepts a two-handed staff in an empty off-hand', async () => {
    const loadoutId = loadoutService.createLoadout('Test', 40, 80);
    loadoutStoreAdapter.setCareer(Career.BRIGHT_WIZARD);
    const sword = makeItem({ id: 'sword', slot: EquipSlot.MAIN_HAND, type: ItemType.SWORD, twoHanded: false, careerRestriction: [Career.BRIGHT_WIZARD] });
    await expect(loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, sword)).rejects.toThrow(/two-handed staff/i);
    const staff = makeItem({ id: 'staff', slot: EquipSlot.MAIN_HAND, type: ItemType.STAFF, dps: 50, twoHanded: true, careerRestriction: [Career.BRIGHT_WIZARD] });
    await loadoutService.updateItemForLoadout(loadoutId, EquipSlot.MAIN_HAND, staff);
    const lo = loadoutStoreAdapter.getLoadouts().find(l => l.id === loadoutId)!;
    expect(lo.items[EquipSlot.MAIN_HAND]?.item?.id).toBe('staff');
    expect(lo.items[EquipSlot.OFF_HAND]?.item).toBeNull();
  });
});
