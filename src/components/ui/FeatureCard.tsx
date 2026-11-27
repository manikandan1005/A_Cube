import {
  Cake,
  Clock,
  Heart,
  Shield,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import type { FeatureItem, ServiceIconName } from "@/types";

interface FeatureCardProps {
  feature: FeatureItem;
  className?: string;
}

const ICON_MAP: Record<ServiceIconName, typeof Cake> = {
  cake: Cake,
  truck: Truck,
  clock: Clock,
  heart: Heart,
  shield: Shield,
  shieldCheck: ShieldCheck,
};

export function FeatureCard({ feature, className }: FeatureCardProps) {
  const Icon = ICON_MAP[feature.icon];

  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-6 shadow-lg border border-slate-200 border-l-4 border-l-[#f1062d] hover-lift",
        className
      )}
    >
      <div className="flex items-start gap-4">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f1062d] text-white">
          <Icon className="h-5 w-5" />
        </div>
        <div className="space-y-1.5">
          {feature.badge ? (
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#f1062d]">
              {feature.badge}
            </span>
          ) : null}
          <h3 className="text-lg font-bold text-slate-900">{feature.title}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">
            {feature.description}
          </p>
        </div>
      </div>
    </div>
  );
}
