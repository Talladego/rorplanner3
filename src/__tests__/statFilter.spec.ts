import { describe, expect, it } from 'vitest';
import { withStatsFilter } from '../services/loadout/filters';
import { Stat } from '../types';

describe('withStatsFilter', () => {
  const base = {
    type: { eq: 'ENHANCEMENT' },
    levelRequirement: { lte: 40 },
    name: { contains: '' },
  };

  it('leaves the where object unchanged when no stat is selected', () => {
    expect(withStatsFilter(base, undefined)).toBe(base);
    expect(withStatsFilter(base, [])).toBe(base);
  });

  it('matches one stat with stats.some.stat.eq', () => {
    expect(withStatsFilter(base, [Stat.STRENGTH])).toEqual({
      ...base,
      stats: { some: { stat: { eq: 'STRENGTH' } } },
    });
  });

  it('ANDs several stats and keeps the other where fields', () => {
    expect(withStatsFilter(base, [Stat.STRENGTH, Stat.TOUGHNESS])).toEqual({
      ...base,
      and: [
        { stats: { some: { stat: { eq: 'STRENGTH' } } } },
        { stats: { some: { stat: { eq: 'TOUGHNESS' } } } },
      ],
    });
  });

  it('drops a stat that is not a filter option, and does not mutate the input', () => {
    const where = { slot: { eq: 'HELM' } };
    const filtered = withStatsFilter(where, ['NOT_A_STAT' as Stat, Stat.WOUNDS]);
    expect(filtered).toEqual({
      slot: { eq: 'HELM' },
      stats: { some: { stat: { eq: 'WOUNDS' } } },
    });
    expect(where).toEqual({ slot: { eq: 'HELM' } });
    expect(withStatsFilter(where, ['NOT_A_STAT' as Stat])).toBe(where);
  });
});
