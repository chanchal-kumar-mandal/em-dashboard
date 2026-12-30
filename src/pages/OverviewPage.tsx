import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Activity, AlertTriangle, GitPullRequest, Sparkles, TrendingUp } from "lucide-react";
import { SPRINT_TREND, DORA_METRICS, PR_HEALTH, ORG_HEALTH, type BlockerItem, type RoadmapItem } from "../data/mockMetrics";

const ROADMAP_BAR: Record<string, string> = {
  "On Track": "bg-emerald-500",
  "At Risk": "bg-amber-500",
  Behind: "bg-rose-500",
};

export function OverviewPage({
  blockers,
  roadmap,
}: {
  blockers: BlockerItem[];
  roadmap: RoadmapItem[];
}) {
  const current = SPRINT_TREND[SPRINT_TREND.length - 1];
  const completionPct = Math.round((current.completed / current.planned) * 100);
  const criticalCount = blockers.filter((b) => b.severity === "Critical").length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-indigo-500/25 bg-gradient-to-r from-indigo-950/60 via-slate-900/80 to-slate-900/80 p-4 md:p-5 flex items-start gap-3.5">
        <div className="p-2 rounded-xl bg-indigo-500/15 border border-indigo-500/30 shrink-0">
          <Sparkles className="w-4 h-4 text-indigo-300" />
        </div>
        <p className="text-sm text-slate-200 leading-relaxed">
          Sprint completion dipped from <span className="font-semibold text-white">90% to {completionPct}%</span> due to a 3-day Payments webhook timeout. Lead time is <span className="font-semibold text-white">{DORA_METRICS.leadTimeHours}h</span>; clearing <span className="font-semibold text-amber-300">{PR_HEALTH.waitingForReview} PRs</span> waiting for review will stabilize flow.
        </p>
      </section>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Sprint Progress</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold mt-2">{completionPct}%</p>
          <p className="text-xs text-slate-400 mt-1">{current.completed}/{current.planned} pts · Spillover {current.spillover}</p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Active Blockers</span>
            <AlertTriangle className="w-4 h-4 text-rose-400" />
          </div>
          <p className="text-2xl font-bold mt-2">{blockers.length}</p>
          <p className="text-xs text-rose-300 mt-1">{criticalCount} critical · {ORG_HEALTH.externalDependencies} ext deps</p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>Production Health</span>
            <Activity className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-bold mt-2">{DORA_METRICS.changeFailureRatePct}% CFR</p>
          <p className="text-xs text-slate-400 mt-1">MTTR {DORA_METRICS.mttrMinutes}m</p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span>PRs Waiting Review</span>
            <GitPullRequest className="w-4 h-4 text-violet-400" />
          </div>
          <p className="text-2xl font-bold mt-2">{PR_HEALTH.waitingForReview}</p>
          <p className="text-xs text-slate-400 mt-1">1st review {PR_HEALTH.medianTimeToFirstReviewHrs}h</p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <h3 className="text-sm font-semibold mb-4">Planned vs Completed (6 Sprints)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={SPRINT_TREND} barGap={6}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="sprint" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "10px", fontSize: "12px" }} />
                <Bar dataKey="planned" fill="#475569" radius={[6, 6, 0, 0]} />
                <Bar dataKey="completed" fill="#10b981" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5 space-y-4">
          <h3 className="text-sm font-semibold">Roadmap Progress</h3>
          {roadmap.map((item) => (
            <div key={item.name} className="space-y-1.5">
              <div className="flex justify-between text-xs">
                <span className="font-medium text-slate-200">{item.name}</span>
                <span className="text-slate-400">{item.progress}%</span>
              </div>
              <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full rounded-full ${ROADMAP_BAR[item.status]}`} style={{ width: `${item.progress}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}