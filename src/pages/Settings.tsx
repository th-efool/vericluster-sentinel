import { Button } from "@/components/ui/button";
import { Settings as SettingsIcon, Save } from "lucide-react";

const sections = [
  {
    title: "API Connections",
    fields: [
      { label: "LLM Endpoint", value: "https://api.groq.com/v1", type: "text" },
      { label: "Model", value: "gemma2-9b-it", type: "text" },
      { label: "API Key", value: "••••••••••••gk4R", type: "password" },
    ],
  },
  {
    title: "Thresholds",
    fields: [
      { label: "Block Threshold", value: "0.85", type: "text" },
      { label: "Flag Threshold", value: "0.60", type: "text" },
      { label: "Minimum Agent Consensus", value: "2", type: "text" },
    ],
  },
  {
    title: "System Parameters",
    fields: [
      { label: "Max Agent Timeout (ms)", value: "5000", type: "text" },
      { label: "Log Retention (days)", value: "90", type: "text" },
      { label: "Parallel Agent Execution", value: "Enabled", type: "text" },
    ],
  },
];

export default function SettingsPage() {
  return (
    <div className="p-6 max-w-2xl animate-fade-in">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-3">
        <div className="flex items-center gap-2">
          <SettingsIcon className="h-5 w-5 text-primary" />
          <h1 className="text-xl font-semibold text-foreground">Settings</h1>
        </div>
        <Button size="sm" className="text-xs"><Save className="h-3 w-3 mr-1" /> Save Changes</Button>
      </div>

      <div className="space-y-6">
        {sections.map((s) => (
          <div key={s.title} className="bg-card border border-border rounded-lg p-4">
            <h3 className="text-sm font-medium text-foreground mb-4">{s.title}</h3>
            <div className="space-y-3">
              {s.fields.map((f) => (
                <div key={f.label} className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
                  <label className="text-xs text-muted-foreground w-full sm:w-48 shrink-0">{f.label}</label>
                  <input
                    type={f.type}
                    defaultValue={f.value}
                    className="flex-1 bg-muted border border-border rounded-md px-3 py-1.5 text-xs font-mono text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                  />
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
