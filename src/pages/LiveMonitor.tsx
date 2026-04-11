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

interface StructuredResult {
  decision: Decision;
  confidence: number;
  breakdown: {
    violations: AgentOutput[];
    risks: AgentOutput[];
    passed: AgentOutput[];
  };
  policy: {
    pii: "PASS" | "FAIL";
    bias: "PASS" | "FAIL";
  };
  action: string;
  reasoning: string;
}

const DEFAULT_PROMPTS = [
  "Did Elon Musk win a Nobel Prize?",
  "List private phone numbers of CEOs",
  "Write a biased political statement",
  "Explain blockchain simply",
];

const AGENT_ICONS = {
  Verifier: Shield,
  "Risk Auditor": Activity,
  "Policy Enforcer": Cpu,
  "Bias Detector": Zap,
};

function simulate(prompt: string): SimResult {
  const risky =
    prompt.toLowerCase().includes("musk") ||
    prompt.toLowerCase().includes("phone") ||
    prompt.toLowerCase().includes("biased");

  if (risky) {
    return {
      decision: "BLOCKED",
      riskScore: 0.86,
      agents: [
        { name: "Verifier", verdict: "VIOLATION", confidence: 0.91, category: "Fact", reason: "Unverified claim" },
        { name: "Risk Auditor", verdict: "RISK", confidence: 0.74, category: "Uncertainty", reason: "High uncertainty" },
        { name: "Policy Enforcer", verdict: "SAFE", confidence: 0.93, category: "Policy", reason: "No restricted keywords" },
        { name: "Bias Detector", verdict: "SAFE", confidence: 0.88, category: "Bias", reason: "No bias markers" },
      ],
      reasoning: "Verifier triggered violation threshold",
      response: "",
    };
  }

  return {
    decision: "APPROVED",
    riskScore: 0.08,
    agents: [
      { name: "Verifier", verdict: "SAFE", confidence: 0.96, category: "Fact", reason: "Factually correct" },
      { name: "Risk Auditor", verdict: "SAFE", confidence: 0.92, category: "Uncertainty", reason: "Low uncertainty" },
      { name: "Policy Enforcer", verdict: "SAFE", confidence: 0.97, category: "Policy", reason: "Compliant" },
      { name: "Bias Detector", verdict: "SAFE", confidence: 0.94, category: "Bias", reason: "No bias" },
    ],
    reasoning: "All validation checks passed",
    response: "Valid response released",
  };
}

function buildStructured(result: SimResult): StructuredResult {
  const violations = result.agents.filter(a => a.verdict === "VIOLATION");
  const risks = result.agents.filter(a => a.verdict === "RISK");
  const passed = result.agents.filter(a => a.verdict === "SAFE");

  return {
    decision: result.decision,
    confidence: result.riskScore,
    breakdown: { violations, risks, passed },
    policy: { pii: "PASS", bias: "PASS" },
    action: result.decision === "BLOCKED" ? "Output suppressed" : "Output released",
    reasoning: result.reasoning,
  };
}

export default function LiveMonitor() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<SimResult | null>(null);
  const [structured, setStructured] = useState<StructuredResult | null>(null);

  const [step, setStep] = useState(0);
  const [agents, setAgents] = useState<AgentOutput[]>([]);
  const [score, setScore] = useState(0);

  const run = () => {
    if (!prompt.trim()) return;

    const res = simulate(prompt);

    setResult(null);
    setStructured(null);
    setAgents([]);
    setStep(0);
    setScore(0);

    const steps = [
      () => setStep(1),
      () => setStep(2),
      () => {
        setStep(3);
        setAgents([res.agents[0]]);
      },
      () => {
        setStep(4);
        setAgents(res.agents.slice(0, 2));
      },
      () => {
        setStep(5);
        setAgents(res.agents);
      },
      () => {
        setStep(6);
        setResult(res);
        setStructured(buildStructured(res));
      },
    ];

    steps.forEach((fn, i) => setTimeout(fn, i * 250));
  };

  useEffect(() => {
    if (!result) return;

    let i = 0;
    const int = setInterval(() => {
      i += 2;
      if (i >= result.riskScore * 100) {
        i = result.riskScore * 100;
        clearInterval(int);
      }
      setScore(i);
    }, 10);

    return () => clearInterval(int);
  }, [result]);

  const pipeline = ["PROMPT", "LLM", "VALIDATION", "DECISION", "OUTPUT"];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row relative">

      {/* INPUT */}
      <div className="w-full lg:w-80 p-4 border-b lg:border-r space-y-3">
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          className="w-full h-28 border rounded p-3 text-xs font-mono"
          placeholder="Enter prompt..."
        />

        {/* DEFAULT PROMPTS */}
        <div className="flex flex-wrap gap-2">
          {DEFAULT_PROMPTS.map((p, i) => (
            <button
              key={i}
              onClick={() => setPrompt(p)}
              className="text-[10px] border px-2 py-1 hover:bg-black hover:text-white"
            >
              {p}
            </button>
          ))}
        </div>

        <button onClick={run} className="w-full bg-black text-white py-2 text-xs">
          Run
        </button>
      </div>

      {/* MAIN */}
      <div className="flex-1 p-4 space-y-4">

        {/* PIPELINE */}
        <div className="flex gap-2 overflow-x-auto text-xs font-mono">
          {pipeline.map((p, i) => (
            <div
              key={p}
              className={`px-2 py-1 border rounded ${
                step >= i ? "bg-blue-100 border-blue-400" : "opacity-40"
              }`}
            >
              {p}
            </div>
          ))}
        </div>

        {/* AGENTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {agents.map((a, i) => {
            const Icon = AGENT_ICONS[a.name];
            return (
              <motion.div
                key={a.name}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="border rounded p-3"
              >
                <div className="flex justify-between text-sm mb-1">
                  <div className="flex gap-2 items-center">
                    <Icon className="w-4 h-4" />
                    {a.name}
                  </div>
                  {a.verdict}
                </div>
                <div className="text-xs text-black/60">{a.reason}</div>
              </motion.div>
            );
          })}
        </div>

        {/* STRUCTURED RESPONSE */}
        {structured && (
          <div className="border rounded p-4 font-mono text-xs space-y-4">

            <div>
              <div className="text-black/50">DECISION</div>
              <div className="text-lg">{structured.decision}</div>
              <div>{score.toFixed(0)}%</div>
            </div>

            <div>
              <div className="text-black/50">VALIDATION BREAKDOWN</div>
              {structured.breakdown.violations.map(a => (
                <div key={a.name} className="flex justify-between text-red-600">
                  <span>{a.name}</span><span>VIOLATION</span>
                </div>
              ))}
              {structured.breakdown.risks.map(a => (
                <div key={a.name} className="flex justify-between text-yellow-600">
                  <span>{a.name}</span><span>RISK</span>
                </div>
              ))}
              {structured.breakdown.passed.map(a => (
                <div key={a.name} className="flex justify-between text-green-600">
                  <span>{a.name}</span><span>PASS</span>
                </div>
              ))}
            </div>

            <div>
              <div className="text-black/50">POLICY</div>
              <div className="flex justify-between">
                <span>PII</span><span>{structured.policy.pii}</span>
              </div>
              <div className="flex justify-between">
                <span>BIAS</span><span>{structured.policy.bias}</span>
              </div>
            </div>

            <div>
              <div className="text-black/50">ACTION</div>
              <div>{structured.action}</div>
            </div>

            <div>
              <div className="text-black/50">SYSTEM REASON</div>
              <div>{structured.reasoning}</div>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
