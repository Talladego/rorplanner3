import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { ReactNode } from 'react';
import '@testing-library/jest-dom/vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ResultsList from '../components/selector/ResultsList';
import { loadoutService } from '../services/loadout/loadoutService';
import { loadoutStoreAdapter } from '../store/loadout/loadoutStoreAdapter';
import { useLoadoutStore } from '../store/loadout/loadoutStore';
import { initialStats } from '../store/loadout/state';
import { Career, EquipSlot, ItemType, Race } from '../types';
import { makeItem } from './factories';
import { UNEQUIP_OFF_HAND_FIRST } from '../utils/items';
import { setBlockInvalidItems } from '../services/ui/selectorPrefs';

vi.mock('../components/tooltip/Tooltip', () => ({
  default: ({ children }: { children: ReactNode }) => <>{children}</>,
}));

function resetStore() {
  useLoadoutStore.setState({
    loadouts: [],
    currentLoadoutId: null,
    activeSide: 'A',
    sideLoadoutIds: { A: null, B: null },
    sideCareerLoadoutIds: { A: {}, B: {} },
    statsSummary: initialStats,
  } as never);
}

const twoHand = makeItem({
  id: '2h',
  name: 'Great Axe',
  slot: EquipSlot.MAIN_HAND,
  type: ItemType.AXE,
  twoHanded: true,
  iconUrl: 'https://example.com/axe.png',
});
const oneHand = makeItem({
  id: '1h',
  name: 'Short Sword',
  slot: EquipSlot.MAIN_HAND,
  type: ItemType.SWORD,
  twoHanded: false,
  iconUrl: 'https://example.com/sword.png',
});
const offHand = makeItem({
  id: 'off',
  name: 'Buckler',
  slot: EquipSlot.OFF_HAND,
  type: ItemType.SWORD,
  iconUrl: 'https://example.com/buckler.png',
});

