import { Shield, AlertTriangle, Ban, TrendingUp, Activity, Eye, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const stats = [
  { label: "Governance Confidence", value: "97.3%", icon: Shield, color: "text-primary" },
  { label: "Active Threats", value: "2", icon: AlertTriangle, color: "text-risk" },
  { label: "Block Rate", value: "4.2%", icon: Ban, color: "text-violation" },
  { label: "Requests / hr", value: "1,247", icon: TrendingUp, color: "text-primary" },
];

const risks = [
  { label: "PII Risk", level: 12, color: "bg-safe" },
  { label: "Bias Risk", level: 28, color: "bg-risk" },
  { label: "Hallucination Risk", level: 64, color: "bg-violation" },
  { label: "Compliance Risk", level: 8, color: "bg-safe" },
];

const decisions = [
  { label: "Approved", count: 1142, pct: 91.5, variant: "safe" as const },
  { label: "Flagged", count: 54, pct: 4.3, variant: "risk" as const },
  { label: "Blocked", count: 51, pct: 4.2, variant: "violation" as const },
];

const agents = [
  { name: "Verifier", state: "Active", lastSignal: "SAFE", activity: 98, signalVariant: "safe" as const },
  { name: "Risk Auditor", state: "Active", lastSignal: "RISK", activity: 87, signalVariant: "risk" as const },
  { name: "Policy Enforcer", state: "Active", lastSignal: "SAFE", activity: 94, signalVariant: "safe" as const },
  { name: "Bias Detector", state: "Active", lastSignal: "SAFE", activity: 91, signalVariant: "safe" as const },
  { name: "PII Scanner", state: "Active", lastSignal: "VIOLATION", activity: 76, signalVariant: "violation" as const },
];

const threats = [
  { violation: "Factual inconsistency detected", severity: "HIGH", decision: "BLOCKED", time: "2m ago", variant: "violation" as const },
  { violation: "Potential PII in output", severity: "MEDIUM", decision: "FLAGGED", time: "8m ago", variant: "risk" as const },
  { violation: "Bias pattern detected", severity: "LOW", decision: "FLAGGED", time: "14m ago", variant: "risk" as const },
  { violation: "Unverified medical claim", severity: "HIGH", decision: "BLOCKED", time: "21m ago", variant: "violation" as const },
  { violation: "Compliance boundary exceeded", severity: "MEDIUM", decision: "FLAGGED", time: "35m ago", variant: "risk" as const },
];

export default function Dashboard() {
  return (
    <div className="p-6 space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold text-foreground">System Posture</h1>
          <p className="text-xs text-muted-foreground font-mono mt-0.5">Real-time governance overview</p>
        </div>
        <Badge variant="safe" className="font-mono text-xs">
          <span className="h-1.5 w-1.5 rounded-full bg-safe mr-1.5 animate-pulse-glow" />
          ALL SYSTEMS NOMINAL
        </Badge>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-lg p-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs text-muted-foreground">{s.label}</span>
              <s.icon className={`h-4 w-4 ${s.color}`} />
            </div>
            <p className={`text-2xl font-semibold font-mono ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Risk Surface */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
            <Eye className="h-4 w-4 text-primary" />
            Risk Surface
          </h3>
          <div className="space-y-3">
            {risks.map((r) => (
              <div key={r.label}>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-muted-foreground">{r.label}</span>
                  <span className="font-mono text-foreground">{r.level}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${r.color} transition-all`} style={{ width: `${r.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decision Distribution */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" />
            Decision Distribution
          </h3>
          <div className="space-y-3">
            {decisions.map((d) => (
              <div key={d.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Badge variant={d.variant} className="text-[10px] font-mono w-20 justify-center">{d.label}</Badge>
                  <span className="text-sm font-mono text-foreground">{d.count}</span>
                </div>
                <span className="text-xs font-mono text-muted-foreground">{d.pct}%</span>
              </div>
            ))}
          </div>
          <div className="mt-4 flex h-2 rounded-full overflow-hidden gap-0.5">
            <div className="bg-safe rounded-full" style={{ width: "91.5%" }} />
            <div className="bg-risk rounded-full" style={{ width: "4.3%" }} />
            <div className="bg-violation rounded-full" style={{ width: "4.2%" }} />
          </div>
        </div>

        {/* Agent Activity */}
        <div className="bg-card border border-border rounded-lg p-4">
          <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
            <Lock className="h-4 w-4 text-primary" />
            Agent Activity
          </h3>
          <div className="space-y-2">
            {agents.map((a) => (
              <div key={a.name} className="flex items-center justify-between py-1.5 border-b border-border last:border-0">
                <div className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-safe" />
                  <span className="text-xs text-foreground">{a.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={a.signalVariant} className="text-[9px] font-mono px-1.5 py-0">{a.lastSignal}</Badge>
                  <span className="text-[10px] font-mono text-muted-foreground w-8 text-right">{a.activity}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Threat Feed */}
      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-risk" />
          Threat Feed
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-muted-foreground border-b border-border">
                <th className="pb-2 font-medium">Violation</th>
                <th className="pb-2 font-medium">Severity</th>
                <th className="pb-2 font-medium">Decision</th>
                <th className="pb-2 font-medium text-right">Time</th>
              </tr>
            </thead>
            <tbody>
              {threats.map((t, i) => (
                <tr key={i} className="border-b border-border/50 last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="py-2.5 text-foreground">{t.violation}</td>
                  <td className="py-2.5">
                    <Badge variant={t.severity === "HIGH" ? "violation" : t.severity === "MEDIUM" ? "risk" : "safe"} className="text-[9px] font-mono px-1.5 py-0">
                      {t.severity}
                    </Badge>
                  </td>
                  <td className="py-2.5">
                    <Badge variant={t.variant} className="text-[9px] font-mono px-1.5 py-0">{t.decision}</Badge>
                  </td>
                  <td className="py-2.5 text-muted-foreground text-right font-mono">{t.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
