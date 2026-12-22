import client from '../../lib/apollo-client';
import { GetItemCostsDocument, type GetItemCostsQuery } from '../../generated/graphql';
import {
  COST_CHUNK_SIZE,
  COST_ERROR_RETRY_MS,
  HIDDEN_CURRENCY_IDS,
  TEST_VENDOR_NAME,
  WAR_CREST_NAME,
  iconUrlForCostItem,
  type CostRealm,
} from '../../constants/costRules';
import { EquipSlot, type Career, type Loadout } from '../../types';
import { formatVendorTitle } from '../../utils/formatters';
import { useItemCostStore, type ItemCostRecord } from '../../store/itemCost/itemCostStore';

export interface RawVendorNode {
  readonly price?: number | null;
  readonly requiredItems?: ReadonlyArray<{
    readonly count?: number | null;
    readonly item?: {
      readonly id?: string | null;
      readonly name?: string | null;
      readonly type?: string | null;
      readonly iconUrl?: string | null;
    } | null;
  } | null> | null;
  readonly soldBy?: ReadonlyArray<{
    readonly name?: string | null;
    readonly realm?: string | null;
    /** Plain display string. The live schema no longer uses the CreatureTitle enum. */
    readonly title?: string | null;
    readonly spawns?: ReadonlyArray<{
      readonly zone?: { readonly name?: string | null } | null;
    } | null> | null;
  } | null> | null;
}

export interface CostComponent {
  id: string;
  name: string;
  type: string;
  iconUrl: string;
  count: number;
}

export interface CostVendor {
  name: string;
  realm: string | null;
  zones: string[];
  /** Display title, already formatted. Null when the creature has none. */
  title?: string | null;
}

/** One distinct way to buy an item. Options are sorted with the preferred buy first. */
export interface CostOption {
  money: number;
  components: CostComponent[];
  vendors: CostVendor[];
}

export interface RawQuestNode {
  readonly id?: string | null;
  readonly name?: string | null;
  readonly raceRestriction?: readonly string[] | null;
  readonly careerRestriction?: readonly string[] | null;
  readonly rewardsChoice?: ReadonlyArray<{ readonly item?: { readonly id?: string | null } | null } | null> | null;
  readonly rewardsGiven?: ReadonlyArray<{ readonly item?: { readonly id?: string | null } | null } | null> | null;
  readonly starterCreatures?: ReadonlyArray<{
    readonly realm?: string | null;
    readonly spawns?: ReadonlyArray<{ readonly zone?: { readonly name?: string | null } | null } | null> | null;
  } | null> | null;
}

export interface RawChapterNode {
  readonly id?: string | null;
  readonly name?: string | null;
}

export interface QuestStarter {
  realm: string | null;
  zones: string[];
}

/** A quest that gives this item. Realm and career filtering happens at display time. */
export interface QuestSource {
  id: string;
  name: string;
  choice: boolean;
  races: string[];
  careers: string[];
  starters: QuestStarter[];
}

export interface ChapterSource {
  id: string;
  name: string;
}

export interface CostChunk {
  id: string;
  nodes: readonly RawVendorNode[];
  quests?: readonly RawQuestNode[];
  chapters?: readonly RawChapterNode[];
  questTotal?: number;
  chapterTotal?: number;
  questFetched?: number;
  chapterFetched?: number;
  /** soldByVendors.totalCount was higher than the rows returned on this page. */
  truncated?: boolean;
}

export type CostFetcher = (ids: readonly string[]) => Promise<readonly CostChunk[]>;

export interface CostEntry {
  slotLabel: string;
  itemId: string;
  itemName: string;
  /** null while this item's price has not come back yet. */
  options: CostOption[] | null;
  error: boolean;
  /** Surviving quest source after realm and career filtering. */
  questReward?: boolean;
  /** Surviving influence-chapter source after realm filtering. */
  influenceReward?: boolean;
}

export interface PricedStack {
  id: string;
  name: string;
  iconUrl: string;
  count: number;
}

export interface LoadoutCostRow {
  slotLabel: string;
  itemName: string;
  option: CostOption | null;
  alternativeCount: number;
  pending: boolean;
  error: boolean;
}

export interface LoadoutCostTotal {
  currencies: PricedStack[];
  materials: PricedStack[];
  money: number;
  unpriced: Array<{ slotLabel: string; itemName: string; questReward: boolean; influenceReward: boolean }>;
  unavailable: Array<{ slotLabel: string; itemName: string }>;
  alternatives: string[];
  pricedCount: number;
  totalCount: number;
  pendingCount: number;
  rows: LoadoutCostRow[];
}

