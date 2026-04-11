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

const verdictVariant = (v: string) =>
  v === "SAFE" ? "safe" : v === "RISK" ? "risk" : "violation";

export default function Agents() {
  return (
    <div className="p-6 space-y-6">

      {/* HEADER */}
      <div className="flex items-center gap-2">
        <Bot className="h-5 w-5 text-muted-foreground" />
        <h1 className="text-xl font-semibold text-foreground">Agents</h1>

        <Badge variant="outline" className="ml-2 text-xs">
          {agents.filter(a => a.enabled).length} active
        </Badge>
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">

        {agents.map((agent) => (
          <div
            key={agent.name}
            className={`
              group relative p-4 rounded-md border bg-card transition
              ${agent.enabled ? "border-border" : "border-border/40 bg-muted/30"}
            `}
          >

            {/* HEADER */}
            <div className="flex items-center justify-between mb-3">
              <div>
                <h3 className="text-sm font-medium text-foreground">
                  {agent.name}
                </h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  {agent.role}
                </p>
              </div>

              <Button
                variant="outline"
                size="icon"
                className={`
                  h-7 w-7 transition
                  ${agent.enabled
                    ? "text-emerald-600 border-emerald-200 bg-emerald-50"
                    : "text-muted-foreground"}
                `}
              >
                <Power className="h-3.5 w-3.5" />
              </Button>
            </div>

            {/* METRICS */}
            <div className="space-y-3 text-xs">

              {/* Accuracy */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-muted-foreground">Accuracy</span>
                  <span className="font-mono text-foreground">
                    {agent.accuracy}%
                  </span>
                </div>
                <div className="h-[2px] bg-muted">
                  <div
                    className="h-full bg-emerald-500"
                    style={{ width: `${agent.accuracy}%` }}
                  />
                </div>
              </div>

              {/* Latency */}
              <div>
                <div className="flex justify-between mb-1">
                  <span className="text-muted-foreground">Latency</span>
                  <span className="font-mono text-foreground">
                    {agent.latency}ms
                  </span>
                </div>
                <div className="h-[2px] bg-muted">
                  <div
                    className="h-full bg-blue-500"
                    style={{
                      width: `${Math.min(agent.latency / 200 * 100, 100)}%`,
                    }}
                  />
                </div>
              </div>

              {/* Decision */}
              <div className="flex justify-between items-center pt-1">
                <span className="text-muted-foreground">Last Decision</span>
                <Badge
                  variant={verdictVariant(agent.lastDecision)}
                  className="text-[9px] px-1.5 py-0"
                >
                  {agent.lastDecision}
                </Badge>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}
