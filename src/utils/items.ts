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

export function isOneHandedWeapon(item: { slot?: string; type?: string } | null | undefined): boolean {
  if (!item) return false;
  const slot = item.slot || '';
  const t = item.type || '';
  if (!isWeaponType(t)) return false;
  return slot === 'EITHER_HAND' || slot === 'OFF_HAND';
}
