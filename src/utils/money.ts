import { BRASS_PER_GOLD, BRASS_PER_SILVER } from '../constants/costRules';

export interface MoneyParts {
  gold: number;
  silver: number;
  brass: number;
}

/** Split an API brass price into gold, silver, and leftover brass. */
export function splitMoney(brass: number): MoneyParts {
  const safe = Number.isFinite(brass) ? Math.max(0, Math.trunc(brass)) : 0;
  const gold = Math.floor(safe / BRASS_PER_GOLD);
  const silver = Math.floor(safe / BRASS_PER_SILVER) % 100;
  const remainder = safe % BRASS_PER_SILVER;
  return { gold, silver, brass: remainder };
}

export interface MoneyCoin {
  amount: number;
  /** Letter drawn inside the coin dot. */
  unit: 'g' | 's' | 'b';
}

/**
 * Coins to draw for a brass price. Zero units are omitted, except an all-zero
 * price, which is a single brass coin so the row is never blank.
 */
export function moneyCoins(brass: number): MoneyCoin[] {
  const parts = splitMoney(brass);
  const coins: MoneyCoin[] = [];
  if (parts.gold) coins.push({ amount: parts.gold, unit: 'g' });
  if (parts.silver) coins.push({ amount: parts.silver, unit: 's' });
  if (parts.brass || coins.length === 0) coins.push({ amount: parts.brass, unit: 'b' });
  return coins;
}

/** Compact label, e.g. 500000 -> "50g". Used by tests and accessible names. */
export function formatMoneyLabel(brass: number): string {
  return moneyCoins(brass).map((coin) => `${coin.amount.toLocaleString('en-US')}${coin.unit}`).join(' ');
}

export function formatCount(count: number): string {
  const safe = Number.isFinite(count) ? Math.trunc(count) : 0;
  return safe.toLocaleString('en-US');
}
