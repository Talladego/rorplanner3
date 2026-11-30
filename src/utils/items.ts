// Item-related utility helpers
import type { Item } from '../types';

/**
 * Returns true if the provided item type string represents a shield.
 * The API encodes shields with one of these type identifiers and also uses the
 * `armor` field to carry block rating for shields (instead of actual armor).
 */
export function isShieldType(t: string | undefined): boolean {
  return t === 'BASIC_SHIELD' || t === 'SHIELD' || t === 'EXPERT_SHIELD';
}

/**
 * Determine if an item is a weapon based on its type field.
 * This uses known weapon ItemType strings from the schema.
 */
export function isWeaponType(t: string | undefined): boolean {
  if (!t) return false;
  return [
    'SWORD', 'AXE', 'HAMMER', 'STAFF', 'DAGGER', 'SPEAR', 'PISTOL', 'LANCE',
    'BOW', 'CROSSBOW', 'REPEATING_CROSSBOW', 'GUN',
  ].includes(t);
}

// Note: name tokens and speed were evaluated and found unreliable; omitted by design

/**
 * Whether this main-hand weapon occupies both hands.
 * `Item.twoHanded` comes from the API. Share links store item ids and re-fetch;
 * character import copies the flag off the character query; loadouts are not
 * persisted, so a missing flag is not inferred from DPS.
 * Off-hand, either-hand, and ranged slots stay one-slot weapons for equip rules.
 */
export function isTwoHandedWeapon(item: Pick<Item, 'slot' | 'type' | 'twoHanded'> | null | undefined): boolean {
  if (!item?.twoHanded) return false;
  if (!isWeaponType(item.type)) return false;
  const slot = item.slot || '';
  if (slot === 'EITHER_HAND' || slot === 'OFF_HAND' || slot === 'RANGED_WEAPON') return false;
  return slot === 'MAIN_HAND';
}

/** Shown on a two-handed main-hand row while an off-hand item is already slotted. */
export const UNEQUIP_OFF_HAND_FIRST = 'Unequip your off-hand first';

type HandItem = Pick<Item, 'slot' | 'type' | 'twoHanded'> | null | undefined;

/**
 * True when writing `item` into `slot` would leave a two-handed main hand beside an off-hand item.
 * Clearing a slot (`item` null) is never a conflict. The caller refuses the write and leaves the other hand alone.
 */
export function equipConflictsWithOtherHand(slot: string, item: HandItem, main: HandItem, off: unknown): boolean {
  if (!item) return false;
  if (slot === 'MAIN_HAND') return isTwoHandedWeapon(item) && !!off;
  if (slot === 'OFF_HAND') return !!main && isTwoHandedWeapon(main);
  return false;
}

/**
 * Bulk loads apply main hand before off-hand. A two-handed main hand then wins,
 * and the off-hand write is the one that is refused.
 */
export function compareSlotsForHandConflict(a: string, b: string): number {
  const rank = (slot: string) => (slot === 'MAIN_HAND' ? 0 : slot === 'OFF_HAND' ? 1 : 2);
  return rank(a) - rank(b);
}

export function isOneHandedWeapon(item: { slot?: string; type?: string } | null | undefined): boolean {
  if (!item) return false;
  const slot = item.slot || '';
  const t = item.type || '';
  if (!isWeaponType(t)) return false;
  return slot === 'EITHER_HAND' || slot === 'OFF_HAND';
}
