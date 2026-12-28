import React from "react";
import type { Metadata } from "next";
import { getCatalogWithStatus } from "@/lib/shopify/queries";
import { ShopClient } from "@/components/shop/ShopClient";
import { Badge } from "@/components/ui/Badge";
import { BookOpen, AlertTriangle } from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "All Books",
  description:
    "Browse the complete SahityaYatra catalog of Marathi classics, contemporary literature, and English titles.",
  alternates: {
    canonical: "/shop",
  },
};

export default async function ShopPage() {
  const catalog = await getCatalogWithStatus();
  const books = catalog.books;

  return (
    <div className="container-site py-8 sm:py-12 space-y-6">
      <div className="space-y-2 border-b border-[#DED0BC] pb-6">
        <div className="inline-flex items-center gap-2">
          <Badge variant="saffron" size="sm">
            <BookOpen className="w-3.5 h-3.5 mr-1" />
            Book Catalog
          </Badge>
        </div>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#2E2620]">
          All Books
        </h1>
        <p
          lang="mr"
          className="text-xs sm:text-sm text-[#5C4E42] max-w-2xl font-devanagari"
        >
          मराठी अभिजात साहित्यापासून आधुनिक विचारवंत लेखकांपर्यंत, निवडक
          पुस्तकांचे दालन.
        </p>
      </div>

      {catalog.status === "error" ? (
        <div
          role="alert"
          className="p-6 sm:p-8 rounded-2xl bg-[#FFF3E0] border border-[#E65100]/30 text-[#1F1A16] space-y-2 max-w-2xl mx-auto text-center"
        >
          <div className="w-10 h-10 rounded-full bg-[#E65100]/15 text-[#E65100] flex items-center justify-center mx-auto">
            <AlertTriangle className="w-5 h-5" />
          </div>
          <h2 className="text-base sm:text-lg font-bold">
            Could not connect to the Shopify store
          </h2>
          <p className="text-xs sm:text-sm text-[#54483E]">
            Please check your internet connection or server configuration and
            reload the page.
          </p>
        </div>
      ) : (
        <ShopClient initialBooks={books} />
      )}
    </div>
  );
}
