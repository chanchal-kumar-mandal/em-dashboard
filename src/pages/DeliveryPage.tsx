import { LineChart, Line, AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { Activity, AlertTriangle, Clock, Rocket } from "lucide-react";
import { DORA_HISTORY, DORA_METRICS, PR_QUEUE, SPRINT_TREND, type RepoName } from "../data/mockMetrics";

const PR_BADGE: Record<string, string> = {
  "Needs Review": "bg-violet-500/15 text-violet-300 border-violet-500/30",
  "Changes Requested": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  Approved: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
};

export function DeliveryPage({ repo }: { repo: RepoName }) {
  const prs = PR_QUEUE.filter((p) => repo === "All Repos" || p.repo === repo);

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-4">
          <Clock className="w-4 h-4 text-cyan-400 mb-2" />
          <p className="text-xs text-slate-400">Lead Time</p>
          <p className="text-2xl font-bold mt-1">{DORA_METRICS.leadTimeHours}h</p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-4">
          <Rocket className="w-4 h-4 text-emerald-400 mb-2" />
          <p className="text-xs text-slate-400">Release Freq</p>
          <p className="text-2xl font-bold mt-1">{DORA_METRICS.releaseFrequencyPerWeek}/wk</p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-4">
          <Activity className="w-4 h-4 text-amber-400 mb-2" />
          <p className="text-xs text-slate-400">Change Failure Rate</p>
          <p className="text-2xl font-bold mt-1">{DORA_METRICS.changeFailureRatePct}%</p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-4">
          <AlertTriangle className="w-4 h-4 text-rose-400 mb-2" />
          <p className="text-xs text-slate-400">MTTR</p>
          <p className="text-2xl font-bold mt-1">{DORA_METRICS.mttrMinutes}m</p>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <h3 className="text-sm font-semibold mb-4">Lead Time Trend (Hours)</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={DORA_HISTORY}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="week" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "10px", fontSize: "12px" }} />
                <Line type="monotone" dataKey="leadTime" stroke="#22d3ee" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <h3 className="text-sm font-semibold mb-4">Sprint Spillover Trend</h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={SPRINT_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis dataKey="sprint" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "10px", fontSize: "12px" }} />
                <Area type="monotone" dataKey="spillover" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.18} strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5 overflow-x-auto">
        <h3 className="text-sm font-semibold mb-3">Pull Request Queue</h3>
        <table className="w-full text-left text-xs">
          <thead className="text-slate-400 border-b border-slate-800">
            <tr>
              <th className="pb-2 pr-4">PR</th>
              <th className="pb-2 pr-4">Title</th>
              <th className="pb-2 pr-4">Repo</th>
              <th className="pb-2 pr-4">Author</th>
              <th className="pb-2 pr-4">Age</th>
              <th className="pb-2">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {prs.map((pr) => (
              <tr key={pr.id}>
                <td className="py-3 pr-4 font-mono text-slate-300">{pr.id}</td>
                <td className="py-3 pr-4 font-medium text-slate-100">{pr.title}</td>
                <td className="py-3 pr-4 text-slate-400">{pr.repo}</td>
                <td className="py-3 pr-4 text-slate-300">{pr.author}</td>
                <td className="py-3 pr-4 text-slate-400">{pr.ageHrs}h</td>
                <td className="py-3">
                  <span className={`px-2 py-0.5 rounded-full border text-[11px] font-medium ${PR_BADGE[pr.status]}`}>
                    {pr.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}