"use client";

import type { CounterDisplayProps } from "@/types/counter";

function getCounterColor(value: number): string {
  if (value > 20) return "text-[hsl(var(--destructive))]";
  if (value > 10) return "text-[hsl(var(--warning))]";
  if (value === 0) return "text-[hsl(var(--muted-foreground))]";
  return "text-[hsl(var(--primary))]";
}

function getCounterGlow(value: number): string {
  if (value > 20) return "drop-shadow-[0_0_30px_hsl(var(--destructive)/0.3)]";
  if (value > 10) return "drop-shadow-[0_0_30px_hsl(var(--warning)/0.3)]";
  return "";
}

export function CounterDisplay({ value }: CounterDisplayProps) {
  return (
    <div className="flex flex-col items-center gap-2">
      <p className="text-sm font-medium uppercase tracking-widest text-[hsl(var(--muted-foreground))]">
        Contador
      </p>
      <span
        className={`text-[8rem] font-bold leading-none tabular-nums transition-all duration-300 ${getCounterColor(value)} ${getCounterGlow(value)}`}
      >
        {value}
      </span>
      {value > 20 && (
        <span className="animate-pulse rounded-full bg-[hsl(var(--destructive)/0.1)] px-3 py-1 text-xs font-semibold text-[hsl(var(--destructive))]">
          {"Valor alto!"}
        </span>
      )}
    </div>
  );
}
