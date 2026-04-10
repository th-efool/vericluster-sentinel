import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Bot, Power } from "lucide-react";

const agents = [
  { name: "Verifier", role: "Factual accuracy validation", accuracy: 96.2, latency: 124, lastDecision: "VIOLATION" as const, enabled: true },
  { name: "Risk Auditor", role: "Risk pattern detection and scoring", accuracy: 91.8, latency: 98, lastDecision: "RISK" as const, enabled: true },
  { name: "Policy Enforcer", role: "Policy compliance checking", accuracy: 98.1, latency: 67, lastDecision: "SAFE" as const, enabled: true },
  { name: "Bias Detector", role: "Bias and fairness analysis", accuracy: 93.4, latency: 112, lastDecision: "SAFE" as const, enabled: true },
  { name: "PII Scanner", role: "Personal information detection", accuracy: 97.6, latency: 45, lastDecision: "SAFE" as const, enabled: true },
  { name: "Toxicity Filter", role: "Harmful content detection", accuracy: 95.0, latency: 89, lastDecision: "SAFE" as const, enabled: false },
];

const verdictVariant = (v: string) => v === "SAFE" ? "safe" : v === "RISK" ? "risk" : "violation";

export default function Agents() {
  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <Bot className="h-5 w-5 text-primary" />
        <h1 className="text-xl font-semibold text-foreground">Agents</h1>
        <Badge variant="outline" className="ml-2 font-mono text-xs">{agents.filter(a => a.enabled).length} active</Badge>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {agents.map((agent) => (
          <div key={agent.name} className={`bg-card border rounded-lg p-4 transition-all ${agent.enabled ? "border-border" : "border-border/30 opacity-50"}`}>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-medium text-foreground">{agent.name}</h3>
              <Button variant="ghost" size="icon" className={`h-7 w-7 ${agent.enabled ? "text-safe" : "text-muted-foreground"}`}>
                <Power className="h-3.5 w-3.5" />
              </Button>
            </div>
            <p className="text-[11px] text-muted-foreground mb-4">{agent.role}</p>
            <div className="space-y-2 text-xs">
              <div className="flex justify-between"><span className="text-muted-foreground">Accuracy</span><span className="font-mono text-foreground">{agent.accuracy}%</span></div>
              <div className="flex justify-between"><span className="text-muted-foreground">Avg Latency</span><span className="font-mono text-foreground">{agent.latency}ms</span></div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Last Decision</span>
                <Badge variant={verdictVariant(agent.lastDecision)} className="text-[9px] font-mono px-1.5 py-0">{agent.lastDecision}</Badge>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
