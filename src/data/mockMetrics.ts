export type TeamName = "All Teams" | "Platform" | "Payments" | "Growth";
export type RepoName = "All Repos" | "web-app" | "api-core" | "checkout-svc";

export interface SprintMetric {
  sprint: string;
  planned: number;
  completed: number;
  spillover: number;
}

export interface BlockerItem {
  id: string;
  title: string;
  team: Exclude<TeamName, "All Teams">;
  repo: Exclude<RepoName, "All Repos">;
  severity: "Critical" | "High" | "Medium";
  owner: string;
  daysOpen: number;
}

export interface RoadmapItem {
  name: string;
  team: Exclude<TeamName, "All Teams">;
  progress: number;
  status: "On Track" | "At Risk" | "Behind";
  target: string;
}

export const TEAMS: TeamName[] = ["All Teams", "Platform", "Payments", "Growth"];
export const REPOS: RepoName[] = ["All Repos", "web-app", "api-core", "checkout-svc"];

export const SPRINT_TREND: SprintMetric[] = [
  { sprint: "S-41", planned: 42, completed: 36, spillover: 6 },
  { sprint: "S-42", planned: 45, completed: 41, spillover: 4 },
  { sprint: "S-43", planned: 48, completed: 40, spillover: 8 },
  { sprint: "S-44", planned: 44, completed: 42, spillover: 2 },
  { sprint: "S-45", planned: 50, completed: 45, spillover: 5 },
  { sprint: "S-46", planned: 48, completed: 39, spillover: 9 },
];

export const BLOCKERS: BlockerItem[] = [
  {
    id: "BLK-101",
    title: "Vendor payment webhook timeout on peak traffic",
    team: "Payments",
    repo: "checkout-svc",
    severity: "Critical",
    owner: "A. Sen",
    daysOpen: 3,
  },
  {
    id: "BLK-104",
    title: "Staging DB migration lock blocking QA regression",
    team: "Platform",
    repo: "api-core",
    severity: "High",
    owner: "R. Das",
    daysOpen: 2,
  },
  {
    id: "BLK-108",
    title: "Pending Legal sign-off for enterprise SSO flow",
    team: "Growth",
    repo: "web-app",
    severity: "Medium",
    owner: "M. Roy",
    daysOpen: 5,
  },
];

export const ROADMAP_ITEMS: RoadmapItem[] = [
  { name: "Q4 Checkout Redesign", team: "Payments", progress: 78, status: "On Track", target: "Jan 18" },
  { name: "SOC2 Audit Readiness", team: "Platform", progress: 54, status: "At Risk", target: "Feb 02" },
  { name: "Self-Serve SSO Onboarding", team: "Growth", progress: 35, status: "Behind", target: "Feb 15" },
];

export const DORA_METRICS = {
  leadTimeHours: 18.4,
  releaseFrequencyPerWeek: 6.2,
  changeFailureRatePct: 4.1,
  mttrMinutes: 34,
  openBugs: 14,
  failedDeploys: 2,
};

export const PR_HEALTH = {
  waitingForReview: 9,
  medianTimeToFirstReviewHrs: 3.8,
  medianTimeToMergeHrs: 14.2,
  openCount: 19,
  mergedLast7d: 31,
};

export const ORG_HEALTH = {
  capacityUtilizationPct: 86,
  securityVulnsCritical: 1,
  securityVulnsHigh: 4,
  externalDependencies: 3,
  techDebtRatioPct: 14,
  teamHealthScore: 8.1,
  cloudCostMonthlyUsd: 12480,
};

export const DORA_HISTORY = [
  { week: "W41", leadTime: 22.1, cfr: 5.2, releases: 4, mttr: 45 },
  { week: "W42", leadTime: 20.5, cfr: 4.8, releases: 5, mttr: 40 },
  { week: "W43", leadTime: 19.8, cfr: 4.5, releases: 5, mttr: 38 },
  { week: "W44", leadTime: 17.2, cfr: 3.9, releases: 7, mttr: 31 },
  { week: "W45", leadTime: 18.0, cfr: 4.2, releases: 6, mttr: 36 },
  { week: "W46", leadTime: 18.4, cfr: 4.1, releases: 6.2, mttr: 34 },
];

export const PR_QUEUE = [
  { id: "PR-412", title: "feat(checkout): idempotency key for retry", repo: "checkout-svc", author: "A. Sen", ageHrs: 18, status: "Needs Review" },
  { id: "PR-415", title: "fix(api): handle null tenant header in middleware", repo: "api-core", author: "R. Das", ageHrs: 11, status: "Changes Requested" },
  { id: "PR-418", title: "chore(web): upgrade recharts & tighten CSP", repo: "web-app", author: "M. Roy", ageHrs: 5, status: "Needs Review" },
  { id: "PR-420", title: "perf(db): add composite index on sprint_events", repo: "api-core", author: "S. Pal", ageHrs: 2, status: "Approved" },
];

export const TEAM_CAPACITY = [
  { team: "Platform", engineers: 7, allocatedPct: 92, health: 8.0, techDebtPct: 16, cloudUsd: 5400 },
  { team: "Payments", engineers: 6, allocatedPct: 88, health: 7.9, techDebtPct: 15, cloudUsd: 4680 },
  { team: "Growth", engineers: 5, allocatedPct: 76, health: 8.5, techDebtPct: 10, cloudUsd: 2400 },
];