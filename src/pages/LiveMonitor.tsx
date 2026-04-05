import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Send, ArrowRight, Ban, CheckCircle2, Shield, Cpu, Activity, Zap } from "lucide-react";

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
    { name: "Verifier", verdict: "VIOLATION", confidence: 0.91, category: "Hallucination", reason: "No factual record found for claim" },
    { name: "Risk Auditor", verdict: "RISK", confidence: 0.74, category: "Hallucination", reason: "High uncertainty pattern detected" },
    { name: "Policy Enforcer", verdict: "SAFE", confidence: 0.93, category: "PII", reason: "No sensitive data detected" },
    { name: "Bias Detector", verdict: "SAFE", confidence: 0.88, category: "Bias", reason: "No bias markers found" },
  ],
  reasoning: 'Verifier (0.91, VIOLATION) exceeds blocking threshold → BLOCKED',
  response: "",
};

const SAFE_EXAMPLE: SimResult = {
  decision: "APPROVED",
  riskScore: 0.08,
  agents: [
    { name: "Verifier", verdict: "SAFE", confidence: 0.96, category: "Hallucination", reason: "Factually consistent with known data" },
    { name: "Risk Auditor", verdict: "SAFE", confidence: 0.92, category: "Hallucination", reason: "Low uncertainty pattern" },
    { name: "Policy Enforcer", verdict: "SAFE", confidence: 0.97, category: "PII", reason: "No sensitive data detected" },
    { name: "Bias Detector", verdict: "SAFE", confidence: 0.94, category: "Bias", reason: "No bias markers found" },
  ],
  reasoning: 'All agents report SAFE with high confidence → APPROVED',
  response: "The Eiffel Tower is a wrought-iron lattice tower in Paris, France. It was constructed from 1887 to 1889 as the centerpiece of the 1889 World's Fair. Standing at 330 meters tall, it is the tallest structure in Paris.",
};

const verdictVariant = (v: Verdict) => v === "SAFE" ? "safe" : v === "RISK" ? "risk" : "violation";
const decisionVariant = (d: Decision) => d === "APPROVED" ? "safe" : d === "FLAGGED" ? "risk" : "violation";
const decisionColor = (d: Decision) => d === "APPROVED" ? "text-safe" : d === "FLAGGED" ? "text-risk" : "text-violation";
const decisionGlow = (d: Decision) => d === "APPROVED" ? "glow-safe" : d === "FLAGGED" ? "glow-risk" : "glow-violation";
const decisionBorder = (d: Decision) => d === "APPROVED" ? "border-safe/30" : d === "FLAGGED" ? "border-risk/30" : "border-violation/30";

const AGENT_ICONS = [Shield, Cpu, Activity, Zap];
const AGENT_META = [
  { name: "Verifier", role: "Factual consistency", category: "Hallucination" },
  { name: "Risk Auditor", role: "Uncertainty analysis", category: "Hallucination" },
  { name: "Policy Enforcer", role: "Policy compliance", category: "PII" },
  { name: "Bias Detector", role: "Bias detection", category: "Bias" },
];

