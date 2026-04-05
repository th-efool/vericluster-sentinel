import { Badge } from "@/components/ui/badge";

export function TopBar() {
  return (
    <header className="h-12 border-b border-border bg-card/50 backdrop-blur-sm flex items-center justify-between px-5 shrink-0">
      <div className="flex items-center gap-4">
        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
          AI Governance Layer
        </span>
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <span>Model:</span>
          <span className="text-foreground">Groq Gemma 2 9B</span>
        </div>
        <div className="h-4 w-px bg-border" />
        <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground">
          <span>Verification:</span>
          <Badge variant="safe" className="text-[10px] px-1.5 py-0">Enabled</Badge>
        </div>
        <div className="h-4 w-px bg-border" />
        <Badge variant="safe" className="text-[10px] font-mono px-2 py-0.5">
          <span className="h-1.5 w-1.5 rounded-full bg-safe mr-1.5 inline-block animate-pulse-glow" />
          SECURE
        </Badge>
      </div>
    </header>
  );
}
