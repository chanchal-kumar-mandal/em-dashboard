import { Sparkles, CheckCircle2, AlertTriangle } from "lucide-react";
import { DORA_METRICS, PR_HEALTH, SPRINT_TREND } from "../data/mockMetrics";

export function AiSummaryPage() {
  const current = SPRINT_TREND[SPRINT_TREND.length - 1];
  const completionPct = Math.round((current.completed / current.planned) * 100);

  return (
    <div className="space-y-5">
      <div className="rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-indigo-950/60 to-slate-900/80 p-6 space-y-4">
        <div className="flex items-center gap-2 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          Generated Weekly Executive Brief · Sprint S-46
        </div>
        <p className="text-sm text-slate-200 leading-relaxed">
          Overall delivery remained stable with {current.completed}/{current.planned} story points completed ({completionPct}%), slightly below the 6-sprint average due to a 3-day vendor webhook timeout in Payments.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl bg-slate-950/50 border border-slate-800 p-4 space-y-2">
            <p className="text-xs font-semibold text-emerald-300 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" /> What Went Well
            </p>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              <li>Lead time stayed under target at {DORA_METRICS.leadTimeHours} hours.</li>
              <li>Release frequency held strong at {DORA_METRICS.releaseFrequencyPerWeek} deploys/week.</li>
              <li>MTTR averaged {DORA_METRICS.mttrMinutes} minutes across incidents.</li>
            </ul>
          </div>

          <div className="rounded-xl bg-slate-950/50 border border-slate-800 p-4 space-y-2">
            <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" /> Action Items for Next Week
            </p>
            <ul className="text-xs text-slate-300 space-y-1.5 list-disc list-inside">
              <li>Clear {PR_HEALTH.waitingForReview} PRs waiting for first review.</li>
              <li>Unblock vendor payment webhook timeout (BLK-101).</li>
              <li>Follow up on Legal SSO sign-off for Growth (BLK-108).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}