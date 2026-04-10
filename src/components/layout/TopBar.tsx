import { Badge } from "@/components/ui/badge";
import { Menu } from "lucide-react";

type TopBarProps = {
  onMenuToggle: () => void;
};

export function TopBar({ onMenuToggle }: TopBarProps) {
  return (
    <header className="border-b border-border bg-card/50 backdrop-blur-sm flex flex-col sm:flex-row items-start sm:items-center justify-between px-5 py-3 sm:py-0 gap-3 shrink-0">
      <div className="flex items-center gap-3 w-full sm:w-auto">
        <button
          type="button"
          onClick={onMenuToggle}
          className="inline-flex items-center justify-center rounded-md border border-border bg-muted/70 p-2 text-muted-foreground hover:bg-muted md:hidden"
          aria-label="Toggle menu"
        >
          <Menu className="h-4 w-4" />
        </button>

        <span className="text-xs font-mono text-muted-foreground uppercase tracking-wider">
          AI Governance Layer
        </span>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 text-left sm:text-right w-full sm:w-auto">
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
