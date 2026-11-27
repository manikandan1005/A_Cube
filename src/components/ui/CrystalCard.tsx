import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CrystalCardProps {
  children: ReactNode;
  className?: string;
}

export function CrystalCard({ children, className }: CrystalCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-white/25 bg-white/10 shadow-2xl backdrop-blur-md",
        className
      )}
    >
      {children}
    </div>
  );
}
