import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { HeroBento } from "@/components/home/HeroBento";
import { CategoryStrip } from "@/components/home/CategoryStrip";
import { HeritagePavilion } from "@/components/home/HeritagePavilion";
import { BookCard } from "@/components/product/BookCard";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getCatalogWithStatus } from "@/lib/shopify/queries";
import {
  ArrowRight,
  BookOpen,
  Sparkles,
  AlertTriangle,
} from "lucide-react";

export const revalidate = 60;

export const metadata: Metadata = {
  title: {
    absolute: "SahityaYatra — साहित्ययात्रा | Marathi & English Bookstore",
  },
  description:
    "२५+ वर्षांचा ग्रंथप्रदर्शनाचा वारसा — निवडक मराठी व इंग्रजी पुस्तकांचे ऑनलाइन दालन.",
  alternates: {
    canonical: "/",
  },
};

const SPOTLIGHT_HANDLES = ["mrutyunjay", "chava", "yayati", "panipat", "kosala"];

export default async function HomePage() {
  const catalog = await getCatalogWithStatus();
  const allBooks = catalog.books;
  const featuredBooks = allBooks.slice(0, 4);
  const spotlightMatches = SPOTLIGHT_HANDLES.map((h) =>
    allBooks.find((b) => b.handle === h)
  ).filter((b): b is NonNullable<typeof b> => Boolean(b));
  const spotlightBooks =
    spotlightMatches.length > 0 ? spotlightMatches : allBooks.slice(0, 5);

  const newArrivals = allBooks.slice(0, 4);
  const recommendations =
    allBooks.slice(4, 8).length > 0 ? allBooks.slice(4, 8) : allBooks.slice(0, 4);
  const marathiHighlights = allBooks
    .filter((b) => b.language === "marathi")
    .slice(0, 8);
  const englishHighlights = allBooks
    .filter((b) => b.language === "english")
    .slice(0, 4);

  return (
    <div className="space-y-16 sm:space-y-24 pb-24">
      <HeroBento featuredBooks={featuredBooks} spotlightBooks={spotlightBooks} />

      <CategoryStrip />

      {catalog.status === "error" && (
        <section className="container-site">
          <div
            role="alert"
            className="p-5 sm:p-6 rounded-2xl bg-[#FFF3E0] border border-[#E65100]/30 text-[#1F1A16] flex items-start gap-3"
          >
            <AlertTriangle className="w-5 h-5 text-[#E65100] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="text-sm font-bold">
                Could not connect to the Shopify store
              </p>
              <p className="text-xs text-[#54483E]">
                Please check your internet connection or server configuration and
                reload the page.
              </p>
            </div>
          </div>
        </section>
      )}

      <section className="container-site">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#DED0BC]/70">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="saffron" size="sm">
                <Sparkles className="w-3 h-3 mr-1" />
                Fresh Collection
              </Badge>
            </div>
            <h2
              lang="mr"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A16] optical-title font-devanagari"
            >
              नवीन आगमन
            </h2>
            <p lang="mr" className="text-xs sm:text-sm text-[#7D6F63] font-devanagari">
              आमच्या संग्रहातील नव्याने दाखल झालेली निवडक पुस्तके
            </p>
          </div>

          <Link
            href="/shop"
            className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E8850A] hover:text-[#C06B00] group cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {newArrivals.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      <section className="container-site">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#DED0BC]/70">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="sprout" size="sm">
                <BookOpen className="w-3 h-3 mr-1" />
                Curator&apos;s Choice
              </Badge>
            </div>
            <h2
              lang="mr"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A16] optical-title font-devanagari"
            >
              आमच्या शिफारसी
            </h2>
            <p lang="mr" className="text-xs sm:text-sm text-[#7D6F63] font-devanagari">
              वाचकांनी अवश्य वाचावीत अशी चिरंतन व मोलाची पुस्तके
            </p>
          </div>

          <Link
            href="/collections/marathi-books"
            className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E8850A] hover:text-[#C06B00] group cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {recommendations.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      <section className="container-site">
        <div className="rounded-3xl bg-gradient-to-br from-[#2D1A16] via-[#3D221C] to-[#1C0F0C] text-white p-8 sm:p-12 lg:p-16 relative overflow-hidden shadow-2xl border border-white/10">
          <div
            className="absolute right-0 top-0 w-96 h-96 rounded-full bg-[#E8850A]/20 blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="max-w-2xl space-y-4 relative z-10">
            <span
              lang="mr"
              className="text-xs font-bold text-[#F5A020] tracking-wide font-devanagari inline-block"
            >
              मराठी साहित्याचे दालन
            </span>

            <h2
              lang="mr"
              className="text-2xl sm:text-4xl lg:text-5xl font-extrabold leading-tight tracking-tight font-devanagari"
            >
              समृद्ध मराठी ग्रंथ संपदा, आता तुमच्या घरी
            </h2>

            <p
              lang="mr"
              className="text-xs sm:text-base text-[#ECE3D4]/90 leading-relaxed font-normal font-devanagari"
            >
              संत साहित्य, ऐतिहासिक महाकादंबऱ्या, विनोदी साहित्य, ललित निबंध आणि
              सामाजिक विचार मांडणारी सर्वोत्कृष्ट पुस्तके.
            </p>

            <div className="pt-2">
              <Link href="/collections/marathi-books">
                <Button
                  variant="primary"
                  size="md"
                  className="bg-[#E8850A] text-white hover:bg-[#D47500] font-bold shadow-lg"
                >
                  <span>Explore Marathi Books</span>
                  <ArrowRight className="w-4 h-4 ml-1.5" />
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-10 pt-10 border-t border-white/15">
            {marathiHighlights.map((book) => (
              <BookCard key={book.id} book={book} />
            ))}
          </div>
        </div>
      </section>

      <section className="container-site">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-[#DED0BC]/70">
          <div className="space-y-1">
            <h2
              lang="mr"
              className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#1F1A16] optical-title font-devanagari"
            >
              इंग्रजी पुस्तके
            </h2>
            <p lang="mr" className="text-xs sm:text-sm text-[#7D6F63] font-devanagari">
              भारतीय व जागतिक इंग्रजी साहित्यातील प्रसिद्ध पुस्तके
            </p>
          </div>

          <Link
            href="/collections/english-books"
            className="mt-4 sm:mt-0 inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#E8850A] hover:text-[#C06B00] group cursor-pointer"
          >
            <span>View All</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {englishHighlights.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      <HeritagePavilion />
    </div>
  );
}
