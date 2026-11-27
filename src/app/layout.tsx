import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { SITE_METADATA } from "@/constants/common";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ScrollAnimationProvider } from "@/components/layout/ScrollAnimationProvider";
import { WhatsAppFloat } from "@/components/ui/WhatsAppFloat";
import { AuthModalProvider } from "@/features/auth";

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
};

interface RootLayoutProps {
  children: ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-slate-900 antialiased overflow-x-hidden">
        <ScrollAnimationProvider>
          <AuthModalProvider>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <WhatsAppFloat />
          </AuthModalProvider>
        </ScrollAnimationProvider>
      </body>
    </html>
  );
}
