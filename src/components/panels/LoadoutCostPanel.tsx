import { useState } from 'react';
import { useLoadoutCost } from '../../hooks/useItemCost';
import { formatCount } from '../../utils/money';
import type { CostOption } from '../../services/loadout/itemCosts';
import CoinAmount from '../cost/CoinAmount';

function OptionChips({ option }: { option: CostOption }) {
  return (
    <>
      {option.money > 0 && (
        <span className="chip">
          <CoinAmount brass={option.money} />
        </span>
      )}
      {option.components.map((component) => (
        <span className="chip" key={`${component.id}-${component.count}`} title={component.name}>
          <b>{formatCount(component.count)}</b>
          {component.iconUrl ? (
            <img alt={component.name} src={component.iconUrl} />
          ) : (
            <span>{component.name}</span>
          )}
        </span>
      ))}
      {option.money <= 0 && option.components.length === 0 && <span className="chip">Free</span>}
    </>
  );
}

/** Vendor cost card at the bottom of one loadout panel. */
export default function LoadoutCostPanel({ loadoutId }: { loadoutId: string | null }) {
  const { total } = useLoadoutCost(loadoutId);
  const [open, setOpen] = useState(false);
  if (total.totalCount === 0) return null;

  const settled = total.pendingCount === 0;
  const meta = settled
    ? `${total.pricedCount} of ${total.totalCount} items priced`
    : 'Pricing items…';

  return (
    <div className="cost-panel">
      <div className="cost-panel-head">
        <span className="cost-panel-title">Vendor cost</span>
        <span className="cost-panel-meta">{meta}</span>
      </div>
      <div className="cost-rows">
        {total.currencies.map((stack) => (
          <div className="cost-row" key={stack.id}>
            {stack.iconUrl ? <img className="ico" alt="" src={stack.iconUrl} /> : <span className="ico" aria-hidden="true" />}
            <span className="name">{stack.name}</span>
            <span className="val">{formatCount(stack.count)}</span>
          </div>
        ))}
        {total.money > 0 && (
          <div className="cost-row">
            <span className="ico coin" aria-hidden="true"><i /></span>
            <span className="name">Gold</span>
            <span className="val"><CoinAmount brass={total.money} /></span>
          </div>
        )}
        {total.materials.length > 0 && (
          <>
            <div className="cost-group">Trade-in items &amp; materials</div>
            {total.materials.map((stack) => (
              <div className="cost-row" key={stack.id}>
                {stack.iconUrl ? <img className="ico" alt="" src={stack.iconUrl} /> : <span className="ico" aria-hidden="true" />}
                <span className="name">{stack.name}</span>
                <span className="val">{formatCount(stack.count)}</span>
              </div>
            ))}
          </>
        )}
      </div>
      {settled && (total.unpriced.length > 0 || total.alternatives.length > 0 || total.unavailable.length > 0) && (
        <div className="cost-notes">
          {total.unpriced.length > 0 && (
            <div className="cost-note">
              <span className="pill">{total.unpriced.length}</span>
              <span>
                <b>No vendor price:</b>
                {` ${total.unpriced.map((entry) => {
                  const note = entry.questReward ? ' (quest reward)' : entry.influenceReward ? ' (influence reward)' : '';
                  return `${entry.itemName}${note}`;
                }).join(', ')}`}
              </span>
            </div>
          )}
          {total.alternatives.length > 0 && (
            <div className="cost-note">
              <span className="pill">{total.alternatives.length}</span>
              <span>
                <b>Has another way to buy:</b>
                {` ${total.alternatives.join(', ')} (cheapest-in-currency option counted)`}
              </span>
            </div>
          )}
          {total.unavailable.length > 0 && (
            <div className="cost-note">
              <span className="pill">{total.unavailable.length}</span>
              <span>
                <b>Price unavailable:</b>
                {` ${total.unavailable.map((entry) => entry.itemName).join(', ')}`}
              </span>
            </div>
          )}
        </div>
      )}
      <button
        type="button"
        className="cost-more"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? '▾' : '▸'} By slot
      </button>
      {open && (
        <table className="cost-slot-table">
          <tbody>
            {total.rows.map((row) => (
              <tr
                key={`${row.slotLabel}-${row.itemName}`}
                className={row.option ? undefined : 'none'}
              >
                <td className="slot">{row.slotLabel}</td>
                <td>
                  {row.itemName}
                  {row.alternativeCount > 1 && <span className="cost-alt">alt</span>}
                </td>
                <td className="cost">
                  {row.pending && '…'}
                  {row.error && 'price unavailable'}
                  {!row.pending && !row.error && !row.option && 'no vendor price'}
                  {row.option && <OptionChips option={row.option} />}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
