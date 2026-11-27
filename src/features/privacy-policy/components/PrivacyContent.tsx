import { PRIVACY_POLICY_CONTENT } from "@/constants/privacy-policy";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function PrivacyContent() {
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container size="md">
        <SectionHeading
          badge={PRIVACY_POLICY_CONTENT.badge}
          title={PRIVACY_POLICY_CONTENT.title}
          description={PRIVACY_POLICY_CONTENT.description}
        />

        <p className="mb-8 text-center text-xs font-semibold uppercase tracking-wider text-slate-500">
          {PRIVACY_POLICY_CONTENT.lastUpdated}
        </p>

        <div className="space-y-6">
          {PRIVACY_POLICY_CONTENT.sections.map((section) => (
            <article
              key={section.id}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-6 shadow-sm"
            >
              <h2 className="mb-2 text-xl font-bold text-slate-900">
                {section.heading}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {section.body}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
