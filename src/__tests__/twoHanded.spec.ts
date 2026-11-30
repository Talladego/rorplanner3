import { describe, expect, it } from 'vitest';
import { EquipSlot, ItemRarity, ItemType } from '../types';
import { isTwoHandedWeapon } from '../utils/items';
import { makeItem } from './factories';

function weapon(overrides: Parameters<typeof makeItem>[0]) {
  return makeItem({
    type: ItemType.AXE,
    rarity: ItemRarity.RARE,
    dps: 700,
    levelRequirement: 40,
    itemLevel: 40,
    talismanSlots: 2,
    ...overrides,
  });
}

describe('isTwoHandedWeapon', () => {
  it('returns false for empty input and non-weapons', () => {
    expect(isTwoHandedWeapon(null)).toBe(false);
    expect(isTwoHandedWeapon(undefined)).toBe(false);
    expect(isTwoHandedWeapon(makeItem({
      id: 'helm',
      slot: EquipSlot.HELM,
      type: ItemType.HEAVY_ARMOR,
      twoHanded: true,
    }))).toBe(false);
  });

  it('trusts twoHanded on a main-hand weapon when DPS would have disagreed', () => {
    expect(isTwoHandedWeapon(weapon({ id: 'low', slot: EquipSlot.MAIN_HAND, dps: 50, twoHanded: true }))).toBe(true);
    expect(isTwoHandedWeapon(weapon({ id: 'high', slot: EquipSlot.MAIN_HAND, dps: 700, twoHanded: false }))).toBe(false);
  });

  it('does not infer two-handed from the old DPS bands or from a staff type', () => {
    expect(isTwoHandedWeapon(weapon({ id: 'missing', slot: EquipSlot.MAIN_HAND, dps: 700 }))).toBe(false);
    expect(isTwoHandedWeapon(weapon({
      id: 'uncommon-27',
      slot: EquipSlot.MAIN_HAND,
      rarity: ItemRarity.UNCOMMON,
      levelRequirement: 27,
      dps: 493,
      twoHanded: false,
    }))).toBe(false);
    expect(isTwoHandedWeapon(weapon({
      id: 'uncommon-23',
      slot: EquipSlot.MAIN_HAND,
      rarity: ItemRarity.UNCOMMON,
      levelRequirement: 23,
      dps: 424,
      twoHanded: true,
    }))).toBe(true);
    expect(isTwoHandedWeapon(weapon({
      id: 'staff-false',
      slot: EquipSlot.MAIN_HAND,
      type: ItemType.STAFF,
      dps: 73,
      twoHanded: false,
    }))).toBe(false);
    expect(isTwoHandedWeapon(weapon({
      id: 'staff-true',
      slot: EquipSlot.MAIN_HAND,
      type: ItemType.STAFF,
      dps: 73,
      twoHanded: true,
    }))).toBe(true);
  });

  it('does not treat off-hand, either-hand, or ranged slots as two-handed', () => {
    expect(isTwoHandedWeapon(weapon({ id: 'off', slot: EquipSlot.OFF_HAND, twoHanded: true }))).toBe(false);
    expect(isTwoHandedWeapon(weapon({ id: 'either', slot: EquipSlot.EITHER_HAND, twoHanded: true }))).toBe(false);
    expect(isTwoHandedWeapon(weapon({
      id: 'bow',
      slot: EquipSlot.RANGED_WEAPON,
      type: ItemType.BOW,
      twoHanded: true,
    }))).toBe(false);
  });
});
