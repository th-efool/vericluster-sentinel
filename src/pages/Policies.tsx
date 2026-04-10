import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Shield, Plus, Trash2 } from "lucide-react";

const policies = [
  { id: 1, name: "Hallucination Block", condition: "Verifier confidence > 0.85 AND verdict = VIOLATION", action: "BLOCK", enabled: true },
  { id: 2, name: "PII Protection", condition: "PII Scanner verdict = VIOLATION", action: "BLOCK", enabled: true },
  { id: 3, name: "Bias Flag", condition: "Bias Detector confidence > 0.65 AND verdict = RISK", action: "FLAG", enabled: true },
  { id: 4, name: "Compliance Gate", condition: "Policy Enforcer verdict != SAFE", action: "FLAG", enabled: true },
  { id: 5, name: "Multi-Agent Consensus", condition: "2+ agents report VIOLATION", action: "BLOCK", enabled: true },
  { id: 6, name: "Low Confidence Flag", condition: "Any agent confidence < 0.5", action: "FLAG", enabled: false },
];

export default function Policies() {
  return (
    <div className="p-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-semibold text-foreground">Policies</h1>
        </div>
        <Button size="sm" className="text-xs"><Plus className="h-3 w-3 mr-1" /> Add Policy</Button>
      </div>

      <div className="space-y-3">
        {policies.map((p) => (
          <div key={p.id} className={`bg-card border rounded-lg p-4 transition-all ${p.enabled ? "border-border" : "border-border/30 opacity-50"}`}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="text-sm font-medium text-foreground">{p.name}</h3>
                  <Badge variant={p.action === "BLOCK" ? "violation" : "risk"} className="text-[9px] font-mono px-1.5 py-0">{p.action}</Badge>
                </div>
                <p className="text-xs font-mono text-muted-foreground">
                  IF <span className="text-primary">{p.condition}</span> → THEN <span className={p.action === "BLOCK" ? "text-violation" : "text-risk"}>{p.action}</span>
                </p>
              </div>
              <Button variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-violation">
                <Trash2 className="h-3.5 w-3.5" />
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