export interface CompareCurrency {
  id: string;
  name: string;
  iconUrl: string;
  countA: number;
  countB: number;
}

const SLOT_ORDER: readonly EquipSlot[] = [
  EquipSlot.HELM,
  EquipSlot.SHOULDER,
  EquipSlot.BACK,
  EquipSlot.BODY,
  EquipSlot.GLOVES,
  EquipSlot.BELT,
  EquipSlot.BOOTS,
  EquipSlot.MAIN_HAND,
  EquipSlot.OFF_HAND,
  EquipSlot.RANGED_WEAPON,
  EquipSlot.EITHER_HAND,
  EquipSlot.JEWELLERY1,
  EquipSlot.JEWELLERY2,
  EquipSlot.JEWELLERY3,
  EquipSlot.JEWELLERY4,
  EquipSlot.POCKET1,
  EquipSlot.POCKET2,
  EquipSlot.EVENT,
  EquipSlot.STANDARD,
  EquipSlot.TROPHY1,
  EquipSlot.TROPHY2,
  EquipSlot.TROPHY3,
  EquipSlot.TROPHY4,
  EquipSlot.TROPHY5,
];

const SLOT_LABEL: Partial<Record<EquipSlot, string>> = {
  [EquipSlot.HELM]: 'Helm',
  [EquipSlot.SHOULDER]: 'Shoulder',
  [EquipSlot.BACK]: 'Back',
  [EquipSlot.BODY]: 'Body',
  [EquipSlot.GLOVES]: 'Gloves',
  [EquipSlot.BELT]: 'Belt',
  [EquipSlot.BOOTS]: 'Boots',
  [EquipSlot.MAIN_HAND]: 'Main Hand',
  [EquipSlot.OFF_HAND]: 'Off Hand',
  [EquipSlot.RANGED_WEAPON]: 'Ranged Weapon',
  [EquipSlot.EITHER_HAND]: 'Either Hand',
  [EquipSlot.JEWELLERY1]: 'Jewellery 1',
  [EquipSlot.JEWELLERY2]: 'Jewellery 2',
  [EquipSlot.JEWELLERY3]: 'Jewellery 3',
  [EquipSlot.JEWELLERY4]: 'Jewellery 4',
  [EquipSlot.POCKET1]: 'Pocket 1',
  [EquipSlot.POCKET2]: 'Pocket 2',
  [EquipSlot.EVENT]: 'Event',
  [EquipSlot.STANDARD]: 'Standard',
  [EquipSlot.TROPHY1]: 'Trophy 1',
  [EquipSlot.TROPHY2]: 'Trophy 2',
  [EquipSlot.TROPHY3]: 'Trophy 3',
  [EquipSlot.TROPHY4]: 'Trophy 4',
  [EquipSlot.TROPHY5]: 'Trophy 5',
};

export function isTestVendorName(name: string): boolean {
  return TEST_VENDOR_NAME.test(name);
}

export function costSlotLabel(slot: EquipSlot, talismanIndex?: number): string {
  const base = SLOT_LABEL[slot] ?? slot;
  if (talismanIndex == null) return base;
  return talismanIndex === 0 ? `${base} talisman` : `${base} talisman ${talismanIndex + 1}`;
}

function componentSortKey(component: CostComponent): [number, number, number, string] {
  return [
    component.type === 'CURRENCY' ? 0 : 1,
    component.name === WAR_CREST_NAME ? 0 : 1,
    -component.count,
    component.name,
  ];
}

function compareComponentKeys(a: CostComponent, b: CostComponent): number {
  const ak = componentSortKey(a);
  const bk = componentSortKey(b);
  for (let i = 0; i < ak.length; i += 1) {
    if (ak[i] < bk[i]) return -1;
    if (ak[i] > bk[i]) return 1;
  }
  return 0;
}

/** A 0-coin listing with no required items. Real prices rank ahead of these. */
function isEmptyPlaceholder(option: CostOption): boolean {
  return option.money <= 0 && option.components.length === 0;
}

/** True when the option asks for a non-currency item, such as an Aged armor piece. */
function requiresTradeIn(option: CostOption): boolean {
  return option.components.some((component) => component.type !== 'CURRENCY');
}

function requiresWarCrest(option: CostOption): boolean {
  return option.components.some((component) => component.name === WAR_CREST_NAME);
}

