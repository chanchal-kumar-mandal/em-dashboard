import {
  Layers,
  LayoutDashboard,
  Gauge,
  Map,
  HeartPulse,
  ShieldAlert,
  Sparkles,
} from "lucide-react";

export type PageTab =
  | "overview"
  | "delivery"
  | "blockers"
  | "health"
  | "security"
  | "ai-summary";

export const NAV_ITEMS: { id: PageTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "delivery", label: "Delivery & DORA", icon: Gauge },
  { id: "blockers", label: "Blockers & Roadmap", icon: Map },
  { id: "health", label: "Team & Health", icon: HeartPulse },
  { id: "security", label: "Security & Cost", icon: ShieldAlert },
  { id: "ai-summary", label: "AI Weekly Report", icon: Sparkles },
];

export function Sidebar({
  activeTab,
  onSelect,
}: {
  activeTab: PageTab;
  onSelect: (tab: PageTab) => void;
}) {
  return (
    <aside className="w-full md:w-60 shrink-0 border-b md:border-b-0 md:border-r border-slate-800/80 bg-[#0b101d] p-4 flex flex-col gap-6">
      <div className="flex items-center gap-3 px-2 pt-1">
        <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-indigo-500/20">
          <Layers className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="text-base font-bold tracking-tight leading-none">EM Pulse</h1>
          <p className="text-[11px] text-slate-400 mt-1">Sprint S-46</p>
        </div>
      </div>

      <nav className="flex md:flex-col gap-1 overflow-x-auto pb-1 md:pb-0">
        {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
          const active = activeTab === id;
          return (
            <button
              key={id}
              onClick={() => onSelect(id)}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition cursor-pointer ${
                active
                  ? "bg-indigo-500/15 text-indigo-300 border border-indigo-500/30"
                  : "text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}