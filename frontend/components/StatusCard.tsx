"use client";

import { CheckCircle2, Loader2 } from "lucide-react";

interface StatusCardProps {
  label: string;
  value: string;
  status: "ready" | "pending";
}

export function StatusCard({ label, value, status }: StatusCardProps) {
  const isReady = status === "ready";
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
        {isReady ? (
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
        ) : (
          <Loader2 className="h-4 w-4 animate-spin text-slate-400" />
        )}
        {label}
      </div>
      <p className="mt-2 text-lg font-semibold text-slate-900">{value}</p>
    </div>
  );
}

