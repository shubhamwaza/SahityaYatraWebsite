import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getBookByHandle, getBooks } from "@/lib/shopify/queries";
import { ProductDetailClient } from "@/components/product/ProductDetailClient";
import { getAllBooks } from "@/lib/sampleBooks";

export const revalidate = 60;

type Props = {
  params: Promise<{ handle: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const book = await getBookByHandle(handle);

  if (!book) {
    return {
      title: "Book Not Found",
    };
  }

  return {
    title: `${book.title} — ${book.author}`,
    description:
      book.description ??
      `Discover ${book.title} by ${book.author} at SahityaYatra Bookstore.`,
    alternates: {
      canonical: `/products/${handle}`,
    },
    openGraph: {
      title: `${book.title} by ${book.author}`,
      description: book.description,
      images: [book.coverImage],
    },
  };
}

export function generateStaticParams() {
  return getAllBooks().map((book) => ({ handle: book.handle }));
}

export default async function ProductDetailPage({ params }: Props) {
  const { handle } = await params;
  const book = await getBookByHandle(handle);

  if (!book) {
    notFound();
  }

  const allBooks = await getBooks();
  const relatedBooks = allBooks
    .filter(
      (b) =>
        b.id !== book.id &&
        (b.language === book.language ||
          b.categories.some((c) => book.categories.includes(c)))
    )
    .slice(0, 4);

  return (
    <div className="container-site py-8 sm:py-12">
      <ProductDetailClient book={book} relatedBooks={relatedBooks} />
    </div>
  );
}
