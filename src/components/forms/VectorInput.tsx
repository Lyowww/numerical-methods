"use client";

import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ArrowRightLeft } from "lucide-react";

interface VectorInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  hint?: string;
}

export function VectorInput({ label, value, onChange, hint }: VectorInputProps) {
  return (
    <div className="space-y-2 rounded-xl border border-border/60 bg-muted/20 p-4">
      <div className="flex items-center gap-2">
        <ArrowRightLeft className="h-4 w-4 text-primary/70 rotate-90" />
        <Label className="text-foreground">{label}</Label>
      </div>
      {hint && <p className="text-xs text-muted-foreground leading-relaxed">{hint}</p>}
      <Textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={3}
        placeholder="1&#10;2&#10;3"
        spellCheck={false}
        className="bg-background"
      />
    </div>
  );
}
