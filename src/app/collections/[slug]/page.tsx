import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { BookCard } from "@/components/product/BookCard";
import { Badge } from "@/components/ui/Badge";
import { getCollectionBooks } from "@/lib/shopify/queries";
import { COLLECTIONS_META, getCollectionMeta } from "@/lib/collections";
import { BookOpen, ArrowRight } from "lucide-react";

export const revalidate = 60;

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const meta = getCollectionMeta(slug);
  const name = meta?.titleMr ?? slug.replace(/-/g, " ");

  return {
    title: name,
    description:
      meta?.descMr ??
      `Explore curated ${slug.replace(/-/g, " ")} books at SahityaYatra Bookstore.`,
    alternates: {
      canonical: `/collections/${slug}`,
    },
  };
}

export function generateStaticParams() {
  return COLLECTIONS_META.map((c) => ({ slug: c.slug }));
}

export default async function CollectionDetailPage({ params }: Props) {
  const { slug } = await params;
  const meta = getCollectionMeta(slug);
  const books = await getCollectionBooks(slug);

  if (!meta && books.length === 0) {
    notFound();
  }

  const title = meta?.titleMr ?? slug.replace(/-/g, " ");
  const isKnownMarathi = Boolean(meta);

  return (
    <div className="container-site py-8 sm:py-12 space-y-8">
      <div className="space-y-4 border-b border-[#DED0BC] pb-6">
        <nav aria-label="Breadcrumb" className="text-xs text-[#8C7B6E]">
          <ol className="flex items-center gap-1.5 flex-wrap">
            <li>
              <Link href="/" className="hover:text-[#2E2620]">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li>
              <Link href="/collections" className="hover:text-[#2E2620]">
                Collections
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li
              lang={isKnownMarathi ? "mr" : undefined}
              className={`font-semibold text-[#2E2620] ${
                isKnownMarathi ? "font-devanagari" : ""
              }`}
            >
              {title}
            </li>
          </ol>
        </nav>

        <div className="space-y-1.5">
          <Badge variant="saffron" size="sm">
            <BookOpen className="w-3.5 h-3.5 mr-1" />
            {books.length} {books.length === 1 ? "Book" : "Books"}
          </Badge>
          <h1
            lang={isKnownMarathi ? "mr" : undefined}
            className={`text-2xl sm:text-4xl font-bold text-[#2E2620] ${
              isKnownMarathi ? "font-devanagari" : ""
            }`}
          >
            {title}
          </h1>
          {meta?.descMr && (
            <p
              lang="mr"
              className="text-xs sm:text-sm text-[#5C4E42] max-w-2xl font-devanagari"
            >
              {meta.descMr}
            </p>
          )}
        </div>
      </div>

      {books.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="p-12 text-center bg-white rounded-2xl border border-[#DED0BC] space-y-4 max-w-md mx-auto">
          <p className="text-base font-bold text-[#2E2620]">
            No books found in this collection yet.
          </p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2.5 bg-[#E8850A] hover:bg-[#D47500] text-white rounded-full transition-colors"
          >
            <span>Browse All Books</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </div>
  );
}
