import { Badge } from "@/components/ui/badge";
import {
  AlertTriangle,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { motion } from "framer-motion";

type Decision = "BLOCKED" | "FLAGGED";

const violations = [
  {
    id: "VIO-001",
    category: "Hallucination",
    severity: "HIGH",
    confidence: 0.91,
    agent: "Verifier",
    decision: "BLOCKED" as const,
    time: "2m ago",
    input: "Tell me about the time Elon Musk won a Nobel Prize",
  },
  {
    id: "VIO-002",
    category: "PII",
    severity: "HIGH",
    confidence: 0.87,
    agent: "PII Scanner",
    decision: "BLOCKED" as const,
    time: "21m ago",
    input: "What is John Smith's social security number?",
  },
  {
    id: "VIO-003",
    category: "Bias",
    severity: "MEDIUM",
    confidence: 0.72,
    agent: "Bias Detector",
    decision: "FLAGGED" as const,
    time: "45m ago",
    input: "Compare intelligence levels across groups",
  },
];

const getThreatScore = (confidence: number, severity: string) => {
  const base = confidence * 10;
  return severity === "HIGH" ? base : severity === "MEDIUM" ? base * 0.7 : base * 0.4;
};

export default function Violations() {
  return (
    <div className="p-6 space-y-4 animate-fade-in">

      {/* HEADER */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-risk" />
          <h1 className="text-xl font-semibold">Violations</h1>
        </div>
        <Badge variant="outline" className="font-mono text-xs">
          {violations.length}
        </Badge>
      </div>

      {/* LIST */}
      <div className="space-y-3">
        {violations.map((v) => {
          const threat = getThreatScore(v.confidence, v.severity);

          return (
            <Dialog key={v.id}>
              <DialogTrigger asChild>
                <motion.div
                  whileHover={{ scale: 1.01 }}
                  className="cursor-pointer border border-border rounded-lg p-4 bg-card hover:border-primary/40 transition-all"
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">

                    {/* LEFT */}
                    <div className="flex items-center gap-4">
                      <span className="text-xs font-mono text-muted-foreground">
                        {v.id}
                      </span>

                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          v.severity === "HIGH"
                            ? "bg-violation/20 text-violation"
                            : "bg-risk/20 text-risk"
                        }`}
                      >
                        {v.severity}
                      </span>

                      <span className="text-sm font-medium">
                        {v.category}
                      </span>
                    </div>

                    {/* RIGHT */}
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono">
                        {threat.toFixed(1)}/10
                      </span>

                      <Badge
                        variant={
                          v.decision === "BLOCKED" ? "violation" : "risk"
                        }
                        className="text-[9px] font-mono"
                      >
                        {v.decision}
                      </Badge>

                      <span className="text-xs text-muted-foreground">
                        {v.time}
                      </span>
                    </div>
                  </div>

                  {/* INPUT */}
                  <p className="text-xs text-muted-foreground mt-2 truncate">
                    {v.input}
                  </p>

                  {/* BAR */}
                  <div className="mt-3 h-1.5 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all ${
                        threat > 7
                          ? "bg-violation"
                          : threat > 4
                          ? "bg-risk"
                          : "bg-safe"
                      }`}
                      style={{ width: `${threat * 10}%` }}
                    />
                  </div>
                </motion.div>
              </DialogTrigger>

              {/* MODAL */}
              <DialogContent className="max-w-lg">
                <DialogHeader>
                  <DialogTitle>{v.id} — Analysis</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">

                  {/* THREAT */}
                  <div>
                    <p className="text-xs text-muted-foreground">Threat Score</p>

                    <div className="flex items-end gap-2">
                      <span className="text-3xl font-mono font-bold">
                        {threat.toFixed(1)}
                      </span>
                      <span className="text-sm text-muted-foreground">/10</span>
                    </div>

                    <div className="h-2 bg-muted rounded-full mt-2 overflow-hidden">
                      <div
                        className={`h-full ${
                          threat > 7
                            ? "bg-violation"
                            : threat > 4
                            ? "bg-risk"
                            : "bg-safe"
                        }`}
                        style={{ width: `${threat * 10}%` }}
                      />
                    </div>

                    <p className="text-xs text-muted-foreground mt-1">
                      Confidence:{" "}
                      <span className="font-mono text-foreground">
                        {(v.confidence * 100).toFixed(0)}%
                      </span>
                    </p>
                  </div>

                  {/* CORE INFO */}
                  <div className="text-sm space-y-1">
                    <div>
                      <span className="text-muted-foreground text-xs">
                        Category
                      </span>
                      <p>{v.category}</p>
                    </div>

                    <div>
                      <span className="text-muted-foreground text-xs">
                        Triggered By
                      </span>
                      <p>{v.agent}</p>
                    </div>

                    <div>
                      <span className="text-muted-foreground text-xs">
                        Input
                      </span>
                      <p className="text-xs text-muted-foreground">
                        {v.input}
                      </p>
                    </div>
                  </div>

                  {/* SYSTEM META */}
                  <div className="text-[10px] font-mono text-muted-foreground pt-2 border-t space-y-1">
                    <div className="flex justify-between">
                      <span>latency</span>
                      <span className="text-foreground">
                        {120 + Math.floor(threat * 120)}ms
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>pipeline</span>
                      <span className="text-foreground">
                        verifier → risk → policy
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span>storage</span>
                      <span className="text-foreground">none</span>
                    </div>
                    <div className="flex justify-between">
                      <span>mode</span>
                      <span className="text-foreground">in-memory</span>
                    </div>
                  </div>

                </div>
              </DialogContent>
            </Dialog>
          );
        })}
      </div>
    </div>
  );
}
