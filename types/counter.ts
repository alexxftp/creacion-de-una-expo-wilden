// Interfaces TypeScript para la app del contador

export interface CounterDisplayProps {
  value: number;
}

export interface FabButtonProps {
  label: string;
  onPress: () => void;
  onLongPress?: () => void;
  variant?: "primary" | "accent" | "destructive" | "warning";
  size?: "sm" | "md" | "lg";
}

export interface PersonalInfo {
  nombre: string;
  programa: string;
  foto: string;
  mensaje: string;
}

export interface TabItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}
