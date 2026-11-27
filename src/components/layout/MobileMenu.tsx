"use client";

import Link from "next/link";
import { NAV_CTA, NAV_ITEMS } from "@/constants/navigation";
import { Button } from "@/components/ui/Button";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenAuth: () => void;
}

export function MobileMenu({ isOpen, onClose, onOpenAuth }: MobileMenuProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div className="md:hidden border-t border-slate-800 bg-black/95 px-4 pb-6 pt-4">
      <ul className="flex flex-col space-y-2 text-center">
        {NAV_ITEMS.map((item) => (
          <li key={item.name}>
            <Link
              href={item.href}
              onClick={onClose}
              className="flex min-h-[44px] items-center justify-center rounded-full px-4 py-2 text-base font-medium text-white transition hover:bg-slate-900 hover:text-[#f1062d]"
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-4">
        <Button
          variant="primary"
          size="md"
          onClick={() => {
            onClose();
            onOpenAuth();
          }}
        >
          {NAV_CTA.label}
        </Button>
      </div>
    </div>
  );
}
