import {
  SERVICE_FEATURES,
  SERVICE_SECTION_CONTENT,
} from "@/constants/features";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FeatureCard } from "@/components/ui/FeatureCard";

export function FeaturesSection() {
  const leftFeatures = SERVICE_FEATURES.slice(0, 3);
  const rightFeatures = SERVICE_FEATURES.slice(3);

  return (
    <section
      id="service"
      className="overflow-hidden bg-slate-50 py-12 sm:py-16 lg:py-24"
    >
      <Container size="xl">
        <SectionHeading
          badge={SERVICE_SECTION_CONTENT.badge}
          title={
            <>
              <span className="text-[#f1062d]">
                {SERVICE_SECTION_CONTENT.titlePrefix}
              </span>{" "}
              {SERVICE_SECTION_CONTENT.titleHighlight}{" "}
              {SERVICE_SECTION_CONTENT.titleSuffix}
            </>
          }
          description={SERVICE_SECTION_CONTENT.description}
        />

        <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-3">
          <div className="order-2 space-y-6 md:order-1">
            {leftFeatures.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>

          <div className="order-1 flex items-center justify-center md:order-2">
            <img
              src={SERVICE_SECTION_CONTENT.centerImageSrc}
              alt={SERVICE_SECTION_CONTENT.centerImageAlt}
              className="h-48 w-48 rounded-full bg-black object-contain shadow-2xl sm:h-64 sm:w-64 lg:h-72 lg:w-72"
            />
          </div>

          <div className="order-3 space-y-6">
            {rightFeatures.map((feature) => (
              <FeatureCard key={feature.id} feature={feature} />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
