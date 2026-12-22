import { describe, it, expect, beforeEach, vi } from 'vitest';
import {
  aggregateLoadoutCost,
  compareCostOptions,
  compareCurrencies,
  costCompareClass,
  ensureCosts,
  normalizeVendorNodes,
  optionsForRealm,
  readQuestSources,
  rewardLines,
  resetItemCostsForTests,
  setItemCostFetcher,
  vendorLine,
  vendorPageTruncated,
  type CostOption,
  type RawVendorNode,
} from '../services/loadout/itemCosts';
import { formatMoneyLabel, moneyCoins, splitMoney } from '../utils/money';
import { COST_ERROR_RETRY_MS, iconUrlForCostItem, realmForCareer } from '../constants/costRules';
import { Career } from '../types';
import { useItemCostStore } from '../store/itemCost/itemCostStore';

function seller(
  name: string,
  realm: string | null,
  zone?: string,
  title?: string | null,
): NonNullable<RawVendorNode['soldBy']>[number] {
  return {
    name,
    realm,
    title,
    spawns: zone ? [{ zone: { name: zone } }] : [],
  };
}

function currency(id: string, name: string, count: number, icon = `https://armory.returnofreckoning.com/item/${id}`) {
  return {
    count,
    item: { id, name, type: 'CURRENCY', iconUrl: icon },
  };
}

function material(id: string, name: string, count: number) {
  return {
    count,
    item: { id, name, type: 'ACCESSORY', iconUrl: `https://armory.returnofreckoning.com/item/${id}` },
  };
}

describe('money formatting', () => {
  it('splits brass into gold, silver, and brass', () => {
    expect(splitMoney(500_000)).toEqual({ gold: 50, silver: 0, brass: 0 });
    expect(splitMoney(400_000)).toEqual({ gold: 40, silver: 0, brass: 0 });
    expect(splitMoney(10_150)).toEqual({ gold: 1, silver: 1, brass: 50 });
    expect(splitMoney(250)).toEqual({ gold: 0, silver: 2, brass: 50 });
    expect(splitMoney(0)).toEqual({ gold: 0, silver: 0, brass: 0 });
  });

  it('omits zero coins and keeps a brass coin for a free price', () => {
    expect(formatMoneyLabel(500_000)).toBe('50g');
    expect(formatMoneyLabel(10_150)).toBe('1g 1s 50b');
    expect(formatMoneyLabel(250)).toBe('2s 50b');
    expect(formatMoneyLabel(0)).toBe('0b');
    expect(moneyCoins(500_000).map((coin) => coin.unit)).toEqual(['g']);
  });
});

