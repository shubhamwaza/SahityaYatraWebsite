"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Truck,
  ArrowRight,
  ShieldCheck,
  Lock,
  Sparkles,
  AlertCircle,
  Loader2,
} from "lucide-react";

const emptySubscribe = () => () => {};

export function CartDrawer() {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    totalCount,
    subtotal,
    freeShippingRemaining,
    freeShippingProgress,
    isCheckingOut,
    checkoutError,
    proceedToCheckout,
  } = useCart();

  const safeItems = mounted ? items : [];
  const safeCount = mounted ? totalCount : 0;
  const safeSubtotal = mounted ? subtotal : 0;
  const safeRemaining = mounted ? freeShippingRemaining : 500;
  const safeProgress = mounted ? freeShippingProgress : 0;

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeCart();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [isOpen, closeCart]);

  return (
    <>
      <div
        className={`fixed inset-0 z-50 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] ${
          isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-hidden={!isOpen}
        inert={!isOpen}
        aria-label="Your Cart"
        className={`fixed top-0 right-0 bottom-0 z-50 w-full max-w-md sm:max-w-lg bg-[#FCFBF7] shadow-2xl flex flex-col transition-transform duration-350 ease-[cubic-bezier(0.32,0.72,0,1)] will-change-transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="px-5 py-4 border-b border-[#DED0BC]/70 bg-white/80 backdrop-blur-md flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-full bg-[#FFF4E5] text-[#E8850A]">
              <ShoppingBag className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-bold text-[#1F1A16] optical-title flex items-center gap-2">
                <span>Your Cart</span>
                {safeCount > 0 && (
                  <span className="text-xs bg-[#E8850A] text-white font-extrabold px-2 py-0.5 rounded-full tabular-nums shadow-2xs">
                    {safeCount}
                  </span>
                )}
              </h2>
            </div>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={closeCart}
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#7D6F63] hover:text-[#1F1A16] hover:bg-[#F8F4EC] active:scale-90 transition-all cursor-pointer focus-visible:ring-2 focus-visible:ring-[#E8850A]"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="bg-[#FAF6EF] px-5 py-3 border-b border-[#DED0BC]/60 shrink-0">
          <div className="flex items-center justify-between text-xs font-semibold mb-1.5">
            <div className="flex items-center gap-1.5 text-[#1F1A16]">
              <Truck className="w-3.5 h-3.5 text-[#E8850A]" />
              {safeRemaining > 0 ? (
                <span>
                  Add <strong className="text-[#E8850A]">₹{safeRemaining}</strong> more for Free Delivery
                </span>
              ) : (
                <span className="text-[#236B2B] font-bold flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  Free Delivery across India unlocked!
                </span>
              )}
            </div>
            <span className="text-[11px] text-[#7D6F63] tabular-nums">{safeProgress}%</span>
          </div>

          <div className="w-full h-1.5 bg-[#E8DFC0]/60 rounded-full overflow-hidden">
            <div
              className={`h-full transition-all duration-300 ease-out rounded-full ${
                safeRemaining === 0
                  ? "bg-[#236B2B]"
                  : "bg-gradient-to-r from-[#E8850A] to-[#F5A020]"
              }`}
              style={{ width: `${safeProgress}%` }}
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {safeItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 px-4 space-y-4">
              <div className="w-20 h-20 rounded-full bg-[#FAF4EA] border border-[#DED0BC]/70 flex items-center justify-center text-[#E8850A] shadow-inner">
                <ShoppingBag className="w-10 h-10 stroke-[1.5]" />
              </div>
              <div className="space-y-1.5 max-w-xs">
                <h3 className="text-lg font-bold text-[#1F1A16] optical-title">
                  Your Cart is Empty
                </h3>
                <p className="text-xs sm:text-sm text-[#7D6F63]">
                  Explore our curated collection of Marathi classics and English titles.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={closeCart}
                className="mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#E8850A] hover:bg-[#C06B00] text-white text-xs sm:text-sm font-bold shadow-md hover:shadow-lg transition-all active:scale-95 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8850A]"
              >
                <span>Explore Books</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <ul className="space-y-4">
              {safeItems.map(({ book, quantity }) => {
                const maxQty =
                  typeof book.quantityAvailable === "number" && book.quantityAvailable > 0
                    ? Math.min(book.quantityAvailable, 99)
                    : 99;

                return (
                  <li
                    key={book.id}
                    className="flex gap-4 p-3.5 rounded-2xl bg-white border border-[#DED0BC]/70 shadow-2xs hover:border-[#E8850A]/40 transition-colors"
                  >
                    <Link
                      href={`/products/${book.handle}`}
                      onClick={closeCart}
                      className="relative w-16 h-24 sm:w-20 sm:h-30 shrink-0 book-spine-3d bg-[#EFE7D8]/80 shadow-xs"
                    >
                      <Image
                        src={book.coverImage}
                        alt={book.coverImageAlt}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="flex-1 min-w-0 flex flex-col justify-between space-y-2">
                      <div>
                        <Link
                          href={`/products/${book.handle}`}
                          onClick={closeCart}
                          className="block font-bold text-xs sm:text-sm text-[#1F1A16] hover:text-[#E8850A] line-clamp-2 leading-snug transition-colors"
                        >
                          {book.title}
                        </Link>
                        <p className="text-[11px] text-[#7D6F63] truncate mt-0.5">
                          {book.author}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1 flex-wrap">
                        <span className="text-sm font-extrabold text-[#1F1A16] tabular-nums">
                          ₹{book.price * quantity}
                          {quantity > 1 && (
                            <span className="text-[10px] font-normal text-[#7D6F63] ml-1">
                              (₹{book.price} × {quantity})
                            </span>
                          )}
                        </span>

                        <div className="flex items-center gap-1.5">
                          <div className="inline-flex items-center rounded-full border border-[#DED0BC] bg-[#F8F4EC] p-0.5 shadow-2xs">
                            <button
                              type="button"
                              onClick={() => updateQuantity(book.id, quantity - 1)}
                              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-[#1F1A16] active:scale-90 transition-transform cursor-pointer"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-6 text-center text-xs font-bold text-[#1F1A16] tabular-nums">
                              {quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(book.id, quantity + 1)}
                              disabled={quantity >= maxQty}
                              className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-white text-[#1F1A16] active:scale-90 transition-transform cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(book.id)}
                            className="w-9 h-9 flex items-center justify-center rounded-full text-[#7D6F63] hover:text-[#C62828] hover:bg-[#FFEBEE] active:scale-90 transition-colors cursor-pointer"
                            aria-label="Remove item"
                            title="Remove"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {safeItems.length > 0 && (
          <div className="border-t border-[#DED0BC]/80 bg-white/95 backdrop-blur-md p-5 space-y-3 shrink-0 shadow-[0_-4px_20px_rgba(31,26,22,0.05)]">
            {checkoutError && (
              <div
                role="alert"
                className="p-3 rounded-xl bg-[#FFEBEE] border border-[#C62828]/30 text-[#C62828] text-xs flex items-start gap-2"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p className="leading-snug font-medium">{checkoutError}</p>
              </div>
            )}

            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between items-center text-[#7D6F63]">
                <span>Subtotal</span>
                <span className="text-sm font-bold text-[#1F1A16] tabular-nums">₹{safeSubtotal}</span>
              </div>
              <div className="flex justify-between items-center text-[#7D6F63]">
                <span>Delivery</span>
                <span className={safeRemaining === 0 ? "text-[#236B2B] font-bold" : "text-[#7D6F63]"}>
                  {safeRemaining === 0 ? "FREE" : "Calculated at checkout"}
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={proceedToCheckout}
              disabled={isCheckingOut}
              aria-busy={isCheckingOut}
              className="w-full py-3.5 px-6 rounded-full bg-[#1F1A16] hover:bg-[#E8850A] text-white font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-all duration-150 active:scale-[0.98] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8850A] disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {isCheckingOut ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#F5A020]" />
                  <span>Opening Shopify Checkout...</span>
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4 text-[#F5A020]" />
                  <span>Proceed to Checkout</span>
                  <span className="ml-1 text-xs font-normal opacity-75 tabular-nums">• ₹{safeSubtotal}</span>
                </>
              )}
            </button>

            <div className="pt-1 flex items-center justify-center gap-4 text-[10px] text-[#7D6F63] font-medium">
              <div className="flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#236B2B]" />
                <span>Secure Payment</span>
              </div>
              <span>•</span>
              <span>All-India Delivery</span>
              <span>•</span>
              <span>100% Genuine Books</span>
            </div>
          </div>
        )}
      </aside>
    </>
  );
}
