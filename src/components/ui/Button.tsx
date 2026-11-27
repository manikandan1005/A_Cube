import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "dark" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  fullWidthOnMobile?: boolean;
}

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#f1062d] text-white hover:bg-[#d10527] shadow-md hover:shadow-lg",
  dark: "bg-black text-white hover:bg-slate-800 hover:text-[#f1062d] shadow-md",
  outline:
    "border border-slate-200 dark:border-slate-800 bg-transparent text-slate-900 dark:text-white hover:border-[#f1062d] hover:text-[#f1062d]",
  ghost:
    "bg-transparent text-slate-900 dark:text-white hover:text-[#f1062d]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "min-h-[44px] px-4 py-2 text-sm",
  md: "min-h-[44px] px-6 py-2.5 text-base",
  lg: "min-h-[48px] px-8 py-3.5 text-base sm:text-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  href,
  fullWidthOnMobile = true,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-300 cursor-pointer",
    fullWidthOnMobile ? "w-full sm:w-auto" : "w-auto",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
}
