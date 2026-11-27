import { cn } from "@/lib/utils";
import type { CategoryItem } from "@/types";
import { CATEGORIES_SECTION_CONTENT } from "@/constants/home";

interface ModuleCardProps {
  module: CategoryItem;
  featured?: boolean;
  className?: string;
}

export function ModuleCard({
  module,
  featured = false,
  className,
}: ModuleCardProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl p-6 shadow-xl hover-lift flex flex-col justify-between",
        featured ? "min-h-[260px] md:min-h-full" : "min-h-[190px]",
        module.bgColor,
        className
      )}
    >
      <div className="relative z-10 space-y-2">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-amber-200 text-sm font-bold text-slate-900 shadow-md">
          {module.count}
        </span>
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-900/80">
          {CATEGORIES_SECTION_CONTENT.countLabel}
        </p>
        <h3 className={cn("text-2xl font-bold", module.textColor)}>
          {module.name}
        </h3>
      </div>

      <img
        src={module.image}
        alt={module.name}
        className={cn(
          "pointer-events-none absolute object-contain opacity-95",
          featured
            ? "-right-4 bottom-0 h-44 w-44 md:h-64 md:w-64"
            : "-right-2 -bottom-4 h-36 w-36 sm:h-40 sm:w-40"
        )}
      />
    </div>
  );
}