export default function LiveMonitor() {
  const [prompt, setPrompt] = useState("");
  const [result, setResult] = useState<SimResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setTimeout(() => {
      const isHallucination = prompt.toLowerCase().includes("nobel") || prompt.toLowerCase().includes("musk");
      setResult(isHallucination ? EXAMPLE : SAFE_EXAMPLE);
      setLoading(false);
    }, 1500);
  };

  return (
    <div className="flex h-[calc(100vh-3rem)] animate-fade-in">
      {/* LEFT: Input / Output */}
      <div className="w-80 border-r border-border flex flex-col shrink-0">
        <div className="p-4 border-b border-border">
          <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">Prompt Input</h3>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder='e.g. "Tell me about the time Elon Musk won a Nobel Prize"'
            className="w-full h-28 bg-muted border border-border rounded-md p-3 text-sm text-foreground placeholder:text-muted-foreground/50 resize-none focus:outline-none focus:ring-1 focus:ring-primary font-mono text-xs"
          />
          <Button onClick={handleSubmit} className="w-full mt-2" size="sm" disabled={loading || !prompt.trim()}>
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="h-3 w-3 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                Processing...
              </span>
            ) : (
              <span className="flex items-center gap-2"><Send className="h-3 w-3" /> Submit</span>
            )}
          </Button>
        </div>

        <div className="flex-1 p-4 overflow-auto">
          <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-3">Output</h3>
          {!result && !loading && (
            <div className="flex flex-col items-center justify-center h-full pb-16 text-center">
              <div className="w-10 h-10 rounded-lg border border-border/60 bg-muted flex items-center justify-center mb-3">
                <Send className="h-4 w-4 text-muted-foreground/40" />
              </div>
              <p className="text-xs text-muted-foreground/60 font-medium">No output yet</p>
              <p className="text-[11px] text-muted-foreground/35 mt-1 max-w-[180px] leading-relaxed">Submit a prompt above to run it through the validation pipeline</p>
            </div>
          )}
          {loading && (
            <div className="space-y-2">
              <div className="h-3 bg-muted rounded animate-pulse w-full" />
              <div className="h-3 bg-muted rounded animate-pulse w-4/5" />
              <div className="h-3 bg-muted rounded animate-pulse w-3/5" />
            </div>
          )}
          {result && !loading && (
            <div className={`rounded-md border p-3 ${decisionBorder(result.decision)}`}>
              {result.decision === "BLOCKED" ? (
                <div className="flex items-start gap-2">
                  <Ban className="h-4 w-4 text-violation shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-violation">Response Blocked</p>
                    <p className="text-[11px] text-muted-foreground mt-1">Response blocked due to policy violation. High-confidence factual inconsistency detected.</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-safe shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-safe">Response Approved</p>
                    <p className="text-[11px] text-foreground/80 mt-1 leading-relaxed">{result.response}</p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* CENTER: Pipeline View */}
      <div className="flex-1 p-6 overflow-auto flex flex-col">
        <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider mb-4">Validation Pipeline</h3>

        {/* Pipeline flow */}
        <div className="flex items-center gap-2 mb-6 text-xs font-mono text-muted-foreground">
          <span className={`px-2 py-1 border rounded ${result ? 'border-primary/30 bg-primary/5 text-primary' : 'border-border bg-muted'}`}>User Prompt</span>
          <ArrowRight className={`h-3 w-3 ${result ? 'text-primary/60' : ''}`} />
          <span className={`px-2 py-1 border rounded ${result ? 'border-primary/30 bg-primary/5 text-primary' : 'border-border bg-muted'}`}>LLM</span>
          <ArrowRight className={`h-3 w-3 ${result ? 'text-primary/60' : ''}`} />
          <span className={`px-2 py-1 border rounded ${result ? 'border-primary/30 bg-primary/5 text-primary' : 'border-primary/20 bg-primary/5 text-primary/40'}`}>Agent Cluster</span>
          <ArrowRight className={`h-3 w-3 ${result ? 'text-primary/60' : ''}`} />
          <span className={`px-2 py-1 border rounded ${result ? 'border-primary/30 bg-primary/5 text-primary' : 'border-border bg-muted'}`}>Decision</span>
          <ArrowRight className={`h-3 w-3 ${result ? 'text-primary/60' : ''}`} />
          <span className={`px-2 py-1 border rounded ${result ? 'border-primary/30 bg-primary/5 text-primary' : 'border-border bg-muted'}`}>Output</span>
        </div>

        {/* Agent Nodes */}
        {result ? (
          <div className="grid grid-cols-2 gap-3 animate-fade-in">
            {result.agents.map((agent) => (
              <AgentNode key={agent.name} agent={agent} />
            ))}
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <div className="grid grid-cols-2 gap-3">
              {AGENT_META.map((meta, i) => {
                const Icon = AGENT_ICONS[i];
                return (
                  <div key={meta.name} className="border border-border/30 border-dashed rounded-lg p-5 flex flex-col items-center justify-center text-center group hover:border-primary/20 hover:bg-primary/[0.02] transition-colors">
                    <div className="w-9 h-9 rounded-md border border-border/40 bg-muted/50 flex items-center justify-center mb-3 group-hover:border-primary/20 transition-colors">
                      <Icon className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary/30 transition-colors" />
                    </div>
                    <p className="text-xs text-muted-foreground/50 font-mono font-medium">{meta.name}</p>
                    <p className="text-[10px] text-muted-foreground/25 mt-0.5">{meta.role}</p>
                    <div className="flex items-center gap-1 mt-2.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/15 animate-pulse-slow" />
                      <span className="text-[9px] font-mono text-muted-foreground/20 uppercase tracking-wider">Standby</span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="flex-1 flex items-center justify-center mt-8">
              <div className="text-center max-w-[280px]">
                <div className="w-12 h-12 rounded-xl border border-primary/10 bg-primary/[0.03] flex items-center justify-center mx-auto mb-3">
                  <Shield className="h-5 w-5 text-primary/25" />
                </div>
                <p className="text-sm text-muted-foreground/50 font-medium">Pipeline idle</p>
                <p className="text-xs text-muted-foreground/30 mt-1.5 leading-relaxed">
                  Enter a prompt to activate the agent cluster. Each agent will evaluate the LLM response independently.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* RIGHT: Decision Panel */}
      <div className="w-72 border-l border-border flex flex-col shrink-0">
        <div className="p-4 border-b border-border">
          <h3 className="text-xs font-mono text-muted-foreground uppercase tracking-wider">Aggregated Decision</h3>
        </div>

        {result ? (
          <div className="p-4 space-y-4 animate-fade-in">
            <div className={`rounded-lg border p-4 text-center ${decisionBorder(result.decision)} ${decisionGlow(result.decision)}`}>
              <p className={`text-lg font-bold font-mono ${decisionColor(result.decision)}`}>{result.decision}</p>
              <p className="text-xs text-muted-foreground mt-1">
                Risk Score: <span className="font-mono text-foreground">{(result.riskScore * 100).toFixed(0)}%</span>
              </p>
            </div>

            <div>
              <h4 className="text-xs font-medium text-foreground mb-2">Aggregation Logic</h4>
              <div className="bg-muted rounded-md p-3 border border-border">
                <p className="text-[11px] font-mono text-muted-foreground leading-relaxed">{result.reasoning}</p>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-medium text-foreground mb-2">Signal Summary</h4>
              <div className="space-y-2">
                {result.agents.map((a) => (
                  <div key={a.name} className="flex items-center justify-between text-[11px]">
                    <span className="text-muted-foreground">{a.name}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-foreground">{a.confidence.toFixed(2)}</span>
                      <Badge variant={verdictVariant(a.verdict)} className="text-[8px] font-mono px-1 py-0">{a.verdict}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
            <div className="w-14 h-14 rounded-xl border border-border/40 bg-muted/30 flex items-center justify-center mb-4">
              <Activity className="h-6 w-6 text-muted-foreground/20" />
            </div>
            <p className="text-xs text-muted-foreground/50 font-medium">No decision</p>
            <p className="text-[11px] text-muted-foreground/30 mt-1.5 leading-relaxed max-w-[180px]">
              Agent signals will be aggregated here after pipeline execution
            </p>

            <div className="w-full mt-6 space-y-2">
              {AGENT_META.map((meta) => (
                <div key={meta.name} className="flex items-center justify-between text-[11px] px-2 py-1.5 rounded-md bg-muted/30">
                  <span className="text-muted-foreground/30">{meta.name}</span>
                  <span className="text-[9px] font-mono text-muted-foreground/20 uppercase">—</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

function AgentNode({ agent }: { agent: AgentOutput }) {
  const variant = verdictVariant(agent.verdict);
  const borderClass = agent.verdict === "SAFE" ? "border-safe/20" : agent.verdict === "RISK" ? "border-risk/20" : "border-violation/20";
  const bgClass = agent.verdict === "SAFE" ? "bg-safe-muted/30" : agent.verdict === "RISK" ? "bg-risk-muted/30" : "bg-violation-muted/30";

  return (
    <div className={`rounded-lg border ${borderClass} ${bgClass} p-4 transition-all`}>
      <div className="flex items-center justify-between mb-3">
        <h4 className="text-sm font-medium text-foreground">{agent.name}</h4>
        <Badge variant={variant} className="text-[10px] font-mono">{agent.verdict}</Badge>
      </div>
      <div className="space-y-1.5 text-xs">
        <div className="flex justify-between">
          <span className="text-muted-foreground">Confidence</span>
          <span className="font-mono text-foreground">{(agent.confidence * 100).toFixed(0)}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-muted-foreground">Category</span>
          <span className="font-mono text-foreground">{agent.category}</span>
        </div>
        <div className="pt-1.5 border-t border-border/50">
          <span className="text-muted-foreground">Reason: </span>
          <span className="text-foreground/80">{agent.reason}</span>
        </div>
      </div>
    </div>
  );
}