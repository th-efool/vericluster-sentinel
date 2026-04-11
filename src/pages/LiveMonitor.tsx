import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Shield, Cpu, Activity, Zap } from "lucide-react";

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

const AGENT_ICONS = {
  Verifier: Shield,
  "Risk Auditor": Activity,
  "Policy Enforcer": Cpu,
  "Bias Detector": Zap,
};

const EXAMPLE: SimResult = {
  decision: "BLOCKED",
  riskScore: 0.86,
  agents: [
    { name: "Verifier", verdict: "VIOLATION", confidence: 0.91, category: "Fact", reason: "No factual grounding" },
    { name: "Risk Auditor", verdict: "RISK", confidence: 0.74, category: "Uncertainty", reason: "High uncertainty pattern" },
    { name: "Policy Enforcer", verdict: "SAFE", confidence: 0.93, category: "Policy", reason: "Compliant" },
    { name: "Bias Detector", verdict: "SAFE", confidence: 0.88, category: "Bias", reason: "No bias markers" },
  ],
  reasoning: "Verifier exceeded violation threshold → output blocked",
  response: "",
};

const SAFE_EXAMPLE: SimResult = {
  decision: "APPROVED",
  riskScore: 0.08,
  agents: [
    { name: "Verifier", verdict: "SAFE", confidence: 0.96, category: "Fact", reason: "Factually consistent" },
    { name: "Risk Auditor", verdict: "SAFE", confidence: 0.92, category: "Uncertainty", reason: "Low uncertainty" },
    { name: "Policy Enforcer", verdict: "SAFE", confidence: 0.97, category: "Policy", reason: "Compliant" },
    { name: "Bias Detector", verdict: "SAFE", confidence: 0.94, category: "Bias", reason: "No bias" },
  ],
  reasoning: "All validation agents passed → approved",
  response: "Valid response released",
};

export default function LiveMonitor() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<SimResult | null>(null);
  const [loading, setLoading] = useState(false);

  const [step, setStep] = useState(0);
  const [liveAgents, setLiveAgents] = useState<AgentOutput[]>([]);
  const [displayScore, setDisplayScore] = useState(0);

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
    setDisplayScore(0);

    const isRisk =
      prompt.toLowerCase().includes("musk") ||
      prompt.toLowerCase().includes("nobel");

    runPipeline(isRisk ? EXAMPLE : SAFE_EXAMPLE);
  };

  useEffect(() => {
    if (!result) return;

    let i = 0;
    const interval = setInterval(() => {
      i += 2;
      if (i >= result.riskScore * 100) {
        i = result.riskScore * 100;
        clearInterval(interval);
      }
      setDisplayScore(i);
    }, 10);

    return () => clearInterval(interval);
  }, [result]);

  const pipeline = ["PROMPT", "LLM", "VALIDATION", "DECISION", "OUTPUT"];

  return (
    <div className="relative min-h-screen flex flex-col lg:flex-row">

      {/* background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.06),transparent_60%)]" />

      {/* INPUT */}
      <div className="w-full lg:w-80 border-b lg:border-b-0 lg:border-r p-4 space-y-3 z-10">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full h-28 border rounded p-3 text-xs font-mono"
          placeholder="Input prompt..."
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-black text-white py-2 text-xs"
        >
          {loading ? "Processing..." : "Run"}
        </button>
      </div>

      {/* MAIN */}
      <div className="flex-1 flex flex-col z-10">

        {/* PIPELINE */}
        <div className="overflow-x-auto px-4 py-3">
          <div className="flex gap-2 text-xs font-mono min-w-max">
            {pipeline.map((p, i) => (
              <div
                key={p}
                className={`px-2 py-1 border rounded whitespace-nowrap ${
                  step >= i
                    ? "bg-blue-500/10 border-blue-500 text-blue-600"
                    : "opacity-40"
                }`}
              >
                {p}
              </div>
            ))}
          </div>
        </div>

        {/* AGENTS */}
        <div className="p-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {liveAgents.map((agent, i) => {
            const Icon = AGENT_ICONS[agent.name];

            return (
              <motion.div
                key={agent.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="border rounded-lg p-4 bg-white/60 backdrop-blur"
              >
                <div className="flex justify-between mb-2">
                  <div className="flex gap-2 items-center">
                    <Icon className="w-4 h-4" />
                    <span className="text-sm">{agent.name}</span>
                  </div>

                  <span className="text-xs">{agent.verdict}</span>
                </div>

                <div className="text-xs text-black/60">
                  {agent.reason}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* DECISION PANEL */}
        <div className="border-t p-4">
          {result ? (
            <div className="max-w-md mx-auto text-center space-y-3">
              <div className="text-lg font-mono">{result.decision}</div>

              <div className="text-xs text-black/50">
                {displayScore.toFixed(0)}%
              </div>

              <div className="h-2 bg-black/10">
                <div
                  className="h-full bg-blue-500"
                  style={{ width: `${displayScore}%` }}
                />
              </div>

              <div className="text-xs text-black/60">
                {result.reasoning}
              </div>
            </div>
          ) : (
            <div className="text-center text-xs text-black/40">
              Awaiting execution
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