/**
 * Preferred buy for the loadout total:
 * priced options before empty 0-coin placeholders, pure currency before a
 * trade-in, War Crest before other currencies, currency-only before coin,
 * then fewer components, then a smaller total count.
 * Ties keep the API's order (stable sort).
 */
export function compareCostOptions(a: CostOption, b: CostOption): number {
  const aEmpty = isEmptyPlaceholder(a) ? 1 : 0;
  const bEmpty = isEmptyPlaceholder(b) ? 1 : 0;
  if (aEmpty !== bEmpty) return aEmpty - bEmpty;
  const aTrade = requiresTradeIn(a) ? 1 : 0;
  const bTrade = requiresTradeIn(b) ? 1 : 0;
  if (aTrade !== bTrade) return aTrade - bTrade;
  const aCrest = requiresWarCrest(a) ? 0 : 1;
  const bCrest = requiresWarCrest(b) ? 0 : 1;
  if (aCrest !== bCrest) return aCrest - bCrest;
  const aMoney = a.money > 0 ? 1 : 0;
  const bMoney = b.money > 0 ? 1 : 0;
  if (aMoney !== bMoney) return aMoney - bMoney;
  if (a.components.length !== b.components.length) return a.components.length - b.components.length;
  const aCount = a.components.reduce((sum, component) => sum + component.count, 0);
  const bCount = b.components.reduce((sum, component) => sum + component.count, 0);
  return aCount - bCount;
}

function vendorSort(a: CostVendor, b: CostVendor): number {
  const aHasZone = a.zones.length > 0 ? 0 : 1;
  const bHasZone = b.zones.length > 0 ? 0 : 1;
  if (aHasZone !== bHasZone) return aHasZone - bHasZone;
  return a.name.localeCompare(b.name);
}

function readComponents(node: RawVendorNode): CostComponent[] | null {
  const components: CostComponent[] = [];
  for (const required of node.requiredItems ?? []) {
    const item = required?.item;
    const id = item?.id ? String(item.id) : '';
    if (!id) continue;
    if (HIDDEN_CURRENCY_IDS.has(id)) return null;
    components.push({
      id,
      name: item?.name?.trim() || 'Item',
      type: item?.type || 'NONE',
      iconUrl: iconUrlForCostItem(id, item?.iconUrl || ''),
      count: Math.max(0, Math.trunc(required?.count ?? 0)),
    });
  }
  components.sort(compareComponentKeys);
  return components;
}

function readVendors(node: RawVendorNode): CostVendor[] {
  const byName = new Map<string, CostVendor>();
  for (const seller of node.soldBy ?? []) {
    const name = seller?.name?.trim() ?? '';
    if (!name || isTestVendorName(name)) continue;
    const zones: string[] = [];
    for (const spawn of seller?.spawns ?? []) {
      const zone = spawn?.zone?.name?.trim();
      if (zone && !zones.includes(zone)) zones.push(zone);
    }
    const title = formatVendorTitle(seller?.title);
    const existing = byName.get(name);
    if (!existing) {
      byName.set(name, { name, realm: seller?.realm ?? null, zones, title });
      continue;
    }
    for (const zone of zones) {
      if (!existing.zones.includes(zone)) existing.zones.push(zone);
    }
    if (!existing.realm && seller?.realm) existing.realm = seller.realm;
    if (!existing.title && title) existing.title = title;
  }
  return [...byName.values()].sort(vendorSort);
}

function optionKey(money: number, components: readonly CostComponent[]): string {
  const parts = [...components]
    .map((component) => `${component.id}:${component.count}`)
    .sort();
  return `${money}|${parts.join(',')}`;
}

/**
 * Drop orphan listings, test vendors, and Dev's Doubloon. Listings that share
 * a price and the same required items collapse into one option.
 * Realm filtering is applied later, so one cached value serves both realms.
 */
