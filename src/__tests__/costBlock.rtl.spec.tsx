import { describe, it, expect, beforeEach } from 'vitest';
import '@testing-library/jest-dom/vitest';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CostBlock from '../components/tooltip/CostBlock';
import LoadoutCostPanel from '../components/panels/LoadoutCostPanel';
import {
  normalizeVendorNodes,
  resetItemCostsForTests,
  seedItemCostsForTests,
  type CostOption,
  type RawVendorNode,
} from '../services/loadout/itemCosts';
import { useLoadoutStore } from '../store/loadout/loadoutStore';
import { createInitialLoadout, initialStats } from '../store/loadout/state';
import { Career, EquipSlot } from '../types';
import { makeItem } from './factories';

function option(partial: Partial<CostOption> & Pick<CostOption, 'money' | 'components' | 'vendors'>): CostOption {
  return partial;
}

beforeEach(() => {
  resetItemCostsForTests();
  useLoadoutStore.setState({
    loadouts: [],
    currentLoadoutId: null,
    activeSide: 'A',
    sideLoadoutIds: { A: null, B: null },
    sideCareerLoadoutIds: { A: {}, B: {} },
    statsSummary: initialStats,
  });
});

describe('tooltip cost section', () => {
  it('shows the currency name beside its icon and the realm vendor', () => {
    seedItemCostsForTests({
      boots: {
        status: 'ready',
        options: [option({
          money: 0,
          components: [{ id: '208470', name: 'War Crest', type: 'CURRENCY', iconUrl: '/crest.png', count: 45 }],
          vendors: [
            { name: 'Ironguard Grunna', realm: 'ORDER', zones: ['Karaz-a-Karak'] },
            { name: 'Destruction Quartermaster', realm: 'DESTRUCTION', zones: ['The Inevitable City'] },
          ],
        })],
      },
    });
    render(<CostBlock itemId="boots" realm="ORDER" />);
    expect(screen.getByText('Cost')).toBeInTheDocument();
    expect(screen.getByText('Vendor price')).toBeInTheDocument();
    expect(screen.getByText('45')).toBeInTheDocument();
    expect(screen.getByText('War Crest')).toBeInTheDocument();
    expect(document.querySelector('img.cost-ico')?.getAttribute('src')).toBe('/crest.png');
    expect(screen.getByText('Ironguard Grunna')).toBeInTheDocument();
    expect(screen.getByText(/Karaz-a-Karak/)).toBeInTheDocument();
    expect(screen.queryByText('Destruction Quartermaster')).not.toBeInTheDocument();
  });

  it('shows a plain vendor title without splitting it into letters', () => {
    seedItemCostsForTests({
      helm: {
        status: 'ready',
        options: [option({
          money: 0,
          components: [],
          vendors: [{
            name: 'Ironguard Grunna',
            realm: 'ORDER',
            zones: ['Karaz-a-Karak'],
            title: 'Annihilator Armor Quartermaster',
          }],
        })],
      },
    });
    render(<CostBlock itemId="helm" realm="ORDER" />);
    expect(screen.getByText('Ironguard Grunna')).toBeInTheDocument();
    expect(screen.getByText(/Annihilator Armor Quartermaster/)).toBeInTheDocument();
    expect(screen.queryByText(/A n n i h i l a t o r/)).not.toBeInTheDocument();
  });

  it('numbers alternatives and marks the option counted in the total', () => {
    seedItemCostsForTests({
      bloodlust: {
        status: 'ready',
        options: [
          option({
            money: 0,
            components: [{ id: '1605', name: "Sentinel Veteran's Medallion", type: 'CURRENCY', iconUrl: '/med.png', count: 2 }],
            vendors: [{ name: 'Rupert the Humble', realm: 'ORDER', zones: ['Altdorf'] }],
          }),
          option({
            money: 400_000,
            components: [{ id: '297', name: 'Sentinel Soul', type: 'CURRENCY', iconUrl: '/soul.png', count: 1 }],
            vendors: [
              { name: 'Helgayaga Stoneheart', realm: 'ORDER', zones: ['Karaz-a-Karak Middle Deeps'] },
              { name: 'Malnourished Margaret', realm: 'ORDER', zones: ['Altdorf'] },
            ],
          }),
        ],
      },
    });
    render(<CostBlock itemId="bloodlust" realm="ORDER" />);
    expect(screen.getByText('2 ways to buy')).toBeInTheDocument();
    expect(screen.getByText('in total')).toBeInTheDocument();
    expect(screen.getByText('or')).toBeInTheDocument();
    expect(screen.getByText('40')).toBeInTheDocument();
    expect(screen.getByText('+1 more')).toBeInTheDocument();
  });

  it('counts War Crest in the total and still shows the Aged trade-in as an alternate', () => {
    const soldBy: NonNullable<RawVendorNode['soldBy']> = [{
      name: 'Grim Rhyn-Maraz',
      realm: 'ORDER',
      spawns: [{ zone: { name: 'Altdorf' } }],
    }];
    seedItemCostsForTests({
      helm: {
        status: 'ready',
        options: normalizeVendorNodes([
          {
            price: 0,
            requiredItems: [{
              count: 1,
              item: { id: '435116', name: 'Aged Warlord Greathelm', type: 'HEAVY_ARMOR', iconUrl: '/aged.png' },
            }],
            soldBy,
          },
          {
            price: 0,
            requiredItems: [{
              count: 1500,
              item: { id: '208470', name: 'War Crest', type: 'CURRENCY', iconUrl: '/crest.png' },
            }],
            soldBy,
          },
        ]),
      },
    });
    render(<CostBlock itemId="helm" realm="ORDER" />);
    expect(screen.getByText('2 ways to buy')).toBeInTheDocument();
    expect(screen.getByText('War Crest')).toBeInTheDocument();
    expect(screen.getByText('1,500')).toBeInTheDocument();
    expect(screen.getByText('in total')).toBeInTheDocument();
    expect(screen.getByText('or')).toBeInTheDocument();
    expect(screen.getByText('Aged Warlord Greathelm')).toBeInTheDocument();
    expect(screen.getByText('trade-in')).toBeInTheDocument();
  });

  it('tags a non-currency requirement as a trade-in', () => {
    seedItemCostsForTests({
      shard: {
        status: 'ready',
        options: [option({
          money: 0,
          components: [
            { id: '492', name: 'Genesis Crest', type: 'CURRENCY', iconUrl: '/gen.png', count: 10 },
            { id: '461', name: 'Genesis Shard of the Warrior', type: 'ACCESSORY', iconUrl: '/shard.png', count: 1 },
          ],
          vendors: [{ name: 'Count Jurbreg', realm: 'ORDER', zones: ['Altdorf'] }],
        })],
      },
    });
    render(<CostBlock itemId="shard" realm="ORDER" />);
    expect(screen.getByText('trade-in')).toBeInTheDocument();
    expect(screen.getByText('Genesis Shard of the Warrior')).toBeInTheDocument();
    expect(screen.getByText('Genesis Crest')).toBeInTheDocument();
  });

  it('says when gear is not sold, and stays quiet for an unsold talisman', () => {
    seedItemCostsForTests({
      icon: { status: 'ready', options: [] },
      talisman: { status: 'ready', options: [] },
    });
    const { rerender } = render(<CostBlock itemId="icon" />);
    expect(screen.getByText('Not sold by vendors')).toBeInTheDocument();
    expect(screen.getByText('Quest reward, drop or crafted')).toBeInTheDocument();
    rerender(<CostBlock itemId="talisman" isTalisman />);
    expect(screen.queryByText('Not sold by vendors')).not.toBeInTheDocument();
    expect(screen.queryByText('Cost')).not.toBeInTheDocument();
  });

  it('names the quest and influence chapter instead of the unsold line', () => {
    seedItemCostsForTests({
      boots: {
        status: 'ready',
        options: [],
        quests: [
          {
            id: '14107',
            name: 'Every Last Scrap',
            choice: true,
            races: ['DWARF', 'EMPIRE', 'HIGH_ELF'],
            careers: [],
            starters: [{ realm: 'ORDER', zones: ['High Pass'] }],
          },
          {
            id: '33062',
            name: 'Lifting Spirits',
            choice: false,
            races: ['DWARF', 'EMPIRE', 'HIGH_ELF'],
            careers: [],
            starters: [],
          },
        ],
        chapters: [
          { id: '204', name: 'Altdorf: Sigmar Crypts (Order)' },
          { id: '305', name: 'The Inevitable City: Bilerot Burrow (Destruction)' },
        ],
      },
    });
    render(<CostBlock itemId="boots" realm="ORDER" career={Career.IRON_BREAKER} />);
    expect(screen.getByText('Every Last Scrap')).toBeInTheDocument();
    expect(screen.getByText(/Quest reward:/)).toBeInTheDocument();
    expect(screen.getByText(/High Pass/)).toBeInTheDocument();
    expect(screen.getByText(/\(choice\)/)).toBeInTheDocument();
    expect(screen.getByText('+1 more')).toBeInTheDocument();
    expect(screen.getByText('Altdorf: Sigmar Crypts (Order)')).toBeInTheDocument();
    expect(screen.getByText(/Influence reward:/)).toBeInTheDocument();
    expect(screen.queryByText(/Destruction/)).not.toBeInTheDocument();
    expect(screen.queryByText('Not sold by vendors')).not.toBeInTheDocument();
  });

  it('omits the section while the price is missing or the request failed', () => {
    const { rerender } = render(<CostBlock itemId="pending" />);
    expect(screen.queryByText('Cost')).not.toBeInTheDocument();
    act(() => {
      seedItemCostsForTests({ pending: { status: 'error', options: [] } });
    });
    rerender(<CostBlock itemId="pending" />);
    expect(screen.queryByText('Cost')).not.toBeInTheDocument();
    expect(screen.queryByText('Not sold by vendors')).not.toBeInTheDocument();
  });
});