describe('vendor cost normalization', () => {
  const bloodlust: RawVendorNode[] = [
    {
      price: 0,
      requiredItems: [currency('1605', "Sentinel Veteran's Medallion", 2)],
      soldBy: [
        seller('Asrak the Proud', 'DESTRUCTION', 'The Inevitable City'),
        seller('Rupert the Humble', 'ORDER', 'Altdorf'),
      ],
    },
    {
      price: 400_000,
      requiredItems: [currency('297', 'Sentinel Soul', 1)],
      soldBy: [
        seller('Helgayaga Stoneheart', 'ORDER', 'Karaz-a-Karak Middle Deeps'),
        seller('Smith-Boss Tikkel', 'DESTRUCTION', 'Karak Eight Peaks Da Deeps'),
        seller('Malnourished Margaret', 'ORDER', 'Altdorf'),
        seller('Blump', 'DESTRUCTION', 'The Inevitable City'),
      ],
    },
  ];

  it('drops orphans, test vendors, and Dev\'s Doubloon, and keeps a free librarian price', () => {
    const options = normalizeVendorNodes([
      { price: 100, requiredItems: [], soldBy: [] },
      { price: 100, requiredItems: [], soldBy: null },
      {
        price: 5,
        requiredItems: [currency('1', 'Real Token', 1)],
        soldBy: [seller('Dev Test Quartermaster', 'ORDER', 'Altdorf')],
      },
      {
        price: 5,
        requiredItems: [currency('1', 'Real Token', 1)],
        soldBy: [seller('Doomsday test', 'ORDER')],
      },
      {
        price: 9,
        requiredItems: [currency('666666', "Dev's Doubloon", 1)],
        soldBy: [seller('Real Merchant', 'ORDER', 'Altdorf')],
      },
      {
        price: 0,
        requiredItems: [],
        soldBy: [seller('Tome Librarian', 'ORDER', 'Altdorf'), seller('Dev Test Ghost', 'ORDER')],
      },
      {
        price: 12,
        requiredItems: [currency('208470', 'War Crest', 4)],
        soldBy: [seller('Dev Test Extra', 'ORDER'), seller('Ironguard Grunna', 'ORDER', 'Karaz-a-Karak')],
      },
    ]);

    expect(options).toHaveLength(2);
    expect(options[0].components[0].name).toBe('War Crest');
    expect(options[0].vendors.map((vendor) => vendor.name)).toEqual(['Ironguard Grunna']);
    expect(options[1].money).toBe(0);
    expect(options[1].components).toHaveLength(0);
    expect(options[1].vendors.map((vendor) => vendor.name)).toEqual(['Tome Librarian']);
  });

  it('ranks War Crest above an Aged armor trade-in and keeps the trade-in as an alternate', () => {
    const options = normalizeVendorNodes([
      {
        price: 0,
        requiredItems: [material('435116', 'Aged Warlord Greathelm', 1)],
        soldBy: [seller('Grim Rhyn-Maraz', 'ORDER', 'Altdorf')],
      },
      {
        price: 0,
        requiredItems: [currency('208470', 'War Crest', 1500)],
        soldBy: [seller('Grim Rhyn-Maraz', 'ORDER', 'Altdorf')],
      },
      {
        price: 0,
        requiredItems: [material('436492', 'Aged Monarch Greathelm of the Unstoppable', 1)],
        soldBy: [seller('Valenor', 'ORDER', 'Altdorf')],
      },
    ]);

    expect(options).toHaveLength(3);
    expect(options[0].components.map((component) => [component.name, component.count])).toEqual([
      ['War Crest', 1500],
    ]);
    expect(options.slice(1).map((option) => option.components[0].name)).toEqual([
      'Aged Warlord Greathelm',
      'Aged Monarch Greathelm of the Unstoppable',
    ]);
    expect(compareCostOptions(options[0], options[1])).toBeLessThan(0);
  });

  it('does not let an empty vendor listing outrank a War Crest price', () => {
    const invader = normalizeVendorNodes([
      {
        price: 0,
        requiredItems: [],
        soldBy: [],
      },
      {
        price: 0,
        requiredItems: [currency('208470', 'War Crest', 500)],
        soldBy: [seller('Solveig Kvinn-Zul', 'ORDER', 'Altdorf')],
      },
    ]);
    expect(invader).toHaveLength(1);
    expect(invader[0].components.map((component) => [component.name, component.count])).toEqual([
      ['War Crest', 500],
    ]);

    const withPlaceholderSeller = normalizeVendorNodes([
      {
        price: 0,
        requiredItems: [],
        soldBy: [seller('Placeholder Quartermaster', 'ORDER', 'Altdorf')],
      },
      {
        price: 0,
        requiredItems: [currency('208470', 'War Crest', 500)],
        soldBy: [seller('Solveig Kvinn-Zul', 'ORDER', 'Altdorf')],
      },
    ]);
    expect(withPlaceholderSeller).toHaveLength(2);
    expect(withPlaceholderSeller[0].components[0].name).toBe('War Crest');
    expect(withPlaceholderSeller[0].components[0].count).toBe(500);
    expect(withPlaceholderSeller[1].components).toHaveLength(0);
    expect(withPlaceholderSeller[1].vendors.map((vendor) => vendor.name)).toEqual(['Placeholder Quartermaster']);
  });

  it('prefers a currency-only price over money, then fewer components, then smaller counts', () => {
    const options = normalizeVendorNodes(bloodlust);
    expect(options.map((option) => option.money)).toEqual([0, 400_000]);
    expect(options[0].components.map((component) => component.count)).toEqual([2]);
    expect(compareCostOptions(
      { money: 50_000, components: [{ id: '1', name: 'A', type: 'CURRENCY', iconUrl: '', count: 1 }], vendors: [] },
      { money: 10_000, components: [], vendors: [] },
    )).toBeGreaterThan(0);

    const many = normalizeVendorNodes([
      {
        price: 0,
        requiredItems: [currency('1', 'Token', 5), currency('2', 'Crest', 1)],
        soldBy: [seller('A', 'ORDER')],
      },
      {
        price: 0,
        requiredItems: [currency('3', 'Medal', 9)],
        soldBy: [seller('B', 'ORDER')],
      },
      {
        price: 0,
        requiredItems: [currency('4', 'Gem', 2)],
        soldBy: [seller('C', 'ORDER')],
      },
    ]);
    expect(many.map((option) => option.components[0].name)).toEqual(['Gem', 'Medal', 'Token']);
  });

  it('uses the yellow War Emblem coin and leaves other icons on the armory', () => {
    const [option] = normalizeVendorNodes([{
      price: 0,
      requiredItems: [
        currency('19457', 'War Emblem', 2, 'https://armory.returnofreckoning.com/item/11154'),
        currency('208470', 'War Crest', 1, 'https://armory.returnofreckoning.com/item/8457'),
      ],
      soldBy: [seller('Ironguard Grunna', 'ORDER', 'Karaz-a-Karak')],
    }]);
    const emblem = option.components.find((component) => component.id === '19457');
    const crest = option.components.find((component) => component.id === '208470');
    expect(emblem?.iconUrl).toBe('https://assets.warol.net/live/icons/25034.png');
    expect(crest?.iconUrl).toBe('https://armory.returnofreckoning.com/item/8457');
    expect(iconUrlForCostItem('19457', 'https://armory.returnofreckoning.com/item/11154'))
      .toBe('https://assets.warol.net/live/icons/25034.png');
    expect(iconUrlForCostItem('208470', 'https://armory.returnofreckoning.com/item/8457'))
      .toBe('https://armory.returnofreckoning.com/item/8457');
  });

  it('sorts War Crest ahead of other currencies and puts trade-ins after them', () => {
    const [option] = normalizeVendorNodes([{
      price: 0,
      requiredItems: [
        material('461', 'Genesis Shard of the Warrior', 1),
        currency('492', 'Genesis Crest', 10),
        currency('208470', 'War Crest', 3),
      ],
      soldBy: [seller('Count Jurbreg', 'ORDER', 'Altdorf')],
    }]);
    expect(option.components.map((component) => component.name)).toEqual([
      'War Crest',
      'Genesis Crest',
      'Genesis Shard of the Warrior',
    ]);
  });

  it('filters vendors to the loadout realm and names the first one with a zone', () => {
    const options = optionsForRealm(normalizeVendorNodes(bloodlust), 'ORDER');
    expect(options[0].vendors.map((vendor) => vendor.name)).toEqual(['Rupert the Humble']);
    expect(vendorLine(options[0])).toEqual({ name: 'Rupert the Humble', title: null, zone: 'Altdorf', more: 0 });
    expect(options[1].vendors.map((vendor) => vendor.name)).toEqual([
      'Helgayaga Stoneheart',
      'Malnourished Margaret',
    ]);
    expect(vendorLine(options[1])).toEqual({
      name: 'Helgayaga Stoneheart',
      title: null,
      zone: 'Karaz-a-Karak Middle Deeps',
      more: 1,
    });
  });

  it('keeps a plain soldBy title and title-cases a leftover enum token', () => {
    const [option] = normalizeVendorNodes([{
      price: 0,
      requiredItems: [],
      soldBy: [
        seller('Ironguard Grunna', 'ORDER', 'Karaz-a-Karak', 'Annihilator Armor Quartermaster'),
        seller('Ironguard Grunna', 'ORDER', 'Altdorf', 'WEAPON_MERCHANT'),
      ],
    }]);
    expect(option.vendors[0].title).toBe('Annihilator Armor Quartermaster');
    expect(vendorLine(option)).toEqual({
      name: 'Ironguard Grunna',
      title: 'Annihilator Armor Quartermaster',
      zone: 'Karaz-a-Karak, Altdorf',
      more: 0,
    });

    const [legacy] = normalizeVendorNodes([{
      price: 0,
      requiredItems: [],
      soldBy: [seller('Rupert the Humble', 'ORDER', 'Altdorf', '  WEAPON_MERCHANT  ')],
    }]);
    expect(legacy.vendors[0].title).toBe('Weapon Merchant');
    expect(vendorLine(legacy)?.title).toBe('Weapon Merchant');
  });

  it('drops an other-realm-only price when this realm or a neutral vendor sells another way', () => {
    const raw: RawVendorNode[] = [
      {
        price: 0,
        requiredItems: [currency('1', 'Token', 1)],
        soldBy: [seller('Destruction Only', 'DESTRUCTION', 'The Inevitable City')],
      },
      {
        price: 400_000,
        requiredItems: [currency('2', 'Soul', 1)],
        soldBy: [
          seller('Neutral Librarian', 'NEUTRAL', 'Altdorf'),
          seller('Order Merchant', 'ORDER', 'Karaz-a-Karak'),
          seller('Dest Merchant', 'DESTRUCTION', 'The Inevitable City'),
        ],
      },
    ];
    const normalized = normalizeVendorNodes(raw);
    expect(normalized[0].money).toBe(0);
    const forOrder = optionsForRealm(normalized, 'ORDER');
    expect(forOrder.map((option) => option.money)).toEqual([400_000]);
    expect(forOrder[0].vendors.map((vendor) => vendor.name)).toEqual(['Neutral Librarian', 'Order Merchant']);
    const forDestruction = optionsForRealm(normalized, 'DESTRUCTION');
    expect(forDestruction.map((option) => option.money)).toEqual([0, 400_000]);
    expect(forDestruction[1].vendors.map((vendor) => vendor.name)).toEqual(['Dest Merchant', 'Neutral Librarian']);
  });

  it('keeps the other realm when nobody on this realm sells the item', () => {
    const [option] = optionsForRealm(normalizeVendorNodes([{
      price: 0,
      requiredItems: [currency('1', 'Token', 1)],
      soldBy: [seller('Only Destruction', 'DESTRUCTION', 'The Inevitable City')],
    }]), 'ORDER');
    expect(option.vendors.map((vendor) => vendor.name)).toEqual(['Only Destruction']);
  });

  it('merges listings that cost the same thing and de-duplicates vendors by name', () => {
    const [option] = normalizeVendorNodes([
      {
        price: 0,
        requiredItems: [currency('208470', 'War Crest', 45)],
        soldBy: [seller('Ironguard Grunna', 'ORDER', 'Karaz-a-Karak')],
      },
      {
        price: 0,
        requiredItems: [currency('208470', 'War Crest', 45)],
        soldBy: [
          seller('Ironguard Grunna', 'ORDER', 'Reikwald'),
          seller('Second Merchant', 'ORDER', 'Altdorf'),
        ],
      },
    ]);
    expect(option.vendors).toHaveLength(2);
    expect(option.vendors[0]).toMatchObject({
      name: 'Ironguard Grunna',
      zones: ['Karaz-a-Karak', 'Reikwald'],
    });
  });
});

