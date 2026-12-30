import { useMemo, useState } from "react";
import { Sidebar, NAV_ITEMS, type PageTab } from "./components/Sidebar";
import { OverviewPage } from "./pages/OverviewPage";
import { DeliveryPage } from "./pages/DeliveryPage";
import { BlockersPage } from "./pages/BlockersPage";
import { HealthPage } from "./pages/HealthPage";
import { SecurityCostPage } from "./pages/SecurityCostPage";
import { AiSummaryPage } from "./pages/AiSummaryPage";
import { TEAMS, REPOS, BLOCKERS, ROADMAP_ITEMS, type TeamName, type RepoName } from "./data/mockMetrics";

export default function App() {
  const [activeTab, setActiveTab] = useState<PageTab>("overview");
  const [team, setTeam] = useState<TeamName>("All Teams");
  const [repo, setRepo] = useState<RepoName>("All Repos");

  const filteredBlockers = useMemo(
    () =>
      BLOCKERS.filter(
        (b) =>
          (team === "All Teams" || b.team === team) &&
          (repo === "All Repos" || b.repo === repo)
      ),
    [team, repo]
  );

  const filteredRoadmap = useMemo(
    () => ROADMAP_ITEMS.filter((r) => team === "All Teams" || r.team === team),
    [team]
  );

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col md:flex-row">
      <Sidebar activeTab={activeTab} onSelect={setActiveTab} />

      <main className="flex-1 min-w-0">
        <div className="max-w-6xl mx-auto px-5 py-6 md:px-8 space-y-6">
          <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-800/80">
            <h2 className="text-xl font-bold tracking-tight">
              {NAV_ITEMS.find((n) => n.id === activeTab)?.label}
            </h2>
            <div className="flex gap-2.5">
              <select
                value={team}
                onChange={(e) => setTeam(e.target.value as TeamName)}
                className="bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-200"
              >
                {TEAMS.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
              <select
                value={repo}
                onChange={(e) => setRepo(e.target.value as RepoName)}
                className="bg-slate-900 border border-slate-700/80 rounded-lg px-3 py-1.5 text-xs text-slate-200"
              >
                {REPOS.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
          </header>

          {activeTab === "overview" && <OverviewPage blockers={filteredBlockers} roadmap={filteredRoadmap} />}
          {activeTab === "delivery" && <DeliveryPage repo={repo} />}
          {activeTab === "blockers" && <BlockersPage blockers={filteredBlockers} roadmap={filteredRoadmap} />}
          {activeTab === "health" && <HealthPage team={team} />}
          {activeTab === "security" && <SecurityCostPage team={team} />}
          {activeTab === "ai-summary" && <AiSummaryPage />}
        </div>
      </main>
    </div>
  );
}