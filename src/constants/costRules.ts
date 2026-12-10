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

/** Ids per GetItemCosts request. 15 keeps the query under the 10,000 field-cost cap. */
export const COST_CHUNK_SIZE = 15;

/** How long a failed price stays on screen before the next ensureCosts may try again. */
export const COST_ERROR_RETRY_MS = 1500;

/** soldByVendors page size. Matches the field-cost estimate used to pick the chunk size. */
export const VENDOR_PAGE_SIZE = 6;

/** Printed first whenever a currency list is sorted. */
export const WAR_CREST_NAME = 'War Crest';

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