describe('loadout totals', () => {
  function option(partial: Partial<CostOption> & Pick<CostOption, 'money' | 'components'>): CostOption {
    return { vendors: [], ...partial };
  }

  it('sums the preferred option and does not treat a missing price as zero', () => {
    const total = aggregateLoadoutCost([
      {
        slotLabel: 'Boots',
        itemId: 'boots',
        itemName: 'Annihilator Steadkeeps',
        error: false,
        options: [option({ money: 0, components: [{ id: '208470', name: 'War Crest', type: 'CURRENCY', iconUrl: '/crest', count: 45 }] })],
      },
      {
        slotLabel: 'Main Hand',
        itemId: 'bloodlust',
        itemName: 'Bloodlust',
        error: false,
        options: [
          option({ money: 0, components: [{ id: '1605', name: "Sentinel Veteran's Medallion", type: 'CURRENCY', iconUrl: '/med', count: 2 }] }),
          option({ money: 400_000, components: [{ id: '297', name: 'Sentinel Soul', type: 'CURRENCY', iconUrl: '/soul', count: 1 }] }),
        ],
      },
      {
        slotLabel: 'Jewellery 1',
        itemId: 'chain',
        itemName: 'Beastlord Warchain',
        error: false,
        options: [option({
          money: 500_000,
          components: [{ id: '1900', name: 'Beastlord Token', type: 'CURRENCY', iconUrl: '/tok', count: 3 }],
        })],
      },
      {
        slotLabel: 'Jewellery 2',
        itemId: 'shard',
        itemName: "Forebearer's Shard of the Warrior",
        error: false,
        options: [option({
          money: 0,
          components: [
            { id: '492', name: 'Genesis Crest', type: 'CURRENCY', iconUrl: '/gen', count: 10 },
            { id: '461', name: 'Genesis Shard of the Warrior', type: 'ACCESSORY', iconUrl: '/shard', count: 1 },
          ],
        })],
      },
      {
        slotLabel: 'Jewellery 4',
        itemId: 'icon',
        itemName: 'Icon of the Assailant',
        error: false,
        options: [],
      },
      {
        slotLabel: 'Body talisman',
        itemId: 'tal',
        itemName: 'Bloodrage Talisman',
        error: false,
        options: [],
      },
      {
        slotLabel: 'Helm',
        itemId: 'pending',
        itemName: 'Still Loading',
        error: false,
        options: null,
      },
    ]);

    expect(total.pricedCount).toBe(4);
    expect(total.totalCount).toBe(7);
    expect(total.pendingCount).toBe(1);
    expect(total.money).toBe(500_000);
    expect(total.currencies.map((stack) => [stack.name, stack.count])).toEqual([
      ['War Crest', 45],
      ['Genesis Crest', 10],
      ['Beastlord Token', 3],
      ["Sentinel Veteran's Medallion", 2],
    ]);
    expect(total.materials.map((stack) => stack.name)).toEqual(['Genesis Shard of the Warrior']);
    expect(total.unpriced.map((entry) => entry.itemName)).toEqual(['Icon of the Assailant', 'Bloodrage Talisman']);
    expect(total.alternatives).toEqual(['Bloodlust']);
    expect(total.rows.find((row) => row.itemName === 'Still Loading')?.pending).toBe(true);
  });

  it('counts War Crest for Warlord pieces instead of the Aged trade-in', () => {
    const options = normalizeVendorNodes([
      {
        price: 0,
        requiredItems: [material('435116', 'Aged Warlord Greathelm', 1)],
        soldBy: [seller('Grim Rhyn-Maraz', 'ORDER', 'Altdorf')],
      },
      {
        price: 0,
        requiredItems: [currency('208470', 'War Crest', 1500)],
        soldBy: [seller('Grim Rhyn-Maraz', 'ORDER', 'Altdorf')],
      },
    ]);
    const total = aggregateLoadoutCost([{
      slotLabel: 'Helm',
      itemId: '436633',
      itemName: 'Warlord Greathelm',
      error: false,
      options,
    }]);
    expect(total.currencies.map((stack) => [stack.name, stack.count])).toEqual([['War Crest', 1500]]);
    expect(total.materials).toEqual([]);
    expect(total.alternatives).toEqual(['Warlord Greathelm']);
    expect(total.rows[0].option?.components[0].name).toBe('War Crest');
  });

  it('does not zero a loadout total when an empty listing sits beside a War Crest price', () => {
    const options = normalizeVendorNodes([
      {
        price: 0,
        requiredItems: [],
        soldBy: [seller('Placeholder Quartermaster', 'ORDER', 'Altdorf')],
      },
      {
        price: 0,
        requiredItems: [currency('208470', 'War Crest', 500)],
        soldBy: [seller('Solveig Kvinn-Zul', 'ORDER', 'Altdorf')],
      },
    ]);
    const total = aggregateLoadoutCost([{
      slotLabel: 'Boots',
      itemId: '434912',
      itemName: 'Invader Steadkeeps',
      error: false,
      options,
    }]);
    expect(total.currencies.map((stack) => [stack.name, stack.count])).toEqual([['War Crest', 500]]);
    expect(total.pricedCount).toBe(1);
    expect(total.money).toBe(0);
  });

  it('orders compare columns with War Crest first and bolds the lower positive price', () => {
    const empty = aggregateLoadoutCost([]);
    const left = aggregateLoadoutCost([
      {
        slotLabel: 'Helm',
        itemId: 'a',
        itemName: 'A',
        error: false,
        options: [option({
          money: 500_000,
          components: [
            { id: '208470', name: 'War Crest', type: 'CURRENCY', iconUrl: '/c', count: 100 },
            { id: '1900', name: 'Beastlord Token', type: 'CURRENCY', iconUrl: '/t', count: 3 },
          ],
        })],
      },
    ]);
    const right = aggregateLoadoutCost([
      {
        slotLabel: 'Helm',
        itemId: 'b',
        itemName: 'B',
        error: false,
        options: [option({
          money: 0,
          components: [
            { id: '208470', name: 'War Crest', type: 'CURRENCY', iconUrl: '/c', count: 40 },
            { id: '492', name: 'Genesis Crest', type: 'CURRENCY', iconUrl: '/g', count: 5 },
          ],
        })],
      },
    ]);
    expect(compareCurrencies(left, right).map((row) => row.name)).toEqual([
      'War Crest',
      'Genesis Crest',
      'Beastlord Token',
    ]);
    expect(compareCurrencies(left, empty)[0].countB).toBe(0);
    expect(costCompareClass(100, 40, 'A')).toBe('text-green-400');
    expect(costCompareClass(40, 100, 'B')).toBe('font-bold text-red-300');
    expect(costCompareClass(3, 0, 'A')).toBe('text-green-400');
    expect(costCompareClass(0, 3, 'B')).toBe('text-gray-400');
    expect(costCompareClass(5, 5, 'A')).toBe('text-green-400');
  });
});

