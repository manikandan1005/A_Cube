"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Lock, Mail } from "lucide-react";
import { AUTH_CONTENT } from "@/constants/auth";
import { Container } from "@/components/ui/Container";
import { CrystalCard } from "@/components/ui/CrystalCard";
import { Button } from "@/components/ui/Button";

export function Login() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    void identifier;
    void password;
    setSubmitted(true);
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[#9bb0e8] via-[#b8c6eb] to-[#d9bfd8] px-4 py-24">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-indigo-400/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-pink-300/40 blur-3xl" />

      <Container size="sm" className="relative z-10 flex justify-center">
        <CrystalCard className="w-full max-w-md border-white/40 bg-white/20 p-6 text-slate-900 sm:p-10">
          <h1 className="mb-8 text-center text-3xl font-light tracking-wide text-[#0a1d37] sm:text-4xl">
            {AUTH_CONTENT.login.title}
          </h1>

          {submitted ? (
            <p className="mb-5 rounded-lg border border-emerald-600/20 bg-emerald-500/15 px-4 py-2.5 text-center text-sm font-medium text-emerald-900">
              {AUTH_CONTENT.login.successMessage}
            </p>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="relative flex items-center border-b border-[#0a1d37]/50 pb-2 focus-within:border-[#0a1d37]">
              <Mail className="mr-3 h-5 w-5 shrink-0 text-[#0a1d37]" />
              <input
                type="text"
                required
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder={AUTH_CONTENT.login.identifierPlaceholder}
                className="min-h-[40px] w-full bg-transparent text-sm text-[#0a1d37] placeholder-[#0a1d37]/60 outline-none sm:text-base"
              />
            </div>

            <div className="relative flex items-center border-b border-[#0a1d37]/50 pb-2 focus-within:border-[#0a1d37]">
              <Lock className="mr-3 h-5 w-5 shrink-0 text-[#0a1d37]" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={AUTH_CONTENT.login.passwordPlaceholder}
                className="min-h-[40px] w-full bg-transparent text-sm text-[#0a1d37] placeholder-[#0a1d37]/60 outline-none sm:text-base"
              />
            </div>

            <div className="flex items-center justify-between text-xs sm:text-sm text-[#0a1d37]/80">
              <Link
                href={AUTH_CONTENT.login.registerHref}
                className="font-semibold text-[#0a1d37] transition hover:underline"
              >
                {AUTH_CONTENT.login.registerLabel}
              </Link>

              <Link
                href="/contact"
                className="italic transition hover:text-[#0a1d37] hover:underline"
              >
                {AUTH_CONTENT.login.forgotPasswordLabel}
              </Link>
            </div>

            <Button
              type="submit"
              variant="dark"
              size="md"
              fullWidthOnMobile
              className="w-full sm:w-full rounded-none bg-[#0a1d37] py-3.5 text-sm font-semibold uppercase tracking-widest text-white hover:bg-[#132f57] hover:text-white"
            >
              {AUTH_CONTENT.login.submitLabel}
            </Button>
          </form>
        </CrystalCard>
      </Container>
    </section>
  );
}
