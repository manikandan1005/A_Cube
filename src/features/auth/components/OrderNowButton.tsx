"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { useAuthModal } from "../context/AuthModalContext";

interface OrderNowButtonProps {
  children: ReactNode;
  variant?: "primary" | "dark" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function OrderNowButton({
  children,
  variant = "dark",
  size = "sm",
  className,
}: OrderNowButtonProps) {
  const { openAuthModal } = useAuthModal();

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={openAuthModal}
      className={className}
    >
      {children}
    </Button>
  );
}
