"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Lock, Mail, User } from "lucide-react";
import { AUTH_CONTENT } from "@/constants/auth";
import { Container } from "@/components/ui/Container";
import { CrystalCard } from "@/components/ui/CrystalCard";
import { Button } from "@/components/ui/Button";

export function Register() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError(AUTH_CONTENT.register.passwordMismatchError);
      setSubmitted(false);
      return;
    }
    setError("");
    setSubmitted(true);
    setUsername("");
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-gradient-to-b from-[#2e0b5c] via-[#6b21a8] to-[#1e1b4b] px-4 py-24">
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-fuchsia-500/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-indigo-500/30 blur-3xl" />

      <Container size="sm" className="relative z-10 flex justify-center">
        <CrystalCard className="w-full max-w-md p-6 text-white sm:p-8">
          <h1 className="mb-6 text-center text-3xl font-extrabold tracking-tight">
            {AUTH_CONTENT.register.title}
          </h1>

          {error ? (
            <p className="mb-4 rounded-xl border border-red-300/40 bg-red-500/20 px-4 py-2.5 text-center text-sm font-medium text-red-100">
              {error}
            </p>
          ) : null}

          {submitted ? (
            <p className="mb-4 rounded-xl border border-emerald-300/30 bg-emerald-500/20 px-4 py-2.5 text-center text-sm font-medium text-emerald-100">
              {AUTH_CONTENT.register.successMessage}
            </p>
          ) : null}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder={AUTH_CONTENT.register.usernamePlaceholder}
                className="min-h-[46px] w-full rounded-full border border-white/30 bg-white/10 py-2.5 pl-5 pr-11 text-sm text-white placeholder-white/80 outline-none transition focus:border-white"
              />
              <User className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/90" />
            </div>

            <div className="relative">
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={AUTH_CONTENT.register.emailPlaceholder}
                className="min-h-[46px] w-full rounded-full border border-white/30 bg-white/10 py-2.5 pl-5 pr-11 text-sm text-white placeholder-white/80 outline-none transition focus:border-white"
              />
              <Mail className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/90" />
            </div>

            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={AUTH_CONTENT.register.passwordPlaceholder}
                className="min-h-[46px] w-full rounded-full border border-white/30 bg-white/10 py-2.5 pl-5 pr-11 text-sm text-white placeholder-white/80 outline-none transition focus:border-white"
              />
              <Lock className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/90" />
            </div>

            <div className="relative">
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={AUTH_CONTENT.register.confirmPasswordPlaceholder}
                className="min-h-[46px] w-full rounded-full border border-white/30 bg-white/10 py-2.5 pl-5 pr-11 text-sm text-white placeholder-white/80 outline-none transition focus:border-white"
              />
              <Lock className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-white/90" />
            </div>

            <Button
              type="submit"
              variant="ghost"
              size="md"
              fullWidthOnMobile
              className="w-full sm:w-full bg-white text-slate-900 hover:bg-white/90 hover:text-slate-900 shadow-lg"
            >
              {AUTH_CONTENT.register.submitLabel}
            </Button>
          </form>

          <p className="mt-6 text-center text-sm text-white/90">
            {AUTH_CONTENT.register.switchPrompt}{" "}
            <Link
              href={AUTH_CONTENT.register.switchHref}
              className="font-bold text-white hover:underline"
            >
              {AUTH_CONTENT.register.switchLinkLabel}
            </Link>
          </p>
        </CrystalCard>
      </Container>
    </section>
  );
}
