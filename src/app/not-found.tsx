import { NOT_FOUND_CONTENT } from "@/constants/common";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-black py-24">
      <Container size="sm" className="text-center">
        <SectionHeading
          badge={NOT_FOUND_CONTENT.badge}
          title={NOT_FOUND_CONTENT.title}
          description={NOT_FOUND_CONTENT.description}
          tone="dark"
        />
        <Button href={NOT_FOUND_CONTENT.ctaHref} variant="primary" size="md">
          {NOT_FOUND_CONTENT.ctaLabel}
        </Button>
      </Container>
    </section>
  );
}
