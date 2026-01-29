import { getTop50Coins } from "@/lib/api/coingecko";
import { formatCompactUSD, formatPriceUSD } from "@/lib/format";

export async function Top50Section() {
  const { coins, source } = await getTop50Coins();

  return (
    <section id="top-50" className="border-t border-zinc-200/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
              Top 50 crypto currencies
            </h2>
            <p className="mt-2 text-sm text-zinc-600">
              Source: <span className="font-medium">{source}</span> • Updates
              about every minute.
            </p>
          </div>
          <a
            href="#"
            className="text-sm font-semibold text-indigo-700 hover:text-indigo-900"
          >
            Back to top
          </a>
        </div>

        <div className="mt-8 overflow-hidden rounded-2xl border border-zinc-200 bg-white">
          <div className="overflow-x-auto">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-zinc-50 text-xs uppercase tracking-wide text-zinc-500">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Coin</th>
                  <th className="px-4 py-3">Price</th>
                  <th className="px-4 py-3">24h</th>
                  <th className="px-4 py-3">Market cap</th>
                  <th className="px-4 py-3">Volume</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-200">
                {coins.map((c) => {
                  const change = c.price_change_percentage_24h;
                  const changeGood = typeof change === "number" && change >= 0;

                  return (
                    <tr key={c.id} className="hover:bg-zinc-50">
                      <td className="px-4 py-4 font-medium text-zinc-700">
                        {c.market_cap_rank}
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={c.image}
                            alt=""
                            className="h-8 w-8 rounded-full"
                            loading="lazy"
                          />
                          <div>
                            <p className="font-semibold text-zinc-950">
                              {c.name}
                            </p>
                            <p className="text-xs uppercase text-zinc-500">
                              {c.symbol}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-semibold text-zinc-950">
                        {c.current_price ? formatPriceUSD(c.current_price) : "—"}
                      </td>
                      <td className="px-4 py-4">
                        {typeof change === "number" ? (
                          <span
                            className={[
                              "inline-flex rounded-full px-2 py-1 text-xs font-semibold",
                              changeGood
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-rose-50 text-rose-700",
                            ].join(" ")}
                          >
                            {change.toFixed(2)}%
                          </span>
                        ) : (
                          <span className="text-zinc-500">—</span>
                        )}
                      </td>
                      <td className="px-4 py-4 text-zinc-700">
                        {c.market_cap ? formatCompactUSD(c.market_cap) : "—"}
                      </td>
                      <td className="px-4 py-4 text-zinc-700">
                        {c.total_volume ? formatCompactUSD(c.total_volume) : "—"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

