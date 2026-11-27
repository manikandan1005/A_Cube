import { Cake, Heart, Star } from "lucide-react";
import { ABOUT_SECTION_CONTENT } from "@/constants/about";
import { Container } from "@/components/ui/Container";
import type { AboutHighlight } from "@/types";

const HIGHLIGHT_ICONS: Record<AboutHighlight["icon"], typeof Cake> = {
  cake: Cake,
  heart: Heart,
  star: Star,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="overflow-hidden bg-black py-12 sm:py-16 lg:py-24"
    >
      <Container size="xl">
        <div
          data-aos="zoom-in"
          className="flex flex-col items-center justify-between gap-10 overflow-hidden rounded-3xl bg-[#efa4b1] p-6 shadow-2xl sm:p-10 lg:flex-row lg:p-14"
        >
          <div className="w-full max-w-xl space-y-5 text-center lg:text-left">
            <span className="inline-block rounded-full bg-black/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-900">
              {ABOUT_SECTION_CONTENT.badge}
            </span>

            <h2 className="text-3xl font-extrabold text-slate-900 sm:text-4xl lg:text-5xl">
              {ABOUT_SECTION_CONTENT.titlePrefix}{" "}
              <span className="text-[#f1062d]">
                {ABOUT_SECTION_CONTENT.titleHighlight}
              </span>{" "}
              {ABOUT_SECTION_CONTENT.titleSuffix}
            </h2>

            <div className="space-y-4 text-sm font-medium leading-relaxed text-slate-900 sm:text-base">
              {ABOUT_SECTION_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2 lg:justify-start">
              {ABOUT_SECTION_CONTENT.highlights.map((item) => {
                const Icon = HIGHLIGHT_ICONS[item.icon];
                return (
                  <div
                    key={item.id}
                    className="flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm font-semibold text-slate-900 shadow-sm"
                  >
                    <Icon className="h-5 w-5 text-[#f1062d]" />
                    <span>{item.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid w-full max-w-lg grid-cols-2 gap-4 sm:gap-6">
            {ABOUT_SECTION_CONTENT.galleryImages.map((img) => (
              <div key={img.id} className={img.rotationClass}>
                <img
                  src={img.src}
                  alt={img.alt}
                  className="h-36 w-full rounded-2xl border-4 border-white object-cover shadow-lg transition duration-300 hover:scale-105 sm:h-48 lg:h-56"
                />
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