describe('loadout vendor cost card', () => {
  it('lists currencies, gold, trade-ins, and the unpriced note', async () => {
    const loadout = createInitialLoadout('lo-a', 'A');
    loadout.career = Career.IRON_BREAKER;
    loadout.items[EquipSlot.BOOTS] = {
      item: makeItem({ id: 'boots', name: 'Annihilator Steadkeeps', slot: EquipSlot.BOOTS }),
      talismans: [],
    };
    loadout.items[EquipSlot.JEWELLERY4] = {
      item: makeItem({ id: 'icon', name: 'Icon of the Assailant', slot: EquipSlot.JEWELLERY1 }),
      talismans: [makeItem({ id: 'tal', name: 'Bloodrage Talisman', slot: EquipSlot.NONE, type: 'ENHANCEMENT' as never })],
    };
    useLoadoutStore.setState({
      loadouts: [loadout],
      currentLoadoutId: loadout.id,
      sideLoadoutIds: { A: loadout.id, B: null },
    });
    seedItemCostsForTests({
      boots: {
        status: 'ready',
        options: [option({
          money: 500_000,
          components: [{ id: '208470', name: 'War Crest', type: 'CURRENCY', iconUrl: '/crest.png', count: 45 }],
          vendors: [],
        })],
      },
      icon: { status: 'ready', options: [] },
      tal: { status: 'ready', options: [] },
    });

    render(<LoadoutCostPanel loadoutId="lo-a" />);
    expect(screen.getByText('Vendor cost')).toBeInTheDocument();
    expect(screen.getByText('1 of 3 items priced')).toBeInTheDocument();
    expect(screen.getByText('War Crest')).toBeInTheDocument();
    expect(screen.getByText('45')).toBeInTheDocument();
    expect(screen.getByText('Gold')).toBeInTheDocument();
    expect(screen.getByText('50')).toBeInTheDocument();
    expect(screen.getByText(/Icon of the Assailant, Bloodrage Talisman/)).toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /By slot/ }));
    expect(screen.getByText('Boots')).toBeInTheDocument();
    expect(screen.getByText('Jewellery 4 talisman')).toBeInTheDocument();
    expect(screen.getAllByText('no vendor price')).toHaveLength(2);
  });
});
