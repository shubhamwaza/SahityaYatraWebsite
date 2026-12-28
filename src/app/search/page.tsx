import React, { Suspense } from "react";
import type { Metadata } from "next";
import { SearchClient } from "@/components/search/SearchClient";
import { Badge } from "@/components/ui/Badge";
import { getBooks } from "@/lib/shopify/queries";
import { Search } from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Search Books",
  description:
    "Search Marathi and English books by title, author, publisher, or ISBN at SahityaYatra.",
  alternates: {
    canonical: "/search",
  },
};

export default async function SearchPage() {
  const books = await getBooks();

  return (
    <div className="container-site py-8 sm:py-12 space-y-6">
      <div className="text-center space-y-2 max-w-xl mx-auto pb-4">
        <Badge variant="saffron" size="sm">
          <Search className="w-3.5 h-3.5 mr-1" />
          Search Catalog
        </Badge>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#2E2620]">
          Find Your Next Book
        </h1>
        <p className="text-xs sm:text-sm text-[#5C4E42]">
          Search directly by book title, author, publisher, or ISBN across our
          Marathi and English catalog.
        </p>
      </div>

      <Suspense
        fallback={
          <div className="py-12 text-center text-sm text-[#8C7B6E]">
            Loading catalog search…
          </div>
        }
      >
        <SearchClient initialBooks={books} />
      </Suspense>
    </div>
  );
}
