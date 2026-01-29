const preview = [
  { name: "Bitcoin", symbol: "BTC", price: "$—" },
  { name: "Ethereum", symbol: "ETH", price: "$—" },
  { name: "Solana", symbol: "SOL", price: "$—" },
  { name: "XRP", symbol: "XRP", price: "$—" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100 via-white to-white" />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-20">
        <div className="flex flex-col justify-center">
          <p className="inline-flex w-fit items-center gap-2 rounded-full border border-zinc-200 bg-white/70 px-3 py-1 text-xs font-medium text-zinc-700">
            Built with Next.js + Tailwind
          </p>
          <h1 className="mt-5 text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl">
            Track the top 50 crypto currencies in one clean dashboard.
          </h1>
          <p className="mt-4 max-w-prose text-base leading-7 text-zinc-600">
            A simple landing page with a live market table. Fast, minimal, and
            easy to extend into a full product.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#top-50"
              className="inline-flex items-center justify-center rounded-xl bg-zinc-950 px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-zinc-800"
            >
              Explore top 50
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center rounded-xl border border-zinc-200 bg-white px-5 py-3 text-sm font-semibold text-zinc-950 hover:bg-zinc-50"
            >
              See features
            </a>
          </div>
          <dl className="mt-10 grid grid-cols-3 gap-4 text-sm">
            <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4">
              <dt className="text-zinc-500">Data</dt>
              <dd className="mt-1 font-semibold">Live (with fallback)</dd>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4">
              <dt className="text-zinc-500">Currency</dt>
              <dd className="mt-1 font-semibold">USD</dd>
            </div>
            <div className="rounded-2xl border border-zinc-200 bg-white/70 p-4">
              <dt className="text-zinc-500">Range</dt>
              <dd className="mt-1 font-semibold">Top 50</dd>
            </div>
          </dl>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-indigo-200 via-fuchsia-200 to-rose-200 blur-2xl opacity-70" />
          <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-zinc-950">
                Market preview
              </h2>
              <span className="rounded-full bg-zinc-100 px-2 py-1 text-xs font-medium text-zinc-700">
                Updated on load
              </span>
            </div>
            <div className="mt-4 space-y-3">
              {preview.map((row) => (
                <div
                  key={row.symbol}
                  className="flex items-center justify-between rounded-xl border border-zinc-200 px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-zinc-950">
                      {row.name}
                    </p>
                    <p className="text-xs text-zinc-500">{row.symbol}</p>
                  </div>
                  <p className="text-sm font-semibold text-zinc-950">
                    {row.price}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs leading-5 text-zinc-500">
              Prices shown above are placeholders. Scroll down to the live top
              50 table.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

