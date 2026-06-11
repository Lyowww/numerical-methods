"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Grid3x3 } from "lucide-react";

interface MatrixInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  rows?: number;
  hint?: string;
}

export function MatrixInput({ label, value, onChange, rows = 4, hint }: MatrixInputProps) {
  return (
    <div className="space-y-2 rounded-xl border border-border/60 bg-muted/20 p-4">
      <div className="flex items-center gap-2">
        <Grid3x3 className="h-4 w-4 text-primary/70" />
        <Label className="text-foreground">{label}</Label>
      </div>
      {hint && <p className="text-xs text-muted-foreground leading-relaxed">{hint}</p>}
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={rows}
        placeholder="1 2 3&#10;4 5 6&#10;7 8 9"
        spellCheck={false}
        className="bg-background"
      />
    </div>
  );
}
