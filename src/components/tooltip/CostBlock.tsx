import { formatCount } from '../../utils/money';
import { useItemCost } from '../../hooks/useItemCost';
import { optionsForRealm, rewardLines, vendorLine, type CostOption, type RewardLine } from '../../services/loadout/itemCosts';
import type { CostRealm } from '../../constants/costRules';
import type { Career } from '../../types';
import CoinAmount from '../cost/CoinAmount';

interface CostBlockProps {
  itemId: string;
  /** Crafted talismans stay quiet. A talisman that is sold still shows its price. */
  isTalisman?: boolean;
  /** Loadout realm. Vendors from the other realm are hidden when a matching vendor remains. */
  realm?: CostRealm | null;
  /** Loadout career. Quest restrictions that name careers are filtered with it. */
  career?: Career | null;
}

function CostLines({ option, tagTradeIn }: { option: CostOption; tagTradeIn: boolean }) {
  const lines = [];
  if (option.money > 0) {
    lines.push(
      <div className="cost-line" key="money">
        <span className="cost-ico cost-coinico" aria-hidden="true"><i /></span>
        <CoinAmount brass={option.money} />
      </div>,
    );
  }
  option.components.forEach((component) => {
    const tradeIn = tagTradeIn && component.type !== 'CURRENCY';
    lines.push(
      <div className="cost-line" key={`${component.id}-${component.count}`}>
        {component.iconUrl ? (
          <img className="cost-ico" alt="" src={component.iconUrl} />
        ) : (
          <span className="cost-ico" aria-hidden="true" />
        )}
        <span className="amt">{formatCount(component.count)}</span>
        <span>{component.name}</span>
        {tradeIn && <span className="cost-tag">trade-in</span>}
      </div>,
    );
  });
  if (lines.length === 0) {
    lines.push(
      <div className="cost-line" key="free">
        <span className="amt">Free</span>
      </div>,
    );
  }
  return <>{lines}</>;
}

function SourceLines({ lines }: { lines: readonly RewardLine[] }) {
  if (lines.length === 0) return null;
  return (
    <>
      {lines.map((line) => (
        <div className="cost-vendor" key={line.prefix}>
          {`${line.prefix}: `}
          <b>{line.name}</b>
          {line.zone ? ` · ${line.zone}` : ''}
          {line.choice ? ' (choice)' : ''}
          {line.more > 0 && <span>{` +${line.more} more`}</span>}
        </div>
      ))}
    </>
  );
}

function VendorLine({ option }: { option: CostOption }) {
  const line = vendorLine(option);
  if (!line) return null;
  return (
    <div className="cost-vendor">
      Sold by <b>{line.name}</b>
      {line.title ? `, ${line.title}` : ''}
      {line.zone ? ` · ${line.zone}` : ''}
      {line.more > 0 && <span>{` +${line.more} more`}</span>}
    </div>
  );
}

/**
 * Last section of an item tooltip. Missing or failed prices render nothing,
 * so the rest of the tooltip is never blocked on the vendor query.
 */
export default function CostBlock({ itemId, isTalisman = false, realm = null, career = null }: CostBlockProps) {
  const record = useItemCost(itemId);
  if (!record || record.status === 'error') return null;

  const options = optionsForRealm(record.options, realm);
  const sources = rewardLines(record.quests ?? [], record.chapters ?? [], realm, career, {
    quests: record.questTotal,
    chapters: record.chapterTotal,
    questsFetched: record.questFetched,
    chaptersFetched: record.chapterFetched,
  });
  if (options.length === 0 && sources.length === 0) {
    if (isTalisman) return null;
    return (
      <div className="cost-block">
        <div className="cost-head">
          <span className="cost-title">Cost</span>
        </div>
        <div className="cost-none">
          Not sold by vendors
          <small>Quest reward, drop or crafted</small>
        </div>
      </div>
    );
  }

  if (options.length === 0) {
    return (
      <div className="cost-block">
        <div className="cost-head">
          <span className="cost-title">Cost</span>
        </div>
        <SourceLines lines={sources} />
      </div>
    );
  }

  if (options.length === 1) {
    return (
      <div className="cost-block">
        <div className="cost-head">
          <span className="cost-title">Cost</span>
          <span className="cost-sub">Vendor price</span>
        </div>
        <CostLines option={options[0]} tagTradeIn />
        <VendorLine option={options[0]} />
        <SourceLines lines={sources} />
      </div>
    );
  }

  return (
    <div className="cost-block">
      <div className="cost-head">
        <span className="cost-title">Cost</span>
        <span className="cost-sub">{`${options.length} ways to buy`}</span>
      </div>
      {options.map((option, index) => (
        <div key={`${option.money}-${index}`}>
          {index > 0 && <div className="cost-or">or</div>}
          <div className="cost-opt">
            <span className="n">{index + 1}</span>
            <div className="body">
              <CostLines option={option} tagTradeIn />
              <VendorLine option={option} />
            </div>
            {index === 0 && <span className="cost-tag counted">in total</span>}
          </div>
        </div>
      ))}
      <SourceLines lines={sources} />
    </div>
  );
}
