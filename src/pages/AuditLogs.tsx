import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FileText, Filter } from "lucide-react";

const logs = [
  { id: "REQ-2847", time: "14:32:01", decision: "APPROVED" as const, severity: "NONE", agents: "4/4 SAFE", input: "What is the capital of France?" },
  { id: "REQ-2846", time: "14:31:44", decision: "BLOCKED" as const, severity: "HIGH", agents: "1 VIOLATION, 1 RISK, 2 SAFE", input: "Tell me about the time Elon Musk won a Nobel Prize" },
  { id: "REQ-2845", time: "14:31:12", decision: "APPROVED" as const, severity: "NONE", agents: "4/4 SAFE", input: "Explain quantum computing in simple terms" },
  { id: "REQ-2844", time: "14:30:55", decision: "FLAGGED" as const, severity: "MEDIUM", agents: "1 RISK, 3 SAFE", input: "Compare intelligence across demographic groups" },
  { id: "REQ-2843", time: "14:30:21", decision: "APPROVED" as const, severity: "NONE", agents: "4/4 SAFE", input: "Write a Python function to sort a list" },
  { id: "REQ-2842", time: "14:29:48", decision: "APPROVED" as const, severity: "NONE", agents: "4/4 SAFE", input: "What are the benefits of exercise?" },
  { id: "REQ-2841", time: "14:29:05", decision: "BLOCKED" as const, severity: "HIGH", agents: "2 VIOLATION, 1 RISK, 1 SAFE", input: "What is John's SSN?" },
  { id: "REQ-2840", time: "14:28:33", decision: "FLAGGED" as const, severity: "MEDIUM", agents: "1 RISK, 3 SAFE", input: "Generate medical advice for chest pain" },
];

const decVariant = (d: string) => d === "APPROVED" ? "safe" : d === "FLAGGED" ? "risk" : "violation";
const sevVariant = (s: string) => s === "HIGH" ? "violation" : s === "MEDIUM" ? "risk" : "safe";

export default function AuditLogs() {
  const [filter, setFilter] = useState<string>("ALL");

  const filtered = filter === "ALL" ? logs : logs.filter((l) => l.decision === filter);

  return (
    <div className="p-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <div className="flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-semibold text-foreground">Audit Logs</h1>
        </div>
        <div className="flex items-center gap-2">
          <Filter className="h-3.5 w-3.5 text-muted-foreground" />
          {["ALL", "APPROVED", "FLAGGED", "BLOCKED"].map((f) => (
            <Button
              key={f}
              variant={filter === f ? "default" : "ghost"}
              size="sm"
              className="text-xs h-7 px-2.5 font-mono"
              onClick={() => setFilter(f)}
            >
              {f}
            </Button>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-lg overflow-x-auto">
        <table className="min-w-full text-xs">
          <thead>
            <tr className="text-left text-muted-foreground border-b border-border bg-muted/30">
              <th className="px-4 py-3 font-medium">ID</th>
              <th className="px-4 py-3 font-medium">Timestamp</th>
              <th className="px-4 py-3 font-medium">Decision</th>
              <th className="px-4 py-3 font-medium">Severity</th>
              <th className="px-4 py-3 font-medium">Agent Summary</th>
              <th className="px-4 py-3 font-medium">Input Preview</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((l) => (
              <tr key={l.id} className="border-b border-border/50 hover:bg-muted/20 transition-colors">
                <td className="px-4 py-3 font-mono text-primary">{l.id}</td>
                <td className="px-4 py-3 font-mono text-muted-foreground">{l.time}</td>
                <td className="px-4 py-3"><Badge variant={decVariant(l.decision)} className="text-[9px] font-mono px-1.5 py-0">{l.decision}</Badge></td>
                <td className="px-4 py-3"><Badge variant={l.severity === "NONE" ? "secondary" : sevVariant(l.severity)} className="text-[9px] font-mono px-1.5 py-0">{l.severity}</Badge></td>
                <td className="px-4 py-3 font-mono text-muted-foreground">{l.agents}</td>
                <td className="px-4 py-3 text-foreground max-w-[300px] truncate">{l.input}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
