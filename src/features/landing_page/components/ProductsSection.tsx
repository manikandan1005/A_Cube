import {
  PRODUCT_SECTION_CONTENT,
  PRODUCTS_DATA,
} from "@/constants/home";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { OrderNowButton } from "@/features/auth";

export function ProductsSection() {
  return (
    <section
      id="product"
      className="overflow-hidden bg-black py-12 sm:py-16 lg:py-24"
    >
      <Container size="xl">
        <SectionHeading
          badge={PRODUCT_SECTION_CONTENT.badge}
          tone="dark"
          title={
            <>
              {PRODUCT_SECTION_CONTENT.titlePrefix}{" "}
              <span className="text-[#f1062d]">
                {PRODUCT_SECTION_CONTENT.titleHighlight}
              </span>
            </>
          }
          description={PRODUCT_SECTION_CONTENT.description}
        />

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 sm:gap-8">
          {PRODUCTS_DATA.map((item, index) => (
            <div
              key={item.id}
              data-aos="fade-up"
              data-aos-delay={Math.min(index * 75, 400)}
              className="relative flex flex-col justify-between rounded-2xl bg-white p-6 text-center shadow-lg hover-lift"
            >
              <span className="self-start rounded-full bg-amber-300 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-900">
                {item.badge}
              </span>

              <img
                src={item.image}
                alt={item.name}
                className="mx-auto my-4 h-40 w-40 object-contain"
              />

              <div className="space-y-2">
                <h3 className="line-clamp-1 text-lg font-bold text-slate-900">
                  {item.name}
                </h3>
                <p className="line-clamp-2 text-sm text-slate-600">
                  {item.description}
                </p>
                <p className="pt-1 text-lg font-extrabold text-[#f1062d]">
                  {PRODUCT_SECTION_CONTENT.currencySymbol} {item.price}
                </p>
              </div>

              <div className="mt-5">
                <OrderNowButton variant="dark" size="sm">
                  {PRODUCT_SECTION_CONTENT.orderButtonLabel}
                </OrderNowButton>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
