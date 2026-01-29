const features = [
  {
    title: "Top 50 table",
    desc: "Ranked by market cap with key metrics.",
  },
  {
    title: "Fast UI",
    desc: "Server-side render for quick first paint.",
  },
  {
    title: "Graceful fallback",
    desc: "If the API is down, the page still renders.",
  },
];

export function Features() {
  return (
    <section id="features" className="border-t border-zinc-200/70">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight text-zinc-950">
          Simple, but useful
        </h2>
        <p className="mt-2 max-w-2xl text-zinc-600">
          Everything you need for a clean landing page: a hero, a banner, and a
          market section that pulls live data.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-zinc-200 bg-white p-6"
            >
              <h3 className="text-sm font-semibold text-zinc-950">{f.title}</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

