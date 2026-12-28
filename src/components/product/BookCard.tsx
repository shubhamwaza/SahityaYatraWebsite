"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Book } from "@/types";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Check } from "lucide-react";
import { toast } from "sonner";

export interface BookCardProps {
  book: Book;
  priority?: boolean;
}

export function BookCard({ book, priority = false }: BookCardProps) {
  const { addItem, openCart } = useCart();
  const [added, setAdded] = useState(false);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!book.availableForSale) return;

    addItem(book, 1, false);
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);

    toast.success(`Added "${book.title}" to Cart`, {
      description: `₹${book.price} • ${book.author}`,
      action: {
        label: "View Cart",
        onClick: () => openCart(),
      },
    });
  };

  const discountPercent =
    book.compareAtPrice && book.compareAtPrice > book.price
      ? Math.round(((book.compareAtPrice - book.price) / book.compareAtPrice) * 100)
      : null;

  const isClassicMasterpiece =
    book.categories.includes("classics") ||
    book.handle.includes("mrityunjay") ||
    book.handle.includes("chaava") ||
    book.handle.includes("yayati");

  return (
    <article className="group relative flex flex-col bg-white rounded-2xl border border-[#DED0BC]/75 hover:border-[#E8850A]/70 shadow-[0_2px_8px_-1px_rgba(31,26,22,0.05)] hover:shadow-[0_16px_32px_-6px_rgba(31,26,22,0.14)] transition-[transform,box-shadow,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden">
      <Link
        href={`/products/${book.handle}`}
        className="relative block p-4 sm:p-5 bg-gradient-to-b from-[#FAF7F2] to-[#F3EDE3]/60 cursor-pointer overflow-hidden select-none"
        aria-label={book.title}
      >
        <div className="book-stage relative w-full aspect-[2/3] flex items-center justify-center">
          <div className="book-ambient-glow" />

          <div className="book-spine-3d relative w-full h-full bg-[#EFE7D8]/90">
            <Image
              src={book.coverImage}
              alt={book.coverImageAlt}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              priority={priority}
              className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
            />

            <div className="book-sheen" />

            {!book.availableForSale ? (
              <div className="absolute top-2 right-2 z-20">
                <span className="bg-[#1F1A16]/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs tracking-tight">
                  Out of Stock
                </span>
              </div>
            ) : (
              discountPercent && (
                <div className="absolute top-2 right-2 z-20">
                  <span className="bg-[#8B1E1E] text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-xs tracking-tight">
                    {discountPercent}% OFF
                  </span>
                </div>
              )
            )}

            {isClassicMasterpiece && (
              <div className="absolute top-2 left-2 z-20">
                <span className="inline-flex items-center gap-1 bg-[#1F1A16]/90 backdrop-blur-md text-[#F5A020] text-[9px] font-bold px-2 py-0.5 rounded-full border border-[#F5A020]/30 shadow-xs uppercase tracking-wider">
                  ★ Classic
                </span>
              </div>
            )}
          </div>
        </div>
      </Link>

      <div className="flex flex-col flex-1 p-3.5 sm:p-4 space-y-1.5 bg-white">
        <div className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wide uppercase">
          <span className="text-[#8B1E1E]">
            {book.language === "marathi" ? "Marathi" : "English"}
          </span>
          {book.categories.length > 0 && (
            <>
              <span className="text-[#DED0BC]" aria-hidden="true">•</span>
              <span className="text-[#7D6F63] font-normal truncate">
                {book.categories[0]}
              </span>
            </>
          )}
        </div>

        <Link href={`/products/${book.handle}`} className="block group/title">
          <h3
            lang={book.language === "marathi" ? "mr" : "en"}
            className={`font-bold text-[#1F1A16] group-hover/title:text-[#E8850A] transition-colors duration-150 line-clamp-2 leading-snug tracking-tight ${
              book.language === "marathi"
                ? "font-devanagari text-base sm:text-lg"
                : "font-latin text-sm sm:text-base"
            }`}
          >
            {book.title}
          </h3>
        </Link>

        <p
          lang={book.language === "marathi" ? "mr" : "en"}
          className={`text-xs text-[#7D6F63] line-clamp-1 font-medium ${
            book.language === "marathi" ? "font-devanagari" : "font-latin"
          }`}
        >
          {book.author}
        </p>

        <div className="flex-1 min-h-[0.5rem]" />

        <div className="pt-2.5 border-t border-[#DED0BC]/50 flex items-center justify-between flex-wrap gap-1.5">
          <div className="flex items-baseline gap-1 sm:gap-1.5 flex-wrap">
            <span className="text-base sm:text-lg font-extrabold text-[#1F1A16] tracking-tight tabular-nums">
              ₹{book.price}
            </span>
            {book.compareAtPrice && book.compareAtPrice > book.price && (
              <span className="text-[11px] sm:text-xs text-[#7D6F63] line-through tabular-nums">
                ₹{book.compareAtPrice}
              </span>
            )}
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            disabled={!book.availableForSale}
            className={`relative inline-flex items-center justify-center gap-1.5 px-3 sm:px-3.5 min-h-[36px] py-1.5 rounded-full transition-all duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8850A] focus-visible:ring-offset-1 ${
              !book.availableForSale
                ? "bg-[#F3EDE3] text-[#8C7B6E] cursor-not-allowed opacity-70 font-medium"
                : added
                ? "bg-[#236B2B] text-white shadow-xs font-semibold cursor-pointer active:scale-[0.97]"
                : "bg-[#F8F4EC] text-[#1F1A16] hover:bg-[#E8850A] hover:text-white shadow-2xs font-medium cursor-pointer active:scale-[0.97]"
            }`}
            title={!book.availableForSale ? "Out of Stock" : added ? "Added to Cart" : "Add to Cart"}
            aria-label={`${!book.availableForSale ? "Out of Stock" : "Add to Cart"} - ${book.title}`}
          >
            {!book.availableForSale ? (
              <>
                <span className="sm:hidden text-[11px]">Sold Out</span>
                <span className="hidden sm:inline text-[11px]">Out of Stock</span>
              </>
            ) : added ? (
              <>
                <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                <span className="text-[11px] font-bold">Added</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline text-[11px]">Add</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