export function normalizeVendorNodes(nodes: readonly RawVendorNode[] | null | undefined): CostOption[] {
  const grouped = new Map<string, CostOption>();
  for (const node of nodes ?? []) {
    if (!node) continue;
    const components = readComponents(node);
    if (!components) continue;
    const vendors = readVendors(node);
    if (vendors.length === 0) continue;
    const money = Math.max(0, Math.trunc(node.price ?? 0));
    const key = optionKey(money, components);
    const existing = grouped.get(key);
    if (!existing) {
      grouped.set(key, { money, components, vendors });
      continue;
    }
    const seen = new Set(existing.vendors.map((vendor) => vendor.name));
    for (const vendor of vendors) {
      if (seen.has(vendor.name)) {
        const prior = existing.vendors.find((candidate) => candidate.name === vendor.name);
        if (!prior) continue;
        for (const zone of vendor.zones) {
          if (!prior.zones.includes(zone)) prior.zones.push(zone);
        }
        if (!prior.title && vendor.title) prior.title = vendor.title;
        continue;
      }
      seen.add(vendor.name);
      existing.vendors.push(vendor);
    }
    existing.vendors.sort(vendorSort);
  }
  const options = [...grouped.values()];
  for (const option of options) option.components.sort(compareComponentKeys);
  options.sort(compareCostOptions);
  return options;
}

/** Neutral merchants sell to both realms. */
function vendorServesRealm(vendor: CostVendor, realm: CostRealm): boolean {
  return vendor.realm === realm || vendor.realm === 'NEUTRAL';
}

/**
 * Keep vendors this realm can use, including neutral ones. When at least one
 * option has such a vendor, drop options that only the other realm sells so
 * they cannot become the price counted in the total. If nothing on this realm
 * sells the item, the other realm's options stay.
 */
export function optionsForRealm(options: readonly CostOption[], realm: CostRealm | null): CostOption[] {
  const copy = (option: CostOption, vendors: CostVendor[]): CostOption => ({
    ...option,
    components: [...option.components],
    vendors,
  });
  if (!realm) return options.map((option) => copy(option, [...option.vendors]));
  const trimmed = options.map((option) => {
    const matching = option.vendors.filter((vendor) => vendorServesRealm(vendor, realm));
    return {
      option: copy(option, matching.length > 0 ? matching : [...option.vendors]),
      servesRealm: matching.length > 0,
    };
  });
  const anyServesRealm = trimmed.some((entry) => entry.servesRealm);
  const kept = anyServesRealm ? trimmed.filter((entry) => entry.servesRealm) : trimmed;
  return kept.map((entry) => entry.option);
}

/**
 * True when the API reported more vendor rows than this page returned.
 * Logs once so a truncated price is not silent.
 */
export function vendorPageTruncated(
  itemId: string,
  totalCount: number | null | undefined,
  returned: number,
  source = 'soldByVendors',
): boolean {
  const truncated = typeof totalCount === 'number' && totalCount > returned;
  if (truncated) {
    console.warn(`Item ${itemId} ${source} listed ${totalCount} rows; kept ${returned}.`);
  }
  return truncated;
}

const ORDER_RACES = new Set(['DWARF', 'EMPIRE', 'HIGH_ELF']);
const DESTRUCTION_RACES = new Set(['ORC', 'GOBLIN', 'CHAOS', 'DARK_ELF']);

function realmOfRace(race: string): CostRealm | null {
  if (ORDER_RACES.has(race)) return 'ORDER';
  if (DESTRUCTION_RACES.has(race)) return 'DESTRUCTION';
  return null;
}

function uniqueZones(names: readonly (string | null | undefined)[]): string[] {
  const zones: string[] = [];
  for (const name of names) {
    const zone = name?.trim();
    if (zone && !zones.includes(zone)) zones.push(zone);
  }
  return zones;
}

/** Turn quest connection nodes into sources. `choice` is true when this item is a choice reward. */
export function readQuestSources(itemId: string, nodes: readonly RawQuestNode[] | null | undefined): QuestSource[] {
  const sources: QuestSource[] = [];
  for (const node of nodes ?? []) {
    const name = node?.name?.trim();
    if (!name) continue;
    const choiceIds = (node?.rewardsChoice ?? []).map((reward) => reward?.item?.id).filter((id): id is string => !!id);
    const starters: QuestStarter[] = [];
    for (const starter of node?.starterCreatures ?? []) {
      if (!starter) continue;
      const zones = uniqueZones((starter.spawns ?? []).map((spawn) => spawn?.zone?.name));
      starters.push({ realm: starter.realm ?? null, zones });
    }
    sources.push({
      id: String(node?.id ?? name),
      name,
      choice: choiceIds.includes(itemId),
      races: [...(node?.raceRestriction ?? [])],
      careers: [...(node?.careerRestriction ?? [])],
      starters,
    });
  }
  return sources;
}

export function readChapterSources(nodes: readonly RawChapterNode[] | null | undefined): ChapterSource[] {
  const sources: ChapterSource[] = [];
  for (const node of nodes ?? []) {
    const name = node?.name?.trim();
    if (!name) continue;
    sources.push({ id: String(node?.id ?? name), name });
  }
  return sources;
}

