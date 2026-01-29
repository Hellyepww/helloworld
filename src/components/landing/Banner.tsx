export function Banner() {
  return (
    <div className="bg-gradient-to-r from-indigo-600 via-fuchsia-600 to-rose-600">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2 text-sm text-white sm:px-6">
        <p className="truncate">Live market snapshot: top 50 crypto currencies (USD)</p>
        <a
          href="#top-50"
          className="shrink-0 rounded-full bg-white/15 px-3 py-1 font-medium hover:bg-white/25"
        >
          View top 50
        </a>
      </div>
    </div>
  );
}

