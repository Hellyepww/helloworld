export function Faq() {
  return (
    <section id="faq" className="border-t border-zinc-200/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
          FAQ
        </h2>
        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h3 className="text-sm font-semibold text-zinc-950">
              Where does the data come from?
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              We fetch from CoinGecko’s public markets endpoint (no API key
              needed). If the request fails, we show a built-in fallback set so
              the page still looks good.
            </p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-white p-6">
            <h3 className="text-sm font-semibold text-zinc-950">
              Is this financial advice?
            </h3>
            <p className="mt-2 text-sm leading-6 text-zinc-600">
              No — this is a demo landing page. Always do your own research.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

