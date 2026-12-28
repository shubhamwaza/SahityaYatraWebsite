"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import Link from "next/link";
import {
  getCookieConsent,
  setCookieConsent,
  subscribeCookieConsent,
  OPEN_PREFERENCES_EVENT,
  type CookiePreference,
} from "@/lib/consent";
import { Cookie, ShieldCheck, X } from "lucide-react";

function getPromptSnapshot(): boolean {
  return getCookieConsent() === null;
}

function getServerSnapshot(): boolean {
  return false;
}

export function CookieConsent() {
  const isInitialPrompt = useSyncExternalStore(
    subscribeCookieConsent,
    getPromptSnapshot,
    getServerSnapshot
  );
  const [isManualOpen, setIsManualOpen] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  useEffect(() => {
    const handleOpen = () => {
      setIsDismissed(false);
      setIsManualOpen(true);
    };

    window.addEventListener(OPEN_PREFERENCES_EVENT, handleOpen);
    return () => {
      window.removeEventListener(OPEN_PREFERENCES_EVENT, handleOpen);
    };
  }, []);

  const isOpen = !isDismissed && (isInitialPrompt || isManualOpen);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsDismissed(true);
        setIsManualOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  const handleChoice = (preference: CookiePreference) => {
    setCookieConsent(preference);
    setIsManualOpen(false);
    setIsDismissed(true);
  };

  const handleDismiss = () => {
    if (getCookieConsent() === null) {
      setCookieConsent("essential");
    }
    setIsDismissed(true);
    setIsManualOpen(false);
  };

  if (!isOpen) return null;

  return (
    <aside
      role="region"
      aria-label="We Respect Your Privacy"
      className="fixed bottom-0 inset-x-0 z-50 p-4 sm:p-6 bg-[#16120F]/95 backdrop-blur-md text-[#ECE3D4] border-t border-[#3D322A] shadow-2xl transition-all animate-in fade-in slide-in-from-bottom-4 duration-300"
    >
      <div className="container-site max-w-6xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5 max-w-3xl">
          <div className="p-2.5 rounded-xl bg-[#231D18] border border-white/10 text-[#F5A020] shrink-0 mt-0.5">
            <Cookie className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="text-sm sm:text-base font-bold text-white tracking-wide">
                We Respect Your Privacy
              </h3>
              <span className="inline-flex items-center gap-1 text-[11px] text-[#A89887] bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                <ShieldCheck className="w-3 h-3 text-[#4CAF50]" />
                DPDP 2023 Compliant
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#DED0BC]/85 leading-relaxed">
              We use essential cookies to maintain your shopping cart and secure checkout. We do not use third-party tracking pixels or sell your data.{" "}
              <Link
                href="/policies/cookies"
                className="text-[#F5A020] hover:text-[#E8850A] underline underline-offset-2 font-medium"
              >
                Cookie Policy
              </Link>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto shrink-0 justify-end pt-2 md:pt-0">
          <button
            type="button"
            onClick={() => handleChoice("essential")}
            className="px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-[#231D18] text-[#ECE3D4] hover:bg-[#322A23] border border-white/15 transition-colors cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A020]"
          >
            Essential Only
          </button>
          <button
            type="button"
            onClick={() => handleChoice("all")}
            className="px-5 py-2 rounded-xl text-xs sm:text-sm font-bold bg-[#E8850A] hover:bg-[#C96E00] text-white shadow-md transition-all active:scale-95 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A020]"
          >
            Accept All
          </button>
          <button
            type="button"
            onClick={handleDismiss}
            aria-label="Dismiss banner"
            className="p-2 rounded-lg text-[#A89887] hover:text-white hover:bg-white/5 transition-colors ml-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A020]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </aside>
  );
}
