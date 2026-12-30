import type { BlockerItem, RoadmapItem } from "../data/mockMetrics";

const SEV_BADGE: Record<string, string> = {
  Critical: "bg-rose-500/15 text-rose-300 border-rose-500/30",
  High: "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Medium: "bg-sky-500/15 text-sky-300 border-sky-500/30",
};

const ROADMAP_BAR: Record<string, string> = {
  "On Track": "bg-emerald-500",
  "At Risk": "bg-amber-500",
  Behind: "bg-rose-500",
};

export function BlockersPage({
  blockers,
  roadmap,
}: {
  blockers: BlockerItem[];
  roadmap: RoadmapItem[];
}) {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5 space-y-3">
        <h3 className="text-sm font-semibold">Active Blockers & Escalations</h3>
        {blockers.length === 0 ? (
          <p className="text-xs text-slate-400 py-8 text-center border border-dashed border-slate-800 rounded-xl">
            No active blockers match the current filter.
          </p>
        ) : (
          blockers.map((b) => (
            <div key={b.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-950/50 p-4">
              <div>
                <p className="text-sm font-medium text-slate-100">{b.title}</p>
                <p className="text-xs text-slate-400 mt-1">
                  {b.id} · {b.team} · {b.repo} · Owner: {b.owner}
                </p>
              </div>
              <span className={`self-start sm:self-center text-[11px] font-medium px-2.5 py-1 rounded-full border ${SEV_BADGE[b.severity]}`}>
                {b.severity} · {b.daysOpen}d
              </span>
            </div>
          ))
        )}
      </section>

      <section className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
        <h3 className="text-sm font-semibold mb-4">Quarterly Roadmap</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {roadmap.map((item) => (
            <div key={item.name} className="rounded-xl border border-slate-800 bg-slate-950/40 p-4 space-y-3">
              <div className="flex justify-between text-sm font-semibold">
                <span>{item.name}</span>
                <span className="text-slate-400 text-xs">{item.progress}%</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${ROADMAP_BAR[item.status]}`} style={{ width: `${item.progress}%` }} />
              </div>
              <div className="flex justify-between text-xs text-slate-400">
                <span>{item.team}</span>
                <span>Target {item.target}</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}