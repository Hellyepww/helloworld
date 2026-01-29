export function SiteFooter() {
  return (
    <footer className="border-t border-zinc-200/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-10 text-sm text-zinc-600 sm:px-6 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} CryptoPulse</p>
        <p className="text-xs">
          Data provided by public sources. Not investment advice.
        </p>
      </div>
    </footer>
  );
}

