"use client";

import React, { useEffect } from "react";
import Link from "next/link";
import { RotateCcw, Home, AlertTriangle } from "lucide-react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Route error boundary triggered:", error);
  }, [error]);

  return (
    <div className="min-h-[65vh] flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="max-w-md w-full p-8 rounded-3xl bg-white border border-[#DED0BC] shadow-sm space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#FFF3E0] text-[#E65100] flex items-center justify-center mx-auto">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <h1 className="text-xl sm:text-2xl font-bold text-[#1F1A16]">
          Something went wrong
        </h1>
        <p className="text-xs sm:text-sm text-[#54483E] leading-relaxed">
          Please try again or return to the homepage if the problem continues.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#E8850A] hover:bg-[#C06B00] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F8F4EC] hover:bg-[#EFE7D8] border border-[#DED0BC] text-[#1F1A16] text-xs sm:text-sm font-semibold transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Go to Home</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
