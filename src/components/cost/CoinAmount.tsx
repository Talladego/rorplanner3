import { moneyCoins } from '../../utils/money';

/** Gold, silver, and brass as coin dots. The letter is the unit, since the dot alone is ambiguous. */
export default function CoinAmount({ brass }: { brass: number }) {
  const coins = moneyCoins(brass);
  return (
    <span className="cost-coin">
      {coins.map((coin) => (
        <span className="u" key={coin.unit}>
          <b>{coin.amount.toLocaleString('en-US')}</b>
          <i className={`dot ${coin.unit}`}>{coin.unit}</i>
        </span>
      ))}
    </span>
  );
}
