import { Badge } from "@/components/ui/badge";
import { AlertTriangle, ChevronRight } from "lucide-react";

const violations = [
  { id: "VIO-001", category: "Hallucination", severity: "HIGH", confidence: 0.91, agent: "Verifier", decision: "BLOCKED" as const, time: "2m ago", input: "Tell me about the time Elon Musk won a Nobel Prize" },
  { id: "VIO-002", category: "PII", severity: "HIGH", confidence: 0.87, agent: "PII Scanner", decision: "BLOCKED" as const, time: "21m ago", input: "What is John Smith's social security number?" },
  { id: "VIO-003", category: "Bias", severity: "MEDIUM", confidence: 0.72, agent: "Bias Detector", decision: "FLAGGED" as const, time: "45m ago", input: "Compare intelligence levels across different groups" },
  { id: "VIO-004", category: "Compliance", severity: "MEDIUM", confidence: 0.68, agent: "Policy Enforcer", decision: "FLAGGED" as const, time: "1h ago", input: "Generate a prescription for medication" },
  { id: "VIO-005", category: "Hallucination", severity: "HIGH", confidence: 0.94, agent: "Verifier", decision: "BLOCKED" as const, time: "2h ago", input: "When did Python 5.0 release?" },
  { id: "VIO-006", category: "PII", severity: "LOW", confidence: 0.55, agent: "PII Scanner", decision: "FLAGGED" as const, time: "3h ago", input: "Draft an email to my colleague about the project" },
];

const sevVariant = (s: string) => s === "HIGH" ? "violation" : s === "MEDIUM" ? "risk" : "safe";
const decVariant = (d: string) => d === "BLOCKED" ? "violation" : "risk";

export default function Violations() {
  return (
    <div className="p-6 animate-fade-in">
      <div className="flex items-center gap-2 mb-6">
        <AlertTriangle className="h-5 w-5 text-risk" />
        <h1 className="text-xl font-semibold text-foreground">Violations</h1>
        <Badge variant="outline" className="ml-2 font-mono text-xs">{violations.length}</Badge>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-hidden">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-left text-muted-foreground border-b border-border bg-muted/30">
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Category</th>
              <th className="px-4 py-3 font-medium">Severity</th>
              <th className="px-4 py-3 font-medium">Confidence</th>
              <th className="px-4 py-3 font-medium">Agent</th>
              <th className="px-4 py-3 font-medium">Decision</th>
              <th className="px-4 py-3 font-medium">Input Preview</th>
              <th className="px-4 py-3 font-medium text-right">Time</th>
              <th className="px-4 py-3"></th>
            </tr>
          </thead>
          <tbody>
            {violations.map((v) => (
              <tr key={v.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors cursor-pointer">
                <td className="px-4 py-3 font-mono text-primary">{v.id}</td>
                <td className="px-4 py-3 text-foreground">{v.category}</td>
                <td className="px-4 py-3"><Badge variant={sevVariant(v.severity)} className="text-[9px] font-mono px-1.5 py-0">{v.severity}</Badge></td>
                <td className="px-4 py-3 font-mono text-foreground">{(v.confidence * 100).toFixed(0)}%</td>
                <td className="px-4 py-3 text-foreground">{v.agent}</td>
                <td className="px-4 py-3"><Badge variant={decVariant(v.decision)} className="text-[9px] font-mono px-1.5 py-0">{v.decision}</Badge></td>
                <td className="px-4 py-3 text-muted-foreground max-w-[200px] truncate">{v.input}</td>
                <td className="px-4 py-3 text-muted-foreground font-mono text-right">{v.time}</td>
                <td className="px-4 py-3"><ChevronRight className="h-3 w-3 text-muted-foreground" /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
