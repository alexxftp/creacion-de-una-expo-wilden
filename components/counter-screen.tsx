"use client";

import { useState } from "react";
import { CounterDisplay } from "@/components/counter-display";
import { FabButton } from "@/components/fab-button";

export function CounterScreen() {
  const [count, setCount] = useState<number>(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => Math.max(0, prev - 1));
  const reset = () => setCount(0);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-10 px-6 pb-6">
      {/* Counter Display Component */}
      <CounterDisplay value={count} />

      {/* FAB Buttons */}
      <div className="flex items-center gap-5">
        <FabButton
          label="-1"
          onPress={decrement}
          variant="warning"
          size="md"
        />
        <FabButton
          label="+1"
          onPress={increment}
          onLongPress={reset}
          variant="primary"
          size="lg"
        />
        <FabButton
          label="-1"
          onPress={decrement}
          variant="warning"
          size="md"
        />
      </div>

      {/* Reset button */}
      <button
        onClick={reset}
        className="rounded-full border-2 border-[hsl(var(--border))] bg-[hsl(var(--card))] px-8 py-3 text-sm font-semibold text-[hsl(var(--foreground))] shadow-sm transition-all hover:bg-[hsl(var(--secondary))] active:scale-95"
      >
        Reset
      </button>

      {/* Hint */}
      <p className="max-w-xs text-center text-xs text-[hsl(var(--muted-foreground))]">
        {"Toca +1 para incrementar. Manten presionado +1 para resetear a 0."}
      </p>
    </div>
  );
}
