import { HeartPulse, Users, Activity } from "lucide-react";
import { ORG_HEALTH, TEAM_CAPACITY, type TeamName } from "../data/mockMetrics";

export function HealthPage({ team }: { team: TeamName }) {
  const rows = TEAM_CAPACITY.filter((t) => team === "All Teams" || t.team === team);

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <Users className="w-4 h-4 text-indigo-400 mb-2" />
          <p className="text-xs text-slate-400">Avg Capacity Utilization</p>
          <p className="text-2xl font-bold mt-1">{ORG_HEALTH.capacityUtilizationPct}%</p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <HeartPulse className="w-4 h-4 text-emerald-400 mb-2" />
          <p className="text-xs text-slate-400">Team Health Score</p>
          <p className="text-2xl font-bold mt-1">{ORG_HEALTH.teamHealthScore}/10</p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <Activity className="w-4 h-4 text-amber-400 mb-2" />
          <p className="text-xs text-slate-400">Tech Debt Ratio</p>
          <p className="text-2xl font-bold mt-1">{ORG_HEALTH.techDebtRatioPct}%</p>
        </div>
      </section>

      <section className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5 overflow-x-auto">
        <h3 className="text-sm font-semibold mb-3">Team Breakdown</h3>
        <table className="w-full text-left text-xs">
          <thead className="text-slate-400 border-b border-slate-800">
            <tr>
              <th className="pb-2 pr-4">Team</th>
              <th className="pb-2 pr-4">Engineers</th>
              <th className="pb-2 pr-4">Allocation</th>
              <th className="pb-2 pr-4">Health</th>
              <th className="pb-2">Tech Debt</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60">
            {rows.map((r) => (
              <tr key={r.team}>
                <td className="py-3 pr-4 font-semibold text-slate-100">{r.team}</td>
                <td className="py-3 pr-4 text-slate-300">{r.engineers}</td>
                <td className="py-3 pr-4 text-slate-300">{r.allocatedPct}%</td>
                <td className="py-3 pr-4 text-emerald-300">{r.health}/10</td>
                <td className="py-3 text-amber-300">{r.techDebtPct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}