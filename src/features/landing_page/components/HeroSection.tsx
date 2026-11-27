import { HERO_CONTENT } from "@/constants/home";
import { Container } from "@/components/ui/Container";
import { OrderNowButton } from "@/features/auth";

export function HeroSection() {
  return (
    <section
      id="hero"
      className="flex min-h-screen items-center justify-center overflow-hidden bg-black pt-24 pb-12 sm:pt-28 sm:pb-16"
    >
      <Container size="xl">
        <div
          data-aos="zoom-in"
          data-aos-duration="1000"
          className="relative flex flex-col items-center justify-between gap-8 overflow-hidden rounded-3xl bg-[#f1062d] p-6 shadow-2xl sm:p-10 lg:flex-row lg:p-14"
        >
          <div className="w-full max-w-xl space-y-5 text-center text-white lg:text-left">
            <p
              data-aos="fade-down"
              data-aos-delay="200"
              className="text-xs font-semibold uppercase tracking-wider text-pink-100 sm:text-sm"
            >
              {HERO_CONTENT.badge}
            </p>

            <h1
              data-aos="fade-right"
              data-aos-delay="350"
              className="text-3xl font-extrabold leading-tight text-pink-100 sm:text-5xl lg:text-6xl"
            >
              {HERO_CONTENT.titlePrefix}{" "}
              <span className="text-black">{HERO_CONTENT.titleHighlight}</span>
            </h1>

            <p
              data-aos="fade-up"
              data-aos-delay="500"
              className="text-sm leading-relaxed text-white/95 sm:text-base lg:text-lg"
            >
              {HERO_CONTENT.description}
            </p>

            <div data-aos="fade-up" data-aos-delay="650" className="pt-2">
              <OrderNowButton variant="dark" size="lg">
                {HERO_CONTENT.ctaLabel}
              </OrderNowButton>
            </div>
          </div>

          <div
            data-aos="fade-left"
            data-aos-delay="450"
            className="flex w-full max-w-md items-center justify-center lg:max-w-lg"
          >
            <img
              src={HERO_CONTENT.imageSrc}
              alt={HERO_CONTENT.imageAlt}
              className="h-auto w-full max-w-xs object-contain drop-shadow-2xl sm:max-w-sm lg:max-w-md animate-float-slow"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}
