// components/crm/sidebar.tsx
import Link from "next/link";

const nav = [
  { label: "Dashboard", href: "/" },
  { label: "Leads", href: "/leads" },
  { label: "Accounts", href: "/accounts" },
  { label: "Contacts", href: "/contacts" },
  { label: "Deals", href: "/deals" },
  { label: "Tasks", href: "/tasks" },
  { label: "Reports", href: "/reports" },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-[280px] shrink-0 border-r border-white/10 bg-zinc-950 lg:block">
      {/* Logo */}
      <div className="flex h-16 items-center gap-3 border-b border-white/10 px-6">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-fuchsia-500 shadow-lg shadow-indigo-500/20" />
        <div className="leading-tight">
          <p className="text-sm font-semibold tracking-wide">Jobmatchr</p>
          <p className="text-xs text-zinc-400">Workspace</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="px-3 py-4">
        <p className="px-3 pb-2 text-xs font-medium uppercase tracking-wider text-zinc-500">
          Modules
        </p>

        <div className="space-y-1">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-2xl px-3 py-2 text-sm text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              <span>{item.label}</span>
              <span className="text-xs text-zinc-500">→</span>
            </Link>
          ))}
        </div>
      </nav>

      {/* Bottom user box */}
      <div className="mt-auto border-t border-white/10 p-4">
        <div className="rounded-2xl bg-white/5 p-4">
          <p className="text-sm font-medium">Alex Morgan</p>
          <p className="text-xs text-zinc-400">Sales Manager</p>

          <button className="mt-3 w-full rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-200 transition hover:bg-white/10">
            Settings
          </button>
        </div>
      </div>
    </aside>
  );
}
