"use client";

import Image from "next/image";
import type { PersonalInfo } from "@/types/counter";
import { Code, GraduationCap, Sparkles, User } from "lucide-react";

const info: PersonalInfo = {
  nombre: "Sebastian Muñoz Velez",
  programa: "Tecnologia en Desarrollo de Software",
  foto: "/avatar.jpg",
  mensaje:
    "Apasionado por la tecnologia y el desarrollo movil. Construyendo el futuro, una linea de codigo a la vez.",
};

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-4 rounded-2xl bg-[hsl(var(--card))] p-4 shadow-sm">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[hsl(var(--primary)/0.1)]">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-xs font-medium uppercase tracking-wider text-[hsl(var(--muted-foreground))]">
          {label}
        </span>
        <span className="text-sm font-semibold text-[hsl(var(--foreground))]">
          {value}
        </span>
      </div>
    </div>
  );
}

export function ProfileScreen() {
  return (
    <div className="flex flex-1 flex-col items-center gap-6 overflow-y-auto px-6 pb-8 pt-4">
      {/* Avatar */}
      <div className="relative">
        <div className="h-28 w-28 overflow-hidden rounded-full border-4 border-[hsl(var(--primary))] shadow-lg">
          <Image
            src={info.foto}
            alt={`Foto de ${info.nombre}`}
            width={112}
            height={112}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="absolute -bottom-1 -right-1 flex h-8 w-8 items-center justify-center rounded-full bg-[hsl(var(--accent))] shadow-md">
          <Sparkles className="h-4 w-4 text-[hsl(var(--accent-foreground))]" />
        </div>
      </div>

      {/* Name */}
      <div className="text-center">
        <h2 className="text-xl font-bold text-[hsl(var(--foreground))]">
          {info.nombre}
        </h2>
        <p className="text-sm text-[hsl(var(--muted-foreground))]">
          Aprendiz SENA
        </p>
      </div>

      {/* Info Cards */}
      <div className="flex w-full max-w-sm flex-col gap-3">
        <InfoRow
          icon={
            <User className="h-5 w-5 text-[hsl(var(--primary))]" />
          }
          label="Nombre"
          value={info.nombre}
        />
        <InfoRow
          icon={
            <GraduationCap className="h-5 w-5 text-[hsl(var(--primary))]" />
          }
          label="Programa"
          value={info.programa}
        />
        <InfoRow
          icon={
            <Code className="h-5 w-5 text-[hsl(var(--primary))]" />
          }
          label="Tecnologias"
          value="React Native, TypeScript, Expo"
        />
      </div>

      {/* Creative Message */}
      <div className="w-full max-w-sm rounded-2xl bg-[hsl(var(--primary)/0.05)] p-5">
        <div className="mb-2 flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[hsl(var(--primary))]" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[hsl(var(--primary))]">
            Mensaje
          </span>
        </div>
        <p className="text-pretty text-sm leading-relaxed text-[hsl(var(--foreground)/0.8)]">
          {info.mensaje}
        </p>
      </div>
    </div>
  );
}
