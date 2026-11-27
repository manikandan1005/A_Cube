"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import { Lock, Mail, User, X } from "lucide-react";
import { AUTH_CONTENT } from "@/constants/auth";
import { CrystalCard } from "@/components/ui/CrystalCard";
import { Button } from "@/components/ui/Button";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AuthModal({ isOpen, onClose }: AuthModalProps) {
  const [mode, setMode] = useState<"login" | "register">("login");
  const [identifier, setIdentifier] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) {
    return null;
  }

  const switchMode = (nextMode: "login" | "register") => {
    setMode(nextMode);
    setError("");
    setMessage("");
  };

  const handleLoginSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Login failed.");
        return;
      }
      setMessage(AUTH_CONTENT.login.successMessage);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (password !== confirmPassword) {
      setError(AUTH_CONTENT.register.passwordMismatchError);
      setMessage("");
      return;
    }

    setError("");
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, identifier: email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Registration failed.");
        return;
      }
      setMessage(AUTH_CONTENT.register.successMessage);
      setUsername("");
      setEmail("");
      setPassword("");
      setConfirmPassword("");
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md"
      >
        <CrystalCard className="relative w-full border-white/40 bg-white/25 p-6 text-white shadow-2xl sm:p-10">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-white/90 transition hover:bg-white/15 hover:text-white cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {mode === "login" ? (
            <>
              <h2 className="mb-8 text-center text-3xl font-light tracking-wide text-white sm:text-4xl">
                {AUTH_CONTENT.login.title}
              </h2>

              {error ? (
                <p className="mb-4 rounded-lg border border-red-300/40 bg-red-500/20 px-4 py-2.5 text-center text-sm font-medium text-red-100">
                  {error}
                </p>
              ) : null}

              {message ? (
                <p className="mb-5 rounded-lg border border-emerald-300/30 bg-emerald-500/20 px-4 py-2.5 text-center text-sm font-medium text-emerald-100">
                  {message}
                </p>
              ) : null}

              <form onSubmit={handleLoginSubmit} className="space-y-6">
                <div className="flex items-center border-b border-white/50 pb-2 focus-within:border-white">
                  <Mail className="mr-3 h-5 w-5 shrink-0 text-white" />
                  <input
                    type="text"
                    required
                    value={identifier}
                    onChange={(e) => setIdentifier(e.target.value)}
                    placeholder={AUTH_CONTENT.login.identifierPlaceholder}
                    className="min-h-[40px] w-full bg-transparent text-sm text-white placeholder-white/75 outline-none sm:text-base"
                  />
                </div>

                <div className="flex items-center border-b border-white/50 pb-2 focus-within:border-white">
                  <Lock className="mr-3 h-5 w-5 shrink-0 text-white" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={AUTH_CONTENT.login.passwordPlaceholder}
                    className="min-h-[40px] w-full bg-transparent text-sm text-white placeholder-white/75 outline-none sm:text-base"
                  />
                </div>

                <div className="flex items-center justify-between text-xs text-white/85 sm:text-sm">
                  <button
                    type="button"
                    onClick={() => switchMode("register")}
                    className="font-semibold text-white transition hover:underline cursor-pointer"
                  >
                    {AUTH_CONTENT.login.registerLabel}
                  </button>

                  <Link
                    href="/contact"
                    onClick={onClose}
                    className="italic transition hover:text-white hover:underline"
                  >
                    {AUTH_CONTENT.login.forgotPasswordLabel}
                  </Link>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  variant="dark"
                  size="md"
                  fullWidthOnMobile
                  className="w-full sm:w-full rounded-none bg-[#0a1d37] py-3.5 text-sm font-semibold uppercase tracking-widest text-white hover:bg-[#132f57] hover:text-white disabled:opacity-60"
                >
                  {AUTH_CONTENT.login.submitLabel}
                </Button>
              </form>
            </>
          ) : (
            <>
              <h2 className="mb-8 text-center text-3xl font-light tracking-wide text-white sm:text-4xl">
                {AUTH_CONTENT.register.title}
              </h2>

              {error ? (
                <p className="mb-4 rounded-lg border border-red-300/40 bg-red-500/20 px-4 py-2.5 text-center text-sm font-medium text-red-100">
                  {error}
                </p>
              ) : null}

              {message ? (
                <p className="mb-4 rounded-lg border border-emerald-300/30 bg-emerald-500/20 px-4 py-2.5 text-center text-sm font-medium text-emerald-100">
                  {message}
                </p>
              ) : null}

              <form onSubmit={handleRegisterSubmit} className="space-y-5">
                <div className="flex items-center border-b border-white/50 pb-2 focus-within:border-white">
                  <User className="mr-3 h-5 w-5 shrink-0 text-white" />
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder={AUTH_CONTENT.register.usernamePlaceholder}
                    className="min-h-[40px] w-full bg-transparent text-sm text-white placeholder-white/75 outline-none sm:text-base"
                  />
                </div>

                <div className="flex items-center border-b border-white/50 pb-2 focus-within:border-white">
                  <Mail className="mr-3 h-5 w-5 shrink-0 text-white" />
                  <input
                    type="text"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={AUTH_CONTENT.register.emailPlaceholder}
                    className="min-h-[40px] w-full bg-transparent text-sm text-white placeholder-white/75 outline-none sm:text-base"
                  />
                </div>

                <div className="flex items-center border-b border-white/50 pb-2 focus-within:border-white">
                  <Lock className="mr-3 h-5 w-5 shrink-0 text-white" />
                  <input
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder={AUTH_CONTENT.register.passwordPlaceholder}
                    className="min-h-[40px] w-full bg-transparent text-sm text-white placeholder-white/75 outline-none sm:text-base"
                  />
                </div>

                <div className="flex items-center border-b border-white/50 pb-2 focus-within:border-white">
                  <Lock className="mr-3 h-5 w-5 shrink-0 text-white" />
                  <input
                    type="password"
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder={
                      AUTH_CONTENT.register.confirmPasswordPlaceholder
                    }
                    className="min-h-[40px] w-full bg-transparent text-sm text-white placeholder-white/75 outline-none sm:text-base"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  variant="dark"
                  size="md"
                  fullWidthOnMobile
                  className="w-full sm:w-full rounded-none bg-[#0a1d37] py-3.5 text-sm font-semibold uppercase tracking-widest text-white hover:bg-[#132f57] hover:text-white disabled:opacity-60"
                >
                  {AUTH_CONTENT.register.submitLabel}
                </Button>
              </form>

              <p className="mt-5 text-center text-sm text-white/85">
                {AUTH_CONTENT.register.switchPrompt}{" "}
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="font-bold text-white hover:underline cursor-pointer"
                >
                  {AUTH_CONTENT.register.switchLinkLabel}
                </button>
              </p>
            </>
          )}
        </CrystalCard>
      </div>
    </div>
  );
}
