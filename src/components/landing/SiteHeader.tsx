export function SiteHeader() {
  return (
    <header className="border-b border-zinc-200/70">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-xl bg-zinc-950" />
          <span className="text-sm font-semibold tracking-wide">CryptoPulse</span>
        </div>
        <nav className="hidden items-center gap-6 text-sm text-zinc-700 sm:flex">
          <a className="hover:text-zinc-950" href="#features">
            Features
          </a>
          <a className="hover:text-zinc-950" href="#top-50">
            Top 50
          </a>
          <a className="hover:text-zinc-950" href="#faq">
            FAQ
          </a>
        </nav>
      </div>
    </header>
  );
}

