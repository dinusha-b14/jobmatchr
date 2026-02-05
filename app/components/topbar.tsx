// components/crm/topbar.tsx
export default function Topbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-zinc-950/70 backdrop-blur">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left: page hint / breadcrumbs */}
        <div className="hidden md:block">
          <p className="text-sm font-medium text-white">Dashboard</p>
          <p className="text-xs text-zinc-400">Overview of your pipeline</p>
        </div>

        {/* Middle: global search */}
        <div className="flex flex-1 justify-center">
          <div className="w-full max-w-xl">
            <div className="flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-2">
              <span className="text-zinc-400">⌘</span>
              <input
                placeholder="Search leads, accounts, deals..."
                className="w-full bg-transparent text-sm text-zinc-100 placeholder:text-zinc-500 focus:outline-none"
              />
              <span className="rounded-lg bg-white/5 px-2 py-1 text-xs text-zinc-400">
                K
              </span>
            </div>
          </div>
        </div>

        {/* Right: actions */}
        <div className="flex items-center gap-2">
          <button className="hidden rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-200 transition hover:bg-white/10 sm:block">
            + New
          </button>

          <button className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-200 transition hover:bg-white/10">
            Notifications
          </button>

          <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-3 py-2">
            <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-zinc-700 to-zinc-800" />
            <div className="hidden leading-tight sm:block">
              <p className="text-sm font-medium">Alex</p>
              <p className="text-xs text-zinc-400">Sales</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
