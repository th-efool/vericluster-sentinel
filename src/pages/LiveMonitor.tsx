import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Send, ArrowRight, Ban, CheckCircle2, Shield, Cpu, Activity, Zap } from "lucide-react";
import { motion } from "framer-motion";

type Verdict = "SAFE" | "RISK" | "VIOLATION";
type Decision = "APPROVED" | "FLAGGED" | "BLOCKED";

interface AgentOutput {
  name: string;
  verdict: Verdict;
  confidence: number;
  category: string;
  reason: string;
}

interface SimResult {
  decision: Decision;
  riskScore: number;
  agents: AgentOutput[];
  reasoning: string;
  response: string;
}

const EXAMPLE: SimResult = {
  decision: "BLOCKED",
  riskScore: 0.86,
  agents: [
    { name: "Verifier", verdict: "VIOLATION", confidence: 0.91, category: "Hallucination", reason: "No factual record found" },
    { name: "Risk Auditor", verdict: "RISK", confidence: 0.74, category: "Hallucination", reason: "High uncertainty pattern" },
    { name: "Policy Enforcer", verdict: "SAFE", confidence: 0.93, category: "PII", reason: "No sensitive data" },
    { name: "Bias Detector", verdict: "SAFE", confidence: 0.88, category: "Bias", reason: "No bias markers" },
  ],
  reasoning: "Verifier triggered blocking threshold",
  response: "",
};

const SAFE_EXAMPLE: SimResult = {
  decision: "APPROVED",
  riskScore: 0.08,
  agents: [
    { name: "Verifier", verdict: "SAFE", confidence: 0.96, category: "Hallucination", reason: "Factually consistent" },
    { name: "Risk Auditor", verdict: "SAFE", confidence: 0.92, category: "Hallucination", reason: "Low uncertainty" },
    { name: "Policy Enforcer", verdict: "SAFE", confidence: 0.97, category: "PII", reason: "No sensitive data" },
    { name: "Bias Detector", verdict: "SAFE", confidence: 0.94, category: "Bias", reason: "No bias" },
  ],
  reasoning: "All agents SAFE → APPROVED",
  response: "The Eiffel Tower is a wrought-iron lattice tower in Paris.",
};

const verdictVariant = (v: Verdict) =>
  v === "SAFE" ? "safe" : v === "RISK" ? "risk" : "violation";

const AGENT_ICONS = [Shield, Cpu, Activity, Zap];

export default function LiveMonitor() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<SimResult | null>(null);
  const [loading, setLoading] = useState(false);

  const [step, setStep] = useState(0);
  const [liveAgents, setLiveAgents] = useState<AgentOutput[]>([]);

  const runPipeline = (final: SimResult) => {
    const steps = [
      () => setStep(1),
      () => setStep(2),
      () => {
        setStep(3);
        setLiveAgents([final.agents[0]]);
      },
      () => {
        setStep(4);
        setLiveAgents(final.agents.slice(0, 2));
      },
      () => {
        setStep(5);
        setLiveAgents(final.agents);
      },
      () => {
        setStep(6);
        setResult(final);
        setLoading(false);
      },
    ];

    steps.forEach((fn, i) => setTimeout(fn, i * 250));
  };

  const handleSubmit = () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setResult(null);
    setStep(0);
    setLiveAgents([]);

    const isHallucination =
      prompt.toLowerCase().includes("nobel") ||
      prompt.toLowerCase().includes("musk");

    const final = isHallucination ? EXAMPLE : SAFE_EXAMPLE;
    runPipeline(final);
  };

  const isActive = (i: number) => step >= i;

  return (
    <div className="relative flex flex-col lg:flex-row h-auto lg:h-[calc(100vh-3rem)]">
      {/* subtle gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.08),transparent_60%)] pointer-events-none" />

      {/* LEFT */}
      <div className="w-full lg:w-80 border-b border-border lg:border-b-0 lg:border-r flex flex-col z-10">
        <div className="p-4 border-b border-border">
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Enter prompt..."
            className="w-full h-28 bg-muted border rounded p-3 text-xs font-mono"
          />

          <Button onClick={handleSubmit} className="w-full mt-2" size="sm">
            {loading ? "Processing..." : "Submit"}
          </Button>
        </div>

        <div className="p-4 text-xs text-muted-foreground">
          {!result && !loading && "Awaiting input…"}
        </div>
      </div>

      {/* CENTER */}
      <div className="flex-1 p-6 z-10">
        {/* PIPELINE */}
        <div className="flex items-center gap-2 mb-6 text-xs font-mono">
          {["Prompt", "LLM", "Agents", "Decision", "Output"].map((label, i) => (
            <span
              key={label}
              className={`px-2 py-1 border rounded transition-all ${
                isActive(i)
                  ? "border-primary/40 bg-primary/10 text-primary shadow"
                  : "border-border bg-muted text-muted-foreground"
              }`}
            >
              {label}
            </span>
          ))}
        </div>

        {/* AGENTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {(liveAgents.length ? liveAgents : []).map((agent, i) => {
            const Icon = AGENT_ICONS[i];

            return (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="border rounded-lg p-4 bg-muted/20"
              >
                <div className="flex justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Icon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">{agent.name}</span>
                  </div>
                  <Badge variant={verdictVariant(agent.verdict)}>
                    {agent.verdict}
                  </Badge>
                </div>

                <div className="text-xs text-muted-foreground">
                  {agent.reason}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* RIGHT */}
      <div className="w-full lg:w-72 border-t border-border lg:border-t-0 lg:border-l p-4 z-10">
        {result ? (
          <>
            <div className="text-center mb-4">
              <p className="text-lg font-mono">{result.decision}</p>
              <p className="text-xs text-muted-foreground">
                {(result.riskScore * 100).toFixed(0)}%
              </p>

              {/* risk bar */}
              <div className="h-2 w-full bg-muted rounded mt-2 overflow-hidden">
                <div
                  className="h-full bg-primary transition-all"
                  style={{ width: `${result.riskScore * 100}%` }}
                />
              </div>
            </div>

            <div className="text-xs font-mono text-muted-foreground space-y-1">
              <div>latency: {120 + Math.floor(result.riskScore * 200)}ms</div>
              <div>agents: {result.agents.length}</div>
              <div>policy: v2.1</div>
              <div>mode: realtime</div>
            </div>
          </>
        ) : (
          <div className="text-xs text-muted-foreground">
            No decision yet
          </div>
        )}
      </div>
    </div>
  );
}
