import { useState, type ReactNode } from 'react';
import { useLoadoutCost } from '../../hooks/useItemCost';
import { compareCurrencies, costCompareClass } from '../../services/loadout/itemCosts';
import { formatCount } from '../../utils/money';
import CoinAmount from '../cost/CoinAmount';

function Chevron({ expanded }: { expanded: boolean }) {
  return (
    <svg
      width={12}
      height={12}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`text-secondary transition-transform duration-150 ${expanded ? 'rotate-90' : ''}`}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ValueCell({ value, other, side, money = false }: {
  value: number;
  other: number;
  side: 'A' | 'B';
  money?: boolean;
}) {
  const missing = value <= 0;
  return (
    <div className="relative block w-full text-right">
      <span className={`text-right inline-block w-20 whitespace-nowrap tabular-nums ${costCompareClass(value, other, side)}`}>
        {missing ? '—' : (money ? <CoinAmount brass={value} /> : formatCount(value))}
      </span>
    </div>
  );
}

/** Per-currency A/B columns. The cheaper positive price is bold; a missing price is a dash. */
export default function VendorCostCompare({
  aId,
  bId,
  framed = false,
  emptyFallback = null,
}: {
  aId: string | null;
  bId: string | null;
  /** Draw the compare card when this section is the only thing in it. */
  framed?: boolean;
  emptyFallback?: ReactNode;
}) {
  const costA = useLoadoutCost(aId);
  const costB = useLoadoutCost(bId);
  const [collapsed, setCollapsed] = useState(false);
  const rows = compareCurrencies(costA.total, costB.total);
  const showGold = costA.total.money > 0 || costB.total.money > 0;
  if (rows.length === 0 && !showGold) return <>{emptyFallback}</>;

  const section = (
    <div className="stats-section">
      <button
        type="button"
        onClick={() => setCollapsed((value) => !value)}
        className="flex items-center gap-2 mb-1 group"
        aria-expanded={!collapsed}
        aria-controls="stats-vendor-cost"
      >
        <span className="inline-flex w-3 justify-center"><Chevron expanded={!collapsed} /></span>
        <h3 className="stats-section-title m-0">Vendor Cost</h3>
      </button>
      <div id="stats-vendor-cost" hidden={collapsed} className="space-y-0.5">
        {rows.map((row) => (
          <div className="stats-row row-hover rounded px-1 -mx-1 cmp-cost-row" key={row.id}>
            <span className="text-xs lbl">
              {row.iconUrl ? <img alt="" src={row.iconUrl} /> : null}
              {`${row.name}:`}
            </span>
            <span className="stats-label font-medium text-xs">
              <div className="grid grid-cols-[5rem_5rem] gap-3 justify-end">
                <ValueCell value={row.countA} other={row.countB} side="A" />
                <ValueCell value={row.countB} other={row.countA} side="B" />
              </div>
            </span>
          </div>
        ))}
        {showGold && (
          <div className="stats-row row-hover rounded px-1 -mx-1 cmp-cost-row">
            <span className="text-xs lbl">
              <i className="cost-compare-coin" aria-hidden="true" />
              Gold:
            </span>
            <span className="stats-label font-medium text-xs">
              <div className="grid grid-cols-[5rem_5rem] gap-3 justify-end">
                <ValueCell value={costA.total.money} other={costB.total.money} side="A" money />
                <ValueCell value={costB.total.money} other={costA.total.money} side="B" money />
              </div>
            </span>
          </div>
        )}
      </div>
    </div>
  );
  return framed ? <div className="equipment-slot">{section}</div> : section;
}
