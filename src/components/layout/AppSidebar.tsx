import {
  LayoutDashboard,
  Monitor,
  FileText,
  AlertTriangle,
  Bot,
  Shield,
  Settings,
  Activity,
  ChevronRight,
  X,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";

type AppSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

const navGroups = [
  {
    label: "Monitor",
    items: [
      { title: "Dashboard", url: "/", icon: LayoutDashboard },
      { title: "Live Monitor", url: "/monitor", icon: Monitor },
      { title: "Violations", url: "/violations", icon: AlertTriangle },
      { title: "Audit Logs", url: "/audit", icon: FileText },
    ],
  },
  {
    label: "System",
    items: [
      { title: "Agents", url: "/agents", icon: Bot },
      { title: "Policies", url: "/policies", icon: Shield },
      { title: "Settings", url: "/settings", icon: Settings },
    ],
  },
];

export function AppSidebar({ isOpen, onClose }: AppSidebarProps) {
  const location = useLocation();

  const isActiveRoute = (url: string) => {
    if (url === "/") return location.pathname === "/";
    return location.pathname.startsWith(url);
  };

  return (
    <aside
      className={`fixed inset-y-0 left-0 z-40 w-full max-w-[22rem] transform bg-sidebar border-r border-border flex flex-col overflow-y-auto shadow-xl transition-transform duration-300 ease-out md:static md:inset-auto md:w-56 md:max-w-none md:shadow-none ${
        isOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
      }`}
    >

      {/* subtle gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(59,130,246,0.08),transparent_60%)] pointer-events-none" />

      {/* HEADER */}
      <div className="p-4 border-b border-border relative z-10 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-primary/80 to-primary flex items-center justify-center shadow-lg shadow-primary/20">
            <Activity className="h-4 w-4 text-white" />
          </div>

          <div>
            <h1 className="text-sm font-semibold tracking-tight">
              VeriCluster
            </h1>
            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
              Governance Layer
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="md:hidden p-2 rounded-md text-muted-foreground hover:bg-muted/60"
          aria-label="Close menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* SYSTEM STATUS */}
      <div className="px-3 mt-3 relative z-10">
        <div className="px-3 py-2.5 rounded-lg bg-muted/40 border border-border">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-medium">System Online</span>
          </div>

          <div className="flex items-center justify-between mt-1.5">
            <span className="text-[10px] text-muted-foreground">
              Threat Level
            </span>
            <span className="text-[10px] font-semibold text-emerald-400">
              SECURE
            </span>
          </div>
        </div>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 p-3 space-y-4 relative z-10">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1 text-[10px] uppercase tracking-widest text-muted-foreground/40">
              {group.label}
            </p>

            <div className="space-y-0.5">
              {group.items.map((item) => {
                const isActive = isActiveRoute(item.url);

                return (
                  <NavLink
                    key={item.url}
                    to={item.url}
                    end={item.url === "/"}
                    className={`group flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-150 ${
                      isActive
                        ? "bg-primary/10 text-primary font-medium border-l-2 border-primary shadow-[0_0_12px_rgba(59,130,246,0.15)]"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/60 hover:text-sidebar-accent-foreground"
                    }`}
                  >
                    <item.icon className={`h-4 w-4 shrink-0 transition ${
                      isActive ? "text-primary" : "text-muted-foreground group-hover:text-foreground"
                    }`} />

                    <span className="text-[13px]">{item.title}</span>

                    {/* right indicator */}
                    {isActive && (
                      <ChevronRight className="h-3 w-3 ml-auto opacity-50" />
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* FOOTER SYSTEM BLOCK */}
      <div className="p-3 border-t border-border relative z-10 space-y-2">

        {/* detection */}
        <div className="px-3 py-3 rounded-lg bg-gradient-to-br from-primary/10 to-muted border border-border">
          <div className="flex items-center gap-2 mb-1">
            <Activity className="h-3.5 w-3.5 text-primary" />
            <span className="text-[11px] font-semibold">
              Detection Active
            </span>
          </div>

          <p className="text-[10px] text-muted-foreground leading-relaxed">
            Monitoring 4 agents · realtime validation
          </p>
        </div>

        {/* version */}
        <div className="text-[9px] text-muted-foreground/40 px-1">
          VeriCluster v1.0 · Core
        </div>
      </div>
    </aside>
  );
}