describe('quest and influence sources', () => {
  const quests = readQuestSources('434096', [
    {
      id: '14107',
      name: 'Every Last Scrap',
      raceRestriction: ['DWARF', 'HIGH_ELF', 'EMPIRE'],
      careerRestriction: ['IRON_BREAKER', 'SLAYER'],
      rewardsChoice: [{ item: { id: '434096' } }],
      rewardsGiven: [],
      starterCreatures: [{ realm: 'ORDER', spawns: [{ zone: { name: 'High Pass' } }] }],
    },
    {
      id: '33062',
      name: 'Lifting Spirits',
      raceRestriction: ['ORC', 'GOBLIN', 'CHAOS', 'DARK_ELF'],
      careerRestriction: [],
      rewardsGiven: [{ item: { id: '434096' } }],
      rewardsChoice: [],
      starterCreatures: [{ realm: 'DESTRUCTION', spawns: [{ zone: { name: 'The Inevitable City' } }] }],
    },
    {
      id: '9',
      name: 'Slayer Only',
      raceRestriction: ['DWARF', 'EMPIRE', 'HIGH_ELF'],
      careerRestriction: ['SLAYER'],
      rewardsChoice: [],
      rewardsGiven: [{ item: { id: '434096' } }],
      starterCreatures: [],
    },
  ]);
  const chapters = [
    { id: '204', name: 'The Inevitable City: Bloodwrought Enclaves (Order)' },
    { id: '305', name: 'The Inevitable City: Bloodwrought Enclaves (Destruction)' },
  ];

  it('marks choice rewards, keeps the matching realm and career, and counts the rest', () => {
    expect(quests[0].choice).toBe(true);
    expect(quests[1].choice).toBe(false);
    const [quest, influence] = rewardLines(quests, chapters, 'ORDER', Career.IRON_BREAKER);
    expect(quest).toEqual({
      prefix: 'Quest reward',
      name: 'Every Last Scrap',
      zone: 'High Pass',
      choice: true,
      more: 0,
    });
    expect(influence).toEqual({
      prefix: 'Influence reward',
      name: 'The Inevitable City: Bloodwrought Enclaves (Order)',
      zone: null,
      choice: false,
      more: 0,
    });
  });

  it('uses the destruction quest and chapter for a destruction career', () => {
    const [quest, influence] = rewardLines(quests, chapters, 'DESTRUCTION', Career.CHOPPA);
    expect(quest.name).toBe('Lifting Spirits');
    expect(quest.zone).toBe('The Inevitable City');
    expect(quest.choice).toBe(false);
    expect(influence.name).toContain('(Destruction)');
  });

  it('keeps this realm when the career filter removes every quest, and hides other realms', () => {
    const lines = rewardLines(quests, [], 'ORDER', Career.CHOPPA);
    expect(lines.map((line) => line.name)).toEqual(['Every Last Scrap']);
    expect(lines[0].more).toBe(1);
    expect(lines[0].name).not.toBe('Lifting Spirits');
  });

  it('shows no quest line when every quest belongs to the other realm', () => {
    const onlyDestruction = quests.filter((quest) => quest.name === 'Lifting Spirits');
    expect(rewardLines(onlyDestruction, [], 'ORDER', Career.IRON_BREAKER)).toEqual([]);
  });

  it('does not count a filtered other-realm quest or chapter when the page is complete', () => {
    const pair = quests.filter((quest) => quest.name === 'Every Last Scrap' || quest.name === 'Lifting Spirits');
    const lines = rewardLines(pair, chapters, 'ORDER', Career.IRON_BREAKER, {
      quests: pair.length,
      chapters: chapters.length,
      questsFetched: pair.length,
      chaptersFetched: chapters.length,
    });
    expect(lines[0].name).toBe('Every Last Scrap');
    expect(lines[0].more).toBe(0);
    expect(lines[1].name).toContain('(Order)');
    expect(lines[1].more).toBe(0);
  });

  it('adds only the unfetched tail when the page was cut', () => {
    const page = quests;
    const [quest, chapter] = rewardLines(page, chapters, 'ORDER', Career.CHOPPA, {
      quests: 6,
      chapters: 5,
      questsFetched: page.length,
      chaptersFetched: chapters.length,
    });
    // Two Order quests survive, one is shown, and 6 - 3 were not fetched.
    expect(quest.name).toBe('Every Last Scrap');
    expect(quest.more).toBe(1 + (6 - page.length));
    // One Order chapter is shown, and 5 - 2 were not fetched.
    expect(chapter.more).toBe(0 + (5 - chapters.length));
  });

  it('returns no lines when the item has no quest or chapter', () => {
    expect(rewardLines([], [], 'ORDER', Career.IRON_BREAKER)).toEqual([]);
  });

  it('labels an unpriced quest reward in the loadout footnote data', () => {
    const total = aggregateLoadoutCost([{
      slotLabel: 'Boots',
      itemId: '434096',
      itemName: 'Annihilator Steadkeeps',
      error: false,
      options: [],
      questReward: true,
      influenceReward: false,
    }]);
    expect(total.unpriced).toEqual([{
      slotLabel: 'Boots',
      itemName: 'Annihilator Steadkeeps',
      questReward: true,
      influenceReward: false,
    }]);
    expect(total.pricedCount).toBe(0);
  });
});

describe('realm for career', () => {
  it('maps Order and Destruction careers', () => {
    expect(realmForCareer(Career.IRON_BREAKER)).toBe('ORDER');
    expect(realmForCareer(Career.WITCH_HUNTER)).toBe('ORDER');
    expect(realmForCareer(Career.ARCHMAGE)).toBe('ORDER');
    expect(realmForCareer(Career.CHOPPA)).toBe('DESTRUCTION');
    expect(realmForCareer(Career.SORCERER)).toBe('DESTRUCTION');
    expect(realmForCareer(null)).toBeNull();
  });
});

describe('item cost requests', () => {
  beforeEach(() => {
    resetItemCostsForTests();
  });

  it('dedupes a turn into one flush and does not refetch a cached id', async () => {
    const calls: string[][] = [];
    setItemCostFetcher(async (ids) => {
      calls.push([...ids]);
      return ids.map((id) => ({ id, nodes: [] }));
    });
    await Promise.all([
      ensureCosts(['a', 'b']),
      ensureCosts(['b', 'c']),
    ]);
    expect(calls).toEqual([['a', 'b', 'c']]);
    await ensureCosts(['a', 'c']);
    expect(calls).toHaveLength(1);
    expect(useItemCostStore.getState().byId.a.status).toBe('ready');
  });

  it('requests parallel chunks of 10', async () => {
    const calls: string[][] = [];
    setItemCostFetcher(async (ids) => {
      calls.push([...ids]);
      return ids.map((id) => ({ id, nodes: [] }));
    });
    const ids = Array.from({ length: 16 }, (_, index) => String(index + 1));
    await ensureCosts(ids);
    expect(calls.map((chunk) => chunk.length).sort((a, b) => a - b)).toEqual([6, 10]);
    expect(calls.flat().sort()).toEqual([...ids].sort());
  });

  it('publishes a failed price without caching it, then retries after the backoff', async () => {
    const now = 1_700_000_000_000;
    const clock = vi.spyOn(Date, 'now').mockReturnValue(now);
    let calls = 0;
    setItemCostFetcher(async (ids) => {
      calls += 1;
      if (calls === 1) throw new Error('vendor query failed');
      return ids.map((id) => ({ id, nodes: [] }));
    });
    try {
      await ensureCosts(['missing']);
      expect(useItemCostStore.getState().byId.missing).toEqual({ status: 'error', options: [] });
      await ensureCosts(['missing']);
      expect(calls).toBe(1);
      clock.mockReturnValue(now + COST_ERROR_RETRY_MS);
      await ensureCosts(['missing']);
      expect(calls).toBe(2);
      expect(useItemCostStore.getState().byId.missing.status).toBe('ready');
    } finally {
      clock.mockRestore();
    }
    const total = aggregateLoadoutCost([{
      slotLabel: 'Helm',
      itemId: 'missing',
      itemName: 'Missing',
      error: true,
      options: [],
    }]);
    expect(total.pricedCount).toBe(0);
    expect(total.unpriced).toHaveLength(0);
    expect(total.unavailable.map((entry) => entry.itemName)).toEqual(['Missing']);
  });

  it('flags a vendor page that stopped before totalCount', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    try {
      expect(vendorPageTruncated('434096', 8, 6)).toBe(true);
      expect(warn).toHaveBeenCalledWith('Item 434096 soldByVendors listed 8 rows; kept 6.');
      expect(vendorPageTruncated('434096', 6, 6)).toBe(false);
      expect(vendorPageTruncated('434096', null, 1)).toBe(false);
      expect(vendorPageTruncated('434096', 6, 4, 'rewardedFromQuests')).toBe(true);
      expect(warn).toHaveBeenCalledWith('Item 434096 rewardedFromQuests listed 6 rows; kept 4.');
      expect(vendorPageTruncated('434096', 5, 4, 'rewardedFromChapters')).toBe(true);
      expect(warn).toHaveBeenCalledWith('Item 434096 rewardedFromChapters listed 5 rows; kept 4.');
    } finally {
      warn.mockRestore();
    }
    setItemCostFetcher(async () => [{ id: '434096', nodes: [], truncated: true }]);
    await ensureCosts(['434096']);
    expect(useItemCostStore.getState().byId['434096'].truncated).toBe(true);
  });
});
