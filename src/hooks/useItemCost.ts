import { useEffect, useMemo } from 'react';
import { useLoadoutStore } from './useLoadoutStore';
import { useItemCostStore, type ItemCostRecord } from '../store/itemCost/itemCostStore';
import { realmForCareer, type CostRealm } from '../constants/costRules';
import {
  aggregateLoadoutCost,
  collectLoadoutCostItems,
  ensureCosts,
  optionsForRealm,
  rewardLines,
  type CostEntry,
  type LoadoutCostTotal,
} from '../services/loadout/itemCosts';

/** Cached vendor options for one item. Undefined until the first response lands. */
export function useItemCost(id: string | null | undefined): ItemCostRecord | undefined {
  const record = useItemCostStore((state) => (id ? state.byId[id] : undefined));
  useEffect(() => {
    if (!id) return;
    void ensureCosts([id]);
  }, [id]);
  return record;
}

export function useLoadoutCost(loadoutId: string | null | undefined): {
  total: LoadoutCostTotal;
  realm: CostRealm | null;
} {
  const loadout = useLoadoutStore((state) => (
    loadoutId ? state.loadouts.find((candidate) => candidate.id === loadoutId) ?? null : null
  ));
  const byId = useItemCostStore((state) => state.byId);
  const realm = realmForCareer(loadout?.career ?? null);
  const collected = useMemo(() => collectLoadoutCostItems(loadout), [loadout]);
  const idKey = collected.map((entry) => entry.itemId).join('|');

  useEffect(() => {
    if (!idKey) return;
    void ensureCosts(idKey.split('|'));
  }, [idKey]);

  const total = useMemo(() => {
    const entries: CostEntry[] = collected.map((entry) => {
      const record = byId[entry.itemId];
      if (!record) return { ...entry, options: null, error: false };
      if (record.status === 'error') return { ...entry, options: [], error: true };
      const sources = rewardLines(record.quests ?? [], record.chapters ?? [], realm, loadout?.career ?? null, {
        quests: record.questTotal,
        chapters: record.chapterTotal,
        questsFetched: record.questFetched,
        chaptersFetched: record.chapterFetched,
      });
      return {
        ...entry,
        options: optionsForRealm(record.options, realm),
        error: false,
        questReward: sources.some((line) => line.prefix === 'Quest reward'),
        influenceReward: sources.some((line) => line.prefix === 'Influence reward'),
      };
    });
    return aggregateLoadoutCost(entries);
  }, [collected, byId, realm, loadout?.career]);

  return { total, realm };
}