function questMatchesRealm(quest: QuestSource, realm: CostRealm): boolean {
  if (quest.races.length === 0) return true;
  return quest.races.some((race) => realmOfRace(race) === realm);
}

function questMatchesCareer(quest: QuestSource, career: Career): boolean {
  if (quest.careers.length === 0) return true;
  return quest.careers.includes(career);
}

/**
 * Keep quests this realm can give. A career filter that matches nothing falls
 * back to that realm list. If the realm filter matches nothing, there is no line.
 */
export function selectQuestSources(
  quests: readonly QuestSource[],
  realm: CostRealm | null,
  career: Career | null,
): QuestSource[] {
  const inRealm = realm == null ? [...quests] : quests.filter((quest) => questMatchesRealm(quest, realm));
  if (inRealm.length === 0) return [];
  if (career == null) return inRealm;
  const inCareer = inRealm.filter((quest) => questMatchesCareer(quest, career));
  return inCareer.length > 0 ? inCareer : inRealm;
}

function chapterMatchesRealm(chapter: ChapterSource, realm: CostRealm): boolean {
  const name = chapter.name.toLowerCase();
  const order = name.includes('(order)');
  const destruction = name.includes('(destruction)');
  if (order && !destruction) return realm === 'ORDER';
  if (destruction && !order) return realm === 'DESTRUCTION';
  return true;
}

export function selectChapterSources(chapters: readonly ChapterSource[], realm: CostRealm | null): ChapterSource[] {
  if (!realm) return [...chapters];
  const matching = chapters.filter((chapter) => chapterMatchesRealm(chapter, realm));
  return matching.length > 0 ? matching : [...chapters];
}

function zoneForQuest(quest: QuestSource, realm: CostRealm | null): string | null {
  const withZones = quest.starters.filter((starter) => starter.zones.length > 0);
  const matching = realm == null
    ? withZones
    : withZones.filter((starter) => starter.realm === realm || starter.realm === 'NEUTRAL' || starter.realm == null);
  const pool = matching.length > 0 ? matching : withZones;
  return pool[0]?.zones[0] ?? null;
}

export interface RewardLine {
  prefix: 'Quest reward' | 'Influence reward';
  name: string;
  zone: string | null;
  choice: boolean;
  more: number;
}

export interface RewardTotals {
  /** rewardedFromQuests.totalCount. Larger than the fetched page when the list was cut. */
  quests?: number;
  /** rewardedFromChapters.totalCount. */
  chapters?: number;
  /** Nodes actually returned for quests. Defaults to the quest array length. */
  questsFetched?: number;
  /** Nodes actually returned for chapters. Defaults to the chapter array length. */
  chaptersFetched?: number;
}

/**
 * "+N more" counts the filtered list when this page is the whole result.
 * A cut-off page adds the unfetched tail: (filtered beyond the one shown) + (totalCount - fetched).
 */
function moreThanShown(filtered: number, fetched: number, total: number | undefined): number {
  const beyondShown = Math.max(0, filtered - 1);
  if (total == null || fetched >= total) return beyondShown;
  return beyondShown + (total - fetched);
}

/** One muted line per kind of source. */
export function rewardLines(
  quests: readonly QuestSource[],
  chapters: readonly ChapterSource[],
  realm: CostRealm | null,
  career: Career | null,
  totals?: RewardTotals,
): RewardLine[] {
  const lines: RewardLine[] = [];
  const visibleQuests = selectQuestSources(quests, realm, career);
  if (visibleQuests.length > 0) {
    const first = visibleQuests[0];
    lines.push({
      prefix: 'Quest reward',
      name: first.name,
      zone: zoneForQuest(first, realm),
      choice: first.choice,
      more: moreThanShown(visibleQuests.length, totals?.questsFetched ?? quests.length, totals?.quests),
    });
  }
  const visibleChapters = selectChapterSources(chapters, realm);
  if (visibleChapters.length > 0) {
    lines.push({
      prefix: 'Influence reward',
      name: visibleChapters[0].name,
      zone: null,
      choice: false,
      more: moreThanShown(visibleChapters.length, totals?.chaptersFetched ?? chapters.length, totals?.chapters),
    });
  }
  return lines;
}

export interface VendorLine {
  name: string;
  title: string | null;
  zone: string | null;
  more: number;
}

