import { Career, Race, CAREER_RACE_MAPPING } from '../types';

/** Brass per gold. 1 gold = 100 silver = 10,000 brass. The API reports brass. */
export const BRASS_PER_GOLD = 10_000;
export const BRASS_PER_SILVER = 100;

/**
 * Currencies the planner hides. Dev's Doubloon is a test currency that shares
 * no real vendor path with player gear.
 */
export const HIDDEN_CURRENCY_IDS: ReadonlySet<string> = new Set(['666666']);

/**
 * Vendor names that are not real merchants. Matches "Dev Test ..." and
 * "Doomsday test" without catching words like "Devil" or "Adventurer".
 */
export const TEST_VENDOR_NAME = /\b(?:test|dev)\b/i;

/**
 * Ids per GetItemCosts request. Vendors plus quest and chapter sources are
 * about 880 field-cost per item. 15 ids measured 13,277, over the 10,000 cap,
 * so each request stays at 10.
 */
export const COST_CHUNK_SIZE = 10;

/** How long a failed price stays on screen before the next ensureCosts may try again. */
export const COST_ERROR_RETRY_MS = 1500;

/** soldByVendors page size. Matches the field-cost estimate used to pick the chunk size. */
export const VENDOR_PAGE_SIZE = 6;

/** Printed first whenever a currency list is sorted. */
export const WAR_CREST_NAME = 'War Crest';

/**
 * Currencies whose armory icon is a placeholder. Keys are item ids.
 * This is not a host switch: assets.warol.net does not have every icon.
 */
export const CURRENCY_ICON_OVERRIDES: Readonly<Record<string, string>> = {
  // War Emblem. Armory item/11154 is "NO ICON SET". In-game icon 25034 is the yellow coin.
  '19457': 'https://assets.warol.net/live/icons/25034.png',
};

/** Icon to draw for a priced component. Unknown ids keep the API URL. */
export function iconUrlForCostItem(itemId: string, apiIconUrl: string): string {
  return CURRENCY_ICON_OVERRIDES[itemId] ?? apiIconUrl;
}

export type CostRealm = 'ORDER' | 'DESTRUCTION';

const ORDER_RACES: ReadonlySet<Race> = new Set([Race.DWARF, Race.EMPIRE, Race.HIGH_ELF]);

/** Realm of a career, used to hide the other realm's vendors when one remains. */
export function realmForCareer(career: Career | null | undefined): CostRealm | null {
  if (!career) return null;
  const races = CAREER_RACE_MAPPING[career];
  const race = races?.[0];
  if (!race) return null;
  return ORDER_RACES.has(race) ? 'ORDER' : 'DESTRUCTION';
}