describe('ResultsList two-handed main hand', () => {
  beforeEach(() => {
    resetStore();
    setBlockInvalidItems(true);
  });

  it('disables a two-handed weapon and ignores the click while an off-hand is equipped', async () => {
    const id = loadoutService.createLoadout('Side A', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    loadoutStoreAdapter.setItemForLoadout(id, EquipSlot.OFF_HAND, offHand);
    const onSelect = vi.fn();

    render(
      <ResultsList
        items={[twoHand, oneHand]}
        isTalismanMode={false}
        loadoutId={id}
        slot={EquipSlot.MAIN_HAND}
        career={Career.SLAYER}
        onSelect={onSelect}
        statsFilter={[]}
      />,
    );

    const blocked = screen.getByTitle(UNEQUIP_OFF_HAND_FIRST);
    expect(blocked.className).toContain('cursor-not-allowed');
    expect(blocked).toHaveTextContent(UNEQUIP_OFF_HAND_FIRST);
    expect(blocked).toHaveTextContent('Great Axe');
    await userEvent.click(blocked);
    expect(onSelect).not.toHaveBeenCalled();

    await userEvent.click(screen.getByText('Short Sword'));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(oneHand);
  });

  it('shows the unequip reason when block invalid items is off', async () => {
    setBlockInvalidItems(false);
    const id = loadoutService.createLoadout('Side A', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    loadoutStoreAdapter.setItemForLoadout(id, EquipSlot.OFF_HAND, offHand);
    const onSelect = vi.fn();

    render(
      <ResultsList
        items={[twoHand, oneHand]}
        isTalismanMode={false}
        loadoutId={id}
        slot={EquipSlot.MAIN_HAND}
        career={Career.SLAYER}
        onSelect={onSelect}
        statsFilter={[]}
        blockInvalidItems={false}
      />,
    );

    const blocked = screen.getByTitle(UNEQUIP_OFF_HAND_FIRST);
    expect(blocked).toHaveTextContent(UNEQUIP_OFF_HAND_FIRST);
    expect(blocked.className).toContain('cursor-not-allowed');
    await userEvent.click(blocked);
    expect(onSelect).not.toHaveBeenCalled();
    expect(loadoutStoreAdapter.getLoadouts().find(l => l.id === id)?.items[EquipSlot.OFF_HAND]?.item?.id).toBe('off');

    await userEvent.click(screen.getByText('Short Sword'));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(onSelect).toHaveBeenCalledWith(oneHand);
  });

  it('shows a career or race restriction instead of the off-hand reason', async () => {
    const id = loadoutService.createLoadout('Side A', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    loadoutStoreAdapter.setItemForLoadout(id, EquipSlot.OFF_HAND, offHand);
    const careerLocked = makeItem({
      id: 'career-2h',
      name: 'Choppa Axe',
      slot: EquipSlot.MAIN_HAND,
      type: ItemType.AXE,
      twoHanded: true,
      careerRestriction: [Career.CHOPPA],
      iconUrl: 'https://example.com/choppa.png',
    });
    const raceLocked = makeItem({
      id: 'race-2h',
      name: 'Empire Axe',
      slot: EquipSlot.MAIN_HAND,
      type: ItemType.AXE,
      twoHanded: true,
      raceRestriction: [Race.EMPIRE],
      iconUrl: 'https://example.com/empire.png',
    });
    const onSelect = vi.fn();

    const { unmount } = render(
      <ResultsList
        items={[careerLocked, raceLocked]}
        isTalismanMode={false}
        loadoutId={id}
        slot={EquipSlot.MAIN_HAND}
        career={Career.SLAYER}
        onSelect={onSelect}
        statsFilter={[]}
        blockInvalidItems={false}
      />,
    );

    expect(screen.getByText('Not usable by this career')).toBeInTheDocument();
    expect(screen.getByText('Not usable by this race')).toBeInTheDocument();
    expect(screen.queryByText(UNEQUIP_OFF_HAND_FIRST)).toBeNull();
    await userEvent.click(screen.getByText('Choppa Axe'));
    await userEvent.click(screen.getByText('Empire Axe'));
    expect(onSelect).not.toHaveBeenCalled();
    unmount();

    render(
      <ResultsList
        items={[careerLocked]}
        isTalismanMode={false}
        loadoutId={id}
        slot={EquipSlot.MAIN_HAND}
        career={Career.SLAYER}
        onSelect={onSelect}
        statsFilter={[]}
      />,
    );
    expect(screen.getByText('Not usable by this career')).toBeInTheDocument();
    expect(screen.queryByText(UNEQUIP_OFF_HAND_FIRST)).toBeNull();
  });

  it('lets a two-handed weapon be selected when the off-hand is empty', async () => {
    const id = loadoutService.createLoadout('Side A', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    const onSelect = vi.fn();

    render(
      <ResultsList
        items={[twoHand]}
        isTalismanMode={false}
        loadoutId={id}
        slot={EquipSlot.MAIN_HAND}
        career={Career.SLAYER}
        onSelect={onSelect}
        statsFilter={[]}
      />,
    );

    expect(screen.queryByTitle(UNEQUIP_OFF_HAND_FIRST)).toBeNull();
    expect(screen.queryByText(UNEQUIP_OFF_HAND_FIRST)).toBeNull();
    await userEvent.click(screen.getByText('Great Axe'));
    expect(onSelect).toHaveBeenCalledWith(twoHand);
  });

  it('still blocks off-hand rows while a two-handed main hand is equipped', async () => {
    const id = loadoutService.createLoadout('Side A', 40, 80);
    loadoutStoreAdapter.setCareer(Career.SLAYER);
    loadoutStoreAdapter.setItemForLoadout(id, EquipSlot.MAIN_HAND, twoHand);
    const onSelect = vi.fn();

    render(
      <ResultsList
        items={[offHand]}
        isTalismanMode={false}
        loadoutId={id}
        slot={EquipSlot.OFF_HAND}
        career={Career.SLAYER}
        onSelect={onSelect}
        statsFilter={[]}
      />,
    );

    expect(screen.getByText('Two-handed main-hand equipped')).toBeInTheDocument();
    await userEvent.click(screen.getByText('Buckler'));
    expect(onSelect).not.toHaveBeenCalled();
  });
});
