"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SlidersHorizontal, Table2 } from "lucide-react";

interface SolverInputCardProps {
  title: string;
  children: React.ReactNode;
}

export function SolverInputCard({ title, children }: SolverInputCardProps) {
  return (
    <Card className="overflow-hidden border-border/80">
      <CardHeader className="border-b border-border/50 bg-muted/20">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <SlidersHorizontal className="h-4 w-4" />
          </div>
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-6">{children}</CardContent>
    </Card>
  );
}

interface SolverResultTableProps {
  title: string;
  children: React.ReactNode;
}

export function SolverResultTable({ title, children }: SolverResultTableProps) {
  return (
    <Card className="overflow-hidden border-border/80">
      <CardHeader className="border-b border-border/50 bg-muted/10 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary">
            <Table2 className="h-4 w-4" />
          </div>
          <CardTitle className="text-base">{title}</CardTitle>
        </div>
      </CardHeader>
      <CardContent className="pt-5">{children}</CardContent>
    </Card>
  );
}
