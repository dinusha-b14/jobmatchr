// app/page.tsx
const stats = [
  { label: "New Leads", value: "42", hint: "+12 this week" },
  { label: "Open Deals", value: "18", hint: "$124k pipeline" },
  { label: "Tasks Due", value: "7", hint: "3 overdue" },
  { label: "Win Rate", value: "28%", hint: "+4% vs last month" },
];

const deals = [
  { name: "Acme Inc.", stage: "Negotiation", value: "$18,500", owner: "Alex" },
  { name: "Brightline", stage: "Proposal", value: "$9,200", owner: "Mina" },
  { name: "Nova Systems", stage: "Qualified", value: "$5,750", owner: "Chris" },
  { name: "Orchid Labs", stage: "Closing", value: "$22,000", owner: "Alex" },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">
            Sales Dashboard
          </h1>
          <p className="mt-1 text-sm text-zinc-400">
            Track pipeline performance and next actions.
          </p>
        </div>

        <div className="flex gap-2">
          <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/10">
            Export
          </button>
          <button className="rounded-2xl bg-white px-4 py-2 text-sm font-medium text-zinc-950 transition hover:bg-zinc-200">
            Create Deal
          </button>
        </div>
      </div>

      {/* Stats */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div
            key={s.label}
            className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/20"
          >
            <p className="text-sm text-zinc-400">{s.label}</p>
            <p className="mt-2 text-2xl font-semibold">{s.value}</p>
            <p className="mt-1 text-xs text-zinc-500">{s.hint}</p>
          </div>
        ))}
      </section>

      {/* Deals table */}
      <section className="rounded-3xl border border-white/10 bg-white/5 shadow-xl shadow-black/20">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold">Active Deals</h2>
            <p className="text-sm text-zinc-400">
              Deals currently in your pipeline
            </p>
          </div>

          <button className="rounded-2xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-200 transition hover:bg-white/10">
            View All
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="text-xs uppercase tracking-wider text-zinc-500">
              <tr className="border-b border-white/10">
                <th className="px-6 py-3">Account</th>
                <th className="px-6 py-3">Stage</th>
                <th className="px-6 py-3">Value</th>
                <th className="px-6 py-3">Owner</th>
              </tr>
            </thead>
            <tbody>
              {deals.map((d) => (
                <tr
                  key={d.name}
                  className="border-b border-white/5 last:border-0 hover:bg-white/5"
                >
                  <td className="px-6 py-4 font-medium text-white">{d.name}</td>
                  <td className="px-6 py-4 text-zinc-300">{d.stage}</td>
                  <td className="px-6 py-4 text-zinc-300">{d.value}</td>
                  <td className="px-6 py-4 text-zinc-300">{d.owner}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
