import { Cloud, ShieldAlert } from "lucide-react";
import { ORG_HEALTH, TEAM_CAPACITY, type TeamName } from "../data/mockMetrics";

export function SecurityCostPage({ team }: { team: TeamName }) {
  const rows = TEAM_CAPACITY.filter((t) => team === "All Teams" || t.team === team);

  return (
    <div className="space-y-6">
      <section className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <ShieldAlert className="w-4 h-4 text-amber-400 mb-2" />
          <p className="text-xs text-slate-400">Open Security Vulnerabilities</p>
          <p className="text-2xl font-bold mt-1">
            {ORG_HEALTH.securityVulnsCritical} Critical · {ORG_HEALTH.securityVulnsHigh} High
          </p>
        </div>
        <div className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5">
          <Cloud className="w-4 h-4 text-sky-400 mb-2" />
          <p className="text-xs text-slate-400">Monthly Cloud Spend</p>
          <p className="text-2xl font-bold mt-1">
            ${ORG_HEALTH.cloudCostMonthlyUsd.toLocaleString()}
          </p>
        </div>
      </section>

      <section className="rounded-2xl bg-slate-900/70 border border-slate-800/80 p-5 space-y-3">
        <h3 className="text-sm font-semibold">Cloud Cost by Team</h3>
        {rows.map((r) => (
          <div key={r.team} className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="font-medium text-slate-200">{r.team}</span>
              <span className="text-sky-300">${r.cloudUsd.toLocaleString()}/mo</span>
            </div>
            <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-500 rounded-full"
                style={{ width: `${Math.round((r.cloudUsd / ORG_HEALTH.cloudCostMonthlyUsd) * 100)}%` }}
              />
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}