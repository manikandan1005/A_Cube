import {
  CATEGORIES_DATA,
  CATEGORIES_SECTION_CONTENT,
} from "@/constants/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ModuleCard } from "@/components/ui/ModuleCard";

export function ModulesSection() {
  const [iceCake, donut, iceCream, brownie, cupCake] = CATEGORIES_DATA;

  return (
    <section
      id="categories"
      className="overflow-hidden bg-white py-12 sm:py-16 lg:py-24"
    >
      <Container size="xl">
        <SectionHeading
          badge={CATEGORIES_SECTION_CONTENT.badge}
          title={
            <>
              <span className="text-[#f1062d]">
                {CATEGORIES_SECTION_CONTENT.titlePrefix}
              </span>{" "}
              {CATEGORIES_SECTION_CONTENT.titleHighlight}
            </>
          }
          description={CATEGORIES_SECTION_CONTENT.description}
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="flex flex-col gap-6">
            <ModuleCard module={iceCake} />
            <ModuleCard module={donut} />
          </div>

          <div className="flex flex-col">
            <ModuleCard module={iceCream} featured className="h-full" />
          </div>

          <div className="flex flex-col gap-6">
            <ModuleCard module={brownie} />
            <ModuleCard module={cupCake} />
          </div>
        </div>
      </Container>
    </section>
  );
}