/** First vendor with a zone, then alphabetical. "+N more" counts other vendors. */
export function vendorLine(option: CostOption): VendorLine | null {
  if (option.vendors.length === 0) return null;
  const first = option.vendors[0];
  const zone = first.zones.slice(0, 2).join(', ');
  return {
    name: first.name,
    title: formatVendorTitle(first.title),
    zone: zone || null,
    more: Math.max(0, option.vendors.length - 1),
  };
}

export interface CollectedCostItem {
  slotLabel: string;
  itemId: string;
  itemName: string;
}

export function collectLoadoutCostItems(loadout: Loadout | null | undefined): CollectedCostItem[] {
  if (!loadout) return [];
  const items: CollectedCostItem[] = [];
  const talismans: CollectedCostItem[] = [];
  for (const slot of SLOT_ORDER) {
    const equipped = loadout.items?.[slot];
    if (!equipped) continue;
    if (equipped.item?.id) {
      items.push({
        slotLabel: costSlotLabel(slot),
        itemId: String(equipped.item.id),
        itemName: equipped.item.name || 'Item',
      });
    }
    (equipped.talismans ?? []).forEach((talisman, index) => {
      if (!talisman?.id) return;
      talismans.push({
        slotLabel: costSlotLabel(slot, index),
        itemId: String(talisman.id),
        itemName: talisman.name || 'Talisman',
      });
    });
  }
  return [...items, ...talismans];
}

function stackSort(a: PricedStack, b: PricedStack): number {
  const aCrest = a.name === WAR_CREST_NAME ? 0 : 1;
  const bCrest = b.name === WAR_CREST_NAME ? 0 : 1;
  if (aCrest !== bCrest) return aCrest - bCrest;
  if (a.count !== b.count) return b.count - a.count;
  return a.name.localeCompare(b.name);
}

function addStack(target: Map<string, PricedStack>, component: CostComponent): void {
  const existing = target.get(component.id);
  if (existing) {
    existing.count += component.count;
    return;
  }
  target.set(component.id, {
    id: component.id,
    name: component.name,
    iconUrl: component.iconUrl,
    count: component.count,
  });
}

/** Sum the preferred option of each settled item. Pending and failed prices are not treated as zero. */
export function aggregateLoadoutCost(entries: readonly CostEntry[]): LoadoutCostTotal {
  const currencies = new Map<string, PricedStack>();
  const materials = new Map<string, PricedStack>();
  let money = 0;
  const unpriced: LoadoutCostTotal['unpriced'] = [];
  const unavailable: LoadoutCostTotal['unavailable'] = [];
  const alternatives: string[] = [];
  const rows: LoadoutCostRow[] = [];
  let pricedCount = 0;
  let pendingCount = 0;

  for (const entry of entries) {
    if (entry.options == null) {
      pendingCount += 1;
      rows.push({
        slotLabel: entry.slotLabel,
        itemName: entry.itemName,
        option: null,
        alternativeCount: 0,
        pending: true,
        error: false,
      });
      continue;
    }
    if (entry.error) {
      unavailable.push({ slotLabel: entry.slotLabel, itemName: entry.itemName });
      rows.push({
        slotLabel: entry.slotLabel,
        itemName: entry.itemName,
        option: null,
        alternativeCount: 0,
        pending: false,
        error: true,
      });
      continue;
    }
    if (entry.options.length === 0) {
      unpriced.push({
        slotLabel: entry.slotLabel,
        itemName: entry.itemName,
        questReward: entry.questReward === true,
        influenceReward: entry.influenceReward === true,
      });
      rows.push({
        slotLabel: entry.slotLabel,
        itemName: entry.itemName,
        option: null,
        alternativeCount: 0,
        pending: false,
        error: false,
      });
      continue;
    }
    const preferred = entry.options[0];
    pricedCount += 1;
    money += preferred.money;
    if (entry.options.length > 1) alternatives.push(entry.itemName);
    for (const component of preferred.components) {
      addStack(component.type === 'CURRENCY' ? currencies : materials, component);
    }
    rows.push({
      slotLabel: entry.slotLabel,
      itemName: entry.itemName,
      option: preferred,
      alternativeCount: entry.options.length,
      pending: false,
      error: false,
    });
  }

  return {
    currencies: [...currencies.values()].sort(stackSort),
    materials: [...materials.values()].sort(stackSort),
    money,
    unpriced,
    unavailable,
    alternatives,
    pricedCount,
    totalCount: entries.length,
    pendingCount,
    rows,
  };
}

