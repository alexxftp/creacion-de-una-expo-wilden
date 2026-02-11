"use client";

import { useState } from "react";
import { Hash, UserCircle } from "lucide-react";
import { CounterScreen } from "@/components/counter-screen";
import { ProfileScreen } from "@/components/profile-screen";

const tabs = [
  { id: "counter", label: "Contador", icon: Hash },
  { id: "profile", label: "Perfil", icon: UserCircle },
] as const;

type TabId = (typeof tabs)[number]["id"];

export function TabLayout() {
  const [activeTab, setActiveTab] = useState<TabId>("counter");

  return (
    <div className="flex h-[100dvh] w-full flex-col bg-[hsl(var(--background))]">
      {/* Header / Status Bar */}
      <header className="flex shrink-0 items-center justify-center bg-[hsl(var(--card))] px-6 pb-3 pt-4 shadow-sm">
        <h1 className="text-lg font-bold tracking-tight text-[hsl(var(--foreground))]">
          {activeTab === "counter" ? "Contador App" : "Mi Perfil"}
        </h1>
      </header>

      {/* Screen Content */}
      <main className="flex flex-1 flex-col overflow-hidden pt-6">
        {activeTab === "counter" ? <CounterScreen /> : <ProfileScreen />}
      </main>

      {/* Bottom Tab Bar */}
      <nav
        className="flex shrink-0 items-center justify-around border-t border-[hsl(var(--border))] bg-[hsl(var(--tab-bar))] px-2 pb-6 pt-2"
        role="tablist"
        aria-label="Navegacion principal"
      >
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              role="tab"
              aria-selected={isActive}
              aria-label={tab.label}
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-col items-center gap-1 rounded-xl px-6 py-2 transition-all duration-200 ${
                isActive
                  ? "text-[hsl(var(--tab-bar-active))]"
                  : "text-[hsl(var(--tab-bar-foreground))] hover:text-[hsl(var(--foreground))]"
              }`}
            >
              <Icon
                className={`h-6 w-6 transition-transform duration-200 ${isActive ? "scale-110" : ""}`}
                strokeWidth={isActive ? 2.5 : 1.5}
              />
              <span
                className={`text-xs transition-all ${isActive ? "font-bold" : "font-medium"}`}
              >
                {tab.label}
              </span>
              {isActive && (
                <span className="mt-0.5 h-1 w-1 rounded-full bg-[hsl(var(--tab-bar-active))]" />
              )}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
