import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  badge?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}

export function SectionHeading({
  badge,
  title,
  description,
  align = "center",
  tone = "light",
  className,
}: SectionHeadingProps) {
  const isCenter = align === "center";
  const titleColor = tone === "dark" ? "text-white" : "text-slate-900";
  const descColor = tone === "dark" ? "text-slate-300" : "text-slate-600";

  return (
    <div
      className={cn(
        "mb-10 sm:mb-12 space-y-3",
        isCenter ? "text-center mx-auto max-w-2xl" : "text-left",
        className
      )}
    >
      {badge ? (
        <span className="inline-block rounded-full bg-[#f1062d]/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#f1062d]">
          {badge}
        </span>
      ) : null}
      <h2
        className={cn(
          "text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight",
          titleColor
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("text-sm sm:text-base leading-relaxed", descColor)}>
          {description}
        </p>
      ) : null}
    </div>
  );
}