/** War Crest first, then the currencies both sides spend the most of. */
export function compareCurrencies(a: LoadoutCostTotal, b: LoadoutCostTotal): CompareCurrency[] {
  const byId = new Map<string, CompareCurrency>();
  for (const stack of a.currencies) {
    byId.set(stack.id, { id: stack.id, name: stack.name, iconUrl: stack.iconUrl, countA: stack.count, countB: 0 });
  }
  for (const stack of b.currencies) {
    const existing = byId.get(stack.id);
    if (existing) {
      existing.countB = stack.count;
      if (!existing.iconUrl) existing.iconUrl = stack.iconUrl;
      continue;
    }
    byId.set(stack.id, { id: stack.id, name: stack.name, iconUrl: stack.iconUrl, countA: 0, countB: stack.count });
  }
  return [...byId.values()].sort((left, right) => {
    const leftCrest = left.name === WAR_CREST_NAME ? 0 : 1;
    const rightCrest = right.name === WAR_CREST_NAME ? 0 : 1;
    if (leftCrest !== rightCrest) return leftCrest - rightCrest;
    const leftTotal = left.countA + left.countB;
    const rightTotal = right.countA + right.countB;
    if (leftTotal !== rightTotal) return rightTotal - leftTotal;
    return left.name.localeCompare(right.name);
  });
}

/** Lower positive price is bold. A missing price is a dash, and is not treated as cheaper. */
export function costCompareClass(value: number, other: number, side: 'A' | 'B'): string {
  if (value <= 0) return 'text-gray-400';
  const lower = other > 0 && value < other;
  if (side === 'A') return lower ? 'font-bold text-green-300' : 'text-green-400';
  return lower ? 'font-bold text-red-300' : 'text-red-400';
}

const cache = new Map<string, ItemCostRecord>();
const queued = new Set<string>();
const inflight = new Set<string>();
/** Failed ids are not cached. This is the earliest time ensureCosts may ask again. */
const retryNotBefore = new Map<string, number>();
const waiters: Array<{ ids: string[]; resolve: () => void }> = [];
let flushScheduled = false;

function isVitest(): boolean {
  const env = (globalThis as { process?: { env?: { VITEST?: string } } }).process?.env;
  return env?.VITEST === 'true';
}

async function fetchCostChunkFromApi(ids: readonly string[]): Promise<readonly CostChunk[]> {
  const { data } = await client.query({
    query: GetItemCostsDocument,
    variables: { ids: [...ids], first: ids.length },
    fetchPolicy: 'no-cache',
  });
  const connection = (data as GetItemCostsQuery).items;
  const rows = connection?.nodes ?? [];
  const chunks: CostChunk[] = [];
  for (const row of rows) {
    if (!row?.id) continue;
    const nodes = (row.soldByVendors?.nodes ?? []).filter((node): node is NonNullable<typeof node> => node != null);
    const questNodes = (row.rewardedFromQuests?.nodes ?? []).filter((node): node is NonNullable<typeof node> => node != null);
    const chapterNodes = (row.rewardedFromChapters?.nodes ?? []).filter((node): node is NonNullable<typeof node> => node != null);
    const itemId = String(row.id);
    const vendorCut = vendorPageTruncated(itemId, row.soldByVendors?.totalCount, nodes.length);
    const questCut = vendorPageTruncated(itemId, row.rewardedFromQuests?.totalCount, questNodes.length, 'rewardedFromQuests');
    const chapterCut = vendorPageTruncated(itemId, row.rewardedFromChapters?.totalCount, chapterNodes.length, 'rewardedFromChapters');
    chunks.push({
      id: itemId,
      nodes,
      quests: questNodes,
      chapters: chapterNodes,
      questTotal: row.rewardedFromQuests?.totalCount ?? questNodes.length,
      chapterTotal: row.rewardedFromChapters?.totalCount ?? chapterNodes.length,
      questFetched: questNodes.length,
      chapterFetched: chapterNodes.length,
      truncated: vendorCut || questCut || chapterCut,
    });
  }
  return chunks;
}

let fetcherOverride: CostFetcher | null = null;

export function setItemCostFetcher(next: CostFetcher | null): void {
  fetcherOverride = next;
}

export function resetItemCostsForTests(): void {
  cache.clear();
  queued.clear();
  inflight.clear();
  retryNotBefore.clear();
  waiters.splice(0, waiters.length);
  flushScheduled = false;
  fetcherOverride = null;
  useItemCostStore.getState().reset();
}

