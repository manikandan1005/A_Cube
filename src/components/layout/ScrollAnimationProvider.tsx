"use client";

import type { ReactNode } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface ScrollAnimationProviderProps {
  children: ReactNode;
}

export function ScrollAnimationProvider({
  children,
}: ScrollAnimationProviderProps) {
  useScrollAnimation();
  return <>{children}</>;
}
