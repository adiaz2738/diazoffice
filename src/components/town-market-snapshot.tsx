import { marketSourceLine, type TownMarket } from "@/lib/town-market-data";

const usd = (n: number) =>
  n >= 1_000_000 ? `$${(n / 1_000_000).toFixed(2)}M` : `$${Math.round(n / 1000)}K`;

/** Stat tiles plus a median-price-by-year bar row, styled to match the ledger look of the site. */
export function TownMarketSnapshot({ name, market }: { name: string; market: TownMarket }) {
  const tiles = [
    { label: "Median sold price", value: usd(market.medianPrice) },
    { label: "Homes sold", value: market.homesSold.toLocaleString("en-US") },
    { label: "Avg. days to sell", value: String(market.avgDom) },
    ...(market.saleToList != null ? [{ label: "Sale-to-list price", value: `${market.saleToList.toFixed(1)}%` }] : []),
    ...(market.monthsInventory != null
      ? [{ label: `Months of inventory${market.monthsInventoryMonth ? `, ${market.monthsInventoryMonth}` : ""}`, value: market.monthsInventory.toFixed(1) }]
      : []),
  ];
  const years = market.medianByYear ?? [];
  const max = Math.max(...years.map((y) => y.median), 1);

  return (
    <section className="mt-14" aria-labelledby="market-heading">
      <h2 id="market-heading" className="text-2xl font-semibold tracking-tight">
        What homes sell for in {name}
      </h2>
      <p className="mt-2 text-sm text-muted">Resale homes sold {market.window}.</p>

      <dl className="mt-6 grid grid-cols-2 sm:grid-cols-4 border-t border-l border-line">
        {tiles.map((t) => (
          <div key={t.label} className="border-r border-b border-line p-4">
            <dt className="label-tag">{t.label}</dt>
            <dd className="mt-2 text-2xl font-semibold tracking-tight tabular-nums">{t.value}</dd>
          </div>
        ))}
      </dl>

      {market.smallSample && (
        <p className="mt-3 text-sm text-muted">
          Small number of sales, so one or two homes can move these figures a lot.
        </p>
      )}

      {years.length > 1 && (
        <div className="mt-8">
          <p className="label-tag mb-3">Median sold price by year</p>
          <ul className="space-y-2">
            {years.map((y) => (
              <li key={y.year} className="grid grid-cols-[6.5rem_1fr_4.5rem] items-center gap-3 text-sm">
                <span className="text-muted tabular-nums">{y.year}</span>
                <span className="h-3 bg-paper-dim">
                  <span className="block h-3 bg-ink" style={{ width: `${(y.median / max) * 100}%` }} />
                </span>
                <span className="text-right font-medium tabular-nums">{usd(y.median)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      <p className="mt-5 text-xs text-muted leading-relaxed">{marketSourceLine(market)}</p>
    </section>
  );
}
