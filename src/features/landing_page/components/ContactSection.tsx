import { Clock, MapPin, Phone } from "lucide-react";
import {
  CONTACT_INFO_ITEMS,
  CONTACT_SECTION_CONTENT,
} from "@/constants/contact";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import type { ContactInfoItem } from "@/types";

const CONTACT_ICONS: Record<ContactInfoItem["icon"], typeof MapPin> = {
  mapPin: MapPin,
  phone: Phone,
  clock: Clock,
};

export function ContactSection() {
  return (
    <section
      id="contact"
      className="overflow-hidden bg-black py-12 sm:py-16 lg:py-24"
    >
      <Container size="lg">
        <div
          data-aos="zoom-in"
          className="rounded-3xl bg-[#f1062d] p-6 shadow-2xl sm:p-10 lg:p-12"
        >
          <SectionHeading
            badge={CONTACT_SECTION_CONTENT.badge}
            title={
              <span className="text-black">
                {CONTACT_SECTION_CONTENT.titlePrefix}{" "}
                <span className="text-white">
                  {CONTACT_SECTION_CONTENT.titleHighlight}
                </span>{" "}
                {CONTACT_SECTION_CONTENT.titleSuffix}
              </span>
            }
            description={CONTACT_SECTION_CONTENT.description}
            tone="dark"
            className="mb-8 sm:mb-10"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {CONTACT_INFO_ITEMS.map((item) => {
              const Icon = CONTACT_ICONS[item.icon];
              return (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white p-6 text-center shadow-lg hover-lift"
                >
                  <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-black text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mb-2 text-xl font-bold text-slate-900">
                    {item.title}
                  </h3>
                  <div className="space-y-1 text-sm text-slate-600">
                    {item.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex justify-center">
            <Button
              href={CONTACT_SECTION_CONTENT.ctaHref}
              variant="dark"
              size="lg"
            >
              {CONTACT_SECTION_CONTENT.ctaLabel}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
