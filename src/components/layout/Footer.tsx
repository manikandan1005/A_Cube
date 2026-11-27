import Link from "next/link";
import {
  Facebook,
  Github,
  Heart,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Youtube,
} from "lucide-react";
import {
  BRAND_INFO,
  FOOTER_CONTACT,
  FOOTER_LINKS,
  SOCIAL_LABELS,
  SOCIAL_LINKS,
} from "@/constants/common";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="bg-white text-slate-900 border-t border-slate-200 overflow-hidden">
      <Container size="xl" className="py-12 sm:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10 items-start">
          <div className="space-y-3 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <img
                src={BRAND_INFO.logoSrc}
                alt={BRAND_INFO.logoAlt}
                className="h-10 w-10 object-contain"
              />
              <span className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
                {BRAND_INFO.base}
                <sup className="ml-0.5 text-sm sm:text-base font-extrabold text-[#f1062d]">
                  {BRAND_INFO.exponent}
                </sup>
              </span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {BRAND_INFO.description}
            </p>
          </div>

          <div className="space-y-3 text-sm text-slate-700">
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Phone className="h-5 w-5 shrink-0 text-[#f1062d]" />
              <span>{FOOTER_CONTACT.phone}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <Mail className="h-5 w-5 shrink-0 text-[#f1062d]" />
              <span>{FOOTER_CONTACT.email}</span>
            </div>
            <div className="flex items-center justify-center md:justify-start gap-2.5">
              <MapPin className="h-5 w-5 shrink-0 text-[#f1062d]" />
              <span>{FOOTER_CONTACT.address}</span>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-end gap-4">
            <div className="flex items-center gap-3">
              <a
                href={SOCIAL_LINKS.insta}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={SOCIAL_LABELS.instagram}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-[#f1062d] transition hover:bg-[#f1062d] hover:text-white hover-lift"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.fbid}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={SOCIAL_LABELS.facebook}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-[#f1062d] transition hover:bg-[#f1062d] hover:text-white hover-lift"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href={SOCIAL_LINKS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={SOCIAL_LABELS.youtube}
                className="flex h-11 w-11 items-center justify-center rounded-full bg-black text-[#f1062d] transition hover:bg-[#f1062d] hover:text-white hover-lift"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
            <p className="text-sm font-semibold text-[#f1062d]">
              {BRAND_INFO.hoursBanner}
            </p>
          </div>
        </div>
      </Container>

      <div className="border-t border-slate-200 bg-slate-50">
        <Container size="xl" className="py-5">
          <div className="flex flex-col items-center justify-between gap-4 text-sm text-slate-600 md:flex-row">
            <p className="flex items-center gap-1.5">
              <span>{BRAND_INFO.copyright}</span>
              <Heart className="h-4 w-4 text-[#f1062d] fill-current" />
            </p>

            <div className="flex items-center gap-3">
              <Link
                href="/contact"
                aria-label={SOCIAL_LABELS.github}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-[#f1062d]"
              >
                <Github className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                aria-label={SOCIAL_LABELS.mail}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-white transition hover:bg-[#f1062d]"
              >
                <Mail className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                aria-label={SOCIAL_LABELS.linkedin}
                className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white transition hover:bg-blue-700"
              >
                <Linkedin className="h-4 w-4" />
              </Link>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
              {FOOTER_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-medium transition hover:text-[#f1062d]"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
