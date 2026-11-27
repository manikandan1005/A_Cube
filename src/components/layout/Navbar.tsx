"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { BRAND_INFO } from "@/constants/common";
import { NAV_CTA, NAV_ITEMS } from "@/constants/navigation";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { useAuthModal } from "@/features/auth";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { openAuthModal } = useAuthModal();

  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-slate-800 glass-panel-dark">
      <Container size="xl">
        <nav className="flex h-16 sm:h-20 items-center justify-between gap-4">
          <Link
            href="/"
            className="flex items-center gap-2.5 py-1 text-2xl sm:text-3xl font-extrabold tracking-tight"
          >
            <img
              src={BRAND_INFO.logoSrc}
              alt={BRAND_INFO.logoAlt}
              className="h-10 w-10 sm:h-11 sm:w-11 object-contain"
            />
            <span className="text-white">
              {BRAND_INFO.base}
              <sup className="ml-0.5 text-sm sm:text-base font-extrabold text-[#f1062d]">
                {BRAND_INFO.exponent}
              </sup>
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-6 lg:gap-8 text-base lg:text-lg">
            {NAV_ITEMS.map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className="px-2 py-2 font-medium text-white transition hover:text-[#f1062d] border-b-2 border-transparent hover:border-[#f1062d]"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button
              variant="primary"
              size="sm"
              fullWidthOnMobile={false}
              onClick={openAuthModal}
            >
              {NAV_CTA.label}
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? NAV_CTA.closeMenuAria : NAV_CTA.openMenuAria}
            className="flex h-11 w-11 items-center justify-center rounded-full text-[#f1062d] transition hover:bg-slate-900 md:hidden cursor-pointer"
          >
            {isOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </nav>
      </Container>

      <MobileMenu
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onOpenAuth={openAuthModal}
      />
    </header>
  );
}