export function seedItemCostsForTests(records: Record<string, ItemCostRecord>): void {
  const next: Record<string, ItemCostRecord> = {};
  for (const [id, record] of Object.entries(records)) {
    cache.set(id, record);
    next[id] = record;
  }
  useItemCostStore.getState().upsert(next);
}

function publish(records: Record<string, ItemCostRecord>): void {
  if (Object.keys(records).length === 0) return;
  useItemCostStore.getState().upsert(records);
}

function settleWaiters(finished: ReadonlySet<string> = new Set()): void {
  for (let i = waiters.length - 1; i >= 0; i -= 1) {
    const waiter = waiters[i];
    if (waiter.ids.every((id) => cache.has(id) || finished.has(id))) {
      waiters.splice(i, 1);
      waiter.resolve();
    }
  }
}

function isCoolingDown(id: string): boolean {
  const notBefore = retryNotBefore.get(id);
  return notBefore != null && Date.now() < notBefore;
}

function chunkIds(ids: readonly string[]): string[][] {
  const chunks: string[][] = [];
  for (let i = 0; i < ids.length; i += COST_CHUNK_SIZE) {
    chunks.push(ids.slice(i, i + COST_CHUNK_SIZE));
  }
  return chunks;
}

async function flushQueue(): Promise<void> {
  const ids = [...queued];
  queued.clear();
  if (ids.length === 0) {
    settleWaiters();
    return;
  }
  for (const id of ids) inflight.add(id);
  const finished = new Set<string>();
  await Promise.all(chunkIds(ids).map(async (chunk) => {
    const updates: Record<string, ItemCostRecord> = {};
    try {
      const rows = await (fetcherOverride ?? fetchCostChunkFromApi)(chunk);
      const found = new Set<string>();
      for (const row of rows) {
        const id = String(row.id);
        if (!chunk.includes(id) || found.has(id)) continue;
        found.add(id);
        const record: ItemCostRecord = {
          status: 'ready',
          options: normalizeVendorNodes(row.nodes),
          quests: readQuestSources(id, row.quests),
          chapters: readChapterSources(row.chapters),
          questTotal: row.questTotal,
          chapterTotal: row.chapterTotal,
          questFetched: row.questFetched,
          chapterFetched: row.chapterFetched,
          ...(row.truncated ? { truncated: true } : {}),
        };
        retryNotBefore.delete(id);
        cache.set(id, record);
        updates[id] = record;
        finished.add(id);
      }
      for (const id of chunk) {
        if (found.has(id)) continue;
        const record: ItemCostRecord = { status: 'ready', options: [] };
        retryNotBefore.delete(id);
        cache.set(id, record);
        updates[id] = record;
        finished.add(id);
      }
    } catch {
      const notBefore = Date.now() + COST_ERROR_RETRY_MS;
      for (const id of chunk) {
        // Leave the id out of the cache so the next ensureCosts can try again.
        retryNotBefore.set(id, notBefore);
        updates[id] = { status: 'error', options: [] };
        finished.add(id);
      }
    } finally {
      for (const id of chunk) inflight.delete(id);
      publish(updates);
    }
  }));
  settleWaiters(finished);
  if (queued.size > 0 && !flushScheduled) {
    flushScheduled = true;
    queueMicrotask(() => {
      flushScheduled = false;
      void flushQueue();
    });
  }
}

/**
 * Load vendor prices for these item ids. Successful results are cached.
 * A failed id is shown as an error and asked again after a short backoff.
 * Calls in the same turn share one flush, and each flush runs chunks of 10 in parallel.
 */
export function ensureCosts(ids: readonly string[]): Promise<void> {
  // Component tests render loadouts. Without an installed fetcher, leave prices
  // unloaded instead of calling the API or inventing "not sold" rows.
  if (isVitest() && !fetcherOverride) return Promise.resolve();
  const unique = [...new Set(ids.map((id) => String(id)).filter((id) => id.length > 0))];
  for (const id of unique) {
    if (cache.has(id) || inflight.has(id) || isCoolingDown(id)) continue;
    queued.add(id);
  }
  const pending = unique.filter((id) => !cache.has(id) && !isCoolingDown(id));
  if (pending.length === 0) return Promise.resolve();
  return new Promise((resolve) => {
    waiters.push({ ids: pending, resolve });
    if (!flushScheduled && queued.size > 0) {
      flushScheduled = true;
      queueMicrotask(() => {
        flushScheduled = false;
        void flushQueue();
      });
    }
  });
}
