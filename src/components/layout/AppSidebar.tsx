import {
  LayoutDashboard,
  Monitor,
  FileText,
  AlertTriangle,
  Bot,
  Shield,
  Settings,
  Activity,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";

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

export function AppSidebar() {
  const location = useLocation();

  const isActiveRoute = (url: string) => {
    if (url === "/") return location.pathname === "/";
    return location.pathname.startsWith(url);
  };

  return (
    <aside className="w-56 shrink-0 border-r border-border bg-sidebar flex flex-col h-screen sticky top-0">
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
            <Activity className="h-4 w-4 text-primary" />
          </div>
          <div>
            <h1 className="text-sm font-semibold text-foreground tracking-tight">
              VeriCluster
            </h1>
            <p className="text-[10px] text-muted-foreground font-mono uppercase tracking-widest">
              Governance
            </p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-3 space-y-4">
        {navGroups.map((group) => (
          <div key={group.label}>
            <p className="px-3 mb-1 text-[10px] uppercase tracking-widest text-muted-foreground/50">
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
                    className={`flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-all duration-150 ${
                      isActive
                        ? "bg-primary/10 text-primary font-medium border-l-2 border-primary"
                        : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    }`}
                    activeClassName=""
                  >
                    <item.icon className="h-4 w-4 shrink-0" />
                    <span>{item.title}</span>

                    {isActive && (
                      <span className="ml-auto text-xs opacity-40">›</span>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* Footer Status */}
      <div className="p-3 border-t border-border">
        <div className="px-3 py-2 rounded-md bg-safe-muted/50 border border-safe/10">
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-safe animate-pulse-glow" />
            <span className="text-[11px] font-mono text-safe">
              SYSTEM SECURE
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
}
