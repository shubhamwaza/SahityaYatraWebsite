"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { Book } from "@/types";
import { toast } from "sonner";
import {
  ArrowRight,
  MapPin,
  BookOpen,
  Sparkles,
  ShoppingBag,
  Check,
  Truck,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
  Award,
  MessageSquare,
} from "lucide-react";

const SPOTLIGHT_META: Record<
  string,
  {
    badgeMr: string;
    categoryMr: string;
    taglineMr: string;
  }
> = {
  mrutyunjay: {
    badgeMr: "या आठवड्याची शिफारस",
    categoryMr: "ज्ञानपीठ व साहित्य अकादमी",
    taglineMr: "महाभारतातील कर्ण या अद्वितीय व्यक्तिमत्त्वाचा संघर्ष आणि एकाकीपणा मांडणारी अजरामर महाकादंबरी.",
  },
  chava: {
    badgeMr: "वाचकांची सर्वाधिक पसंती",
    categoryMr: "ऐतिहासिक महाकादंबरी",
    taglineMr: "छत्रपती संभाजी महाराजांच्या देदीप्यमान शौर्य, असीम त्याग व स्वाभिमानाची रोमांचक गाथा.",
  },
  yayati: {
    badgeMr: "ज्ञानपीठ पुरस्कार विजेती",
    categoryMr: "अभिजात मानसशास्त्रीय साहित्य",
    taglineMr: "मानवी वासना, क्षणभंगुर यौवन, त्याग आणि आत्मिक समाधानाचा वेध घेणारी जागतिक दर्जाची कलाकृती.",
  },
  panipat: {
    badgeMr: "अखंड वाचकप्रिय",
    categoryMr: "रणसंग्रामाचा थरारक इतिहास",
    taglineMr: "१७६१ च्या पानिपतच्या तिसऱ्या महायुद्धात मराठी फौजांनी दाखवलेल्या अद्वितीय पराक्रमाचा साक्षीदार.",
  },
  kosala: {
    badgeMr: "आधुनिक मराठी मैलाचा दगड",
    categoryMr: "प्रायोगिक विचारप्रवर्तक कादंबरी",
    taglineMr: "तरुण मनातील बंडखोरी, शिक्षणव्यवस्थेवरील तिरकस भाष्य व अस्तित्वाचा निर्भीड शोध.",
  },
};

interface HeroBentoProps {
  featuredBooks: Book[];
  spotlightBooks: Book[];
}

export function HeroBento({ featuredBooks, spotlightBooks }: HeroBentoProps) {
  const { addItem, openCart } = useCart();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [added, setAdded] = useState(false);

  const safeSpotlight = spotlightBooks.length > 0 ? spotlightBooks : featuredBooks;
  const spotlightLength = safeSpotlight.length;

  useEffect(() => {
    if (isPaused || spotlightLength <= 1) return;
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % spotlightLength);
    }, 4500);
    return () => clearInterval(timer);
  }, [isPaused, spotlightLength]);

  const safeIndex = spotlightLength > 0 ? currentIndex % spotlightLength : 0;
  const activeBook = safeSpotlight[safeIndex];
  const activeMeta = activeBook ? SPOTLIGHT_META[activeBook.handle] : undefined;

  const handlePrev = useCallback(() => {
    if (spotlightLength === 0) return;
    setCurrentIndex((prev) => (prev === 0 ? spotlightLength - 1 : prev - 1));
  }, [spotlightLength]);

  const handleNext = useCallback(() => {
    if (spotlightLength === 0) return;
    setCurrentIndex((prev) => (prev + 1) % spotlightLength);
  }, [spotlightLength]);

  const handleQuickAdd = () => {
    if (!activeBook || !activeBook.availableForSale) return;
    addItem(activeBook, 1, false);
    setAdded(true);
    toast.success(`Added "${activeBook.title}" to Cart`, {
      description: `₹${activeBook.price} • ${activeBook.author}`,
      action: {
        label: "View Cart",
        onClick: () => openCart(),
      },
    });
    setTimeout(() => setAdded(false), 2200);
  };

  const discountPercent =
    activeBook?.compareAtPrice && activeBook.compareAtPrice > activeBook.price
      ? Math.round(
          ((activeBook.compareAtPrice - activeBook.price) /
            activeBook.compareAtPrice) *
            100
        )
      : null;

  return (
    <section className="container-site pt-2 pb-6 sm:pt-4 sm:pb-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* CARD 1: Marathi Editorial Gateway + English Buttons */}
        <div className="lg:col-span-7 rounded-[28px] bg-gradient-to-br from-[#FFFDF9] via-[#FAF6EF] to-[#F3EDE3]/70 border border-[#DED0BC]/85 p-6 sm:p-8 lg:p-10 shadow-[0_4px_24px_-4px_rgba(31,26,22,0.06)] flex flex-col justify-between relative overflow-hidden group">
          <div
            className="absolute top-0 right-0 w-80 h-80 bg-[#E8850A]/6 rounded-full blur-3xl pointer-events-none"
            aria-hidden="true"
          />

          <div className="space-y-4 sm:space-y-5 relative z-10">
            <div lang="mr" className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#E8850A]/10 border border-[#E8850A]/20 text-[#E8850A] text-xs font-bold tracking-tight shadow-2xs font-devanagari">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E8850A]" />
              <span>२५+ वर्षांची ग्रंथ परंपरा • महाराष्ट्र व भारतभर सेवा</span>
            </div>

            <h1
              lang="mr"
              className="text-2xl sm:text-4xl lg:text-[42px] font-extrabold text-[#1F1A16] leading-[1.2] tracking-tight optical-title font-devanagari"
            >
              मराठी अभिजात साहित्याचा समृद्ध खजिना, थेट तुमच्या घरापर्यंत.
            </h1>

            <p lang="mr" className="text-xs sm:text-sm lg:text-[15px] text-[#5C4E42] max-w-xl leading-relaxed font-devanagari">
              पु. ल. देशपांडे, वि. स. खांडेकर, साने गुरुजी व विश्वास पाटील यांच्या अजरामर महाकादंबऱ्यांपासून ते नव्या पिढीच्या लेखकांपर्यंत — निवडक, अस्सल छापील ग्रंथ.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#E8850A] hover:bg-[#D47000] text-white font-bold text-sm shadow-[0_2px_8px_rgba(232,133,10,0.3)] hover:shadow-[0_4px_16px_rgba(232,133,10,0.4)] active:scale-[0.96] transition-transform duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8850A]"
              >
                <span>Explore Catalog</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/collections/classics"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#FAF6EF] hover:bg-[#F3EDE3] border border-[#DED0BC] text-[#1F1A16] font-semibold text-sm active:scale-[0.96] transition-transform duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DED0BC]"
              >
                <span>Classics</span>
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#DED0BC]/60 relative z-10 space-y-4">
            <div className="flex items-center justify-between text-xs text-[#7D6F63]">
              <span lang="mr" className="font-semibold tracking-wider text-[11px] font-devanagari">
                लोकप्रिय ग्रंथमाला
              </span>
              <Link
                href="/collections/marathi-books"
                className="text-[#E8850A] hover:underline font-bold text-xs inline-flex items-center gap-1 cursor-pointer"
              >
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>

            {featuredBooks.length > 0 && (
              <div className="grid grid-cols-4 gap-2 sm:gap-4 overflow-hidden">
                {featuredBooks.slice(0, 4).map((book) => (
                  <Link
                    key={book.id}
                    href={`/products/${book.handle}`}
                    className="group/book relative block aspect-[2/3] rounded-lg overflow-hidden bg-[#EFE7D8] shadow-sm hover:shadow-md transition-[transform,box-shadow] duration-200 hover:-translate-y-1 cursor-pointer"
                  >
                    <Image
                      src={book.coverImage}
                      alt={book.coverImageAlt}
                      fill
                      sizes="(max-width: 768px) 25vw, 120px"
                      className="object-cover outline outline-1 -outline-offset-1 outline-black/10"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/book:opacity-100 transition-opacity flex items-end p-1.5">
                      <span className="text-[10px] text-white font-bold leading-tight line-clamp-1">
                        {book.title}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#7D6F63] pt-2">
              <div className="flex items-center gap-1.5">
                <Truck className="w-3.5 h-3.5 text-[#E8850A]" />
                <span>All-India Delivery</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#2E7D32]" />
                <span>100% Genuine Editions</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#E8850A]" />
                <span>Curated Selection</span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN */}
        <div className="lg:col-span-5 flex flex-col gap-5 sm:gap-6">
          {/* CARD 2: Marathi Exhibition Banner + English Action Buttons */}
          <div className="rounded-[28px] bg-[#1C1510] text-[#ECE3D4] border border-[#3D2E24] p-4 sm:p-6 shadow-[0_4px_20px_-4px_rgba(28,21,16,0.25)] relative overflow-hidden flex flex-col justify-between group">
            <div
              className="absolute -right-10 -bottom-10 w-48 h-48 bg-[#E8850A]/10 rounded-full blur-2xl pointer-events-none"
              aria-hidden="true"
            />

            <div>
              <div className="flex items-center justify-between gap-2">
                <span lang="mr" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#E8850A]/20 text-[#F5A020] border border-[#E8850A]/35 shadow-2xs font-devanagari">
                  <BookOpen className="w-3 h-3" />
                  ग्रंथ प्रदर्शन परंपरा
                </span>
                <span className="text-[11px] text-[#DED0BC]/70 font-mono font-medium">
                  Exhibition Heritage
                </span>
              </div>

              <h2
                lang="mr"
                className="text-lg sm:text-xl font-bold text-white mt-3 optical-title font-devanagari"
              >
                प्रत्यक्ष ग्रंथ प्रदर्शने व दुर्मीळ पुस्तकांची मागणी
              </h2>

              <div className="relative my-3">
                <div className="border-t border-dashed border-white/15 w-full" />
                <div className="absolute -left-5 sm:-left-7 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#FAF7F2] border-r border-[#3D2E24]" />
                <div className="absolute -right-5 sm:-right-7 top-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#FAF7F2] border-l border-[#3D2E24]" />
              </div>

              <div lang="mr" className="space-y-2 text-xs text-[#DED0BC]/85 font-devanagari">
                <div className="flex items-start gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#F5A020] shrink-0 mt-0.5" />
                  <span>
                    महाराष्ट्रातील प्रमुख शहरे, महाविद्यालये व साहित्य संमेलनांमध्ये प्रत्यक्ष ग्रंथ दालने.
                  </span>
                </div>

                <div className="flex items-start gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-[#F5A020] shrink-0 mt-0.5" />
                  <span>
                    एखादे दुर्मीळ पुस्तक किंवा प्रदर्शन वेळापत्रकाची माहिती हवी असल्यास आमच्याशी संपर्क साधा.
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-3.5 mt-2 flex flex-wrap gap-2">
              <Link
                href="/contact"
                className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 min-h-[42px] rounded-full bg-[#E8850A] hover:bg-[#D47000] text-white text-xs font-bold shadow-sm hover:shadow active:scale-[0.96] transition-transform duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A020]"
              >
                <span>Inquire Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center justify-center py-2.5 px-4 min-h-[42px] rounded-full bg-white/10 hover:bg-white/15 border border-white/15 text-[#ECE3D4] text-xs font-semibold active:scale-[0.96] transition-transform duration-150 ease-out cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A020]"
              >
                <span>Our Story</span>
              </Link>
            </div>
          </div>

          {/* CARD 3: Spotlight Card (Marathi description, English price & Quick Add) */}
          {activeBook && (
            <div
              onMouseEnter={() => setIsPaused(true)}
              onMouseLeave={() => setIsPaused(false)}
              className="flex-1 rounded-[28px] bg-gradient-to-b from-[#FFFDF9] via-[#FAF6EF] to-[#F5EFE6] border border-[#DED0BC]/85 p-4 sm:p-6 shadow-[0_4px_24px_-4px_rgba(31,26,22,0.06)] flex flex-col justify-between relative overflow-hidden group hover:border-[#E8850A]/60 transition-[border-color,box-shadow] duration-200"
            >
              <div
                className="absolute -right-8 -top-8 w-44 h-44 bg-[#E8850A]/8 rounded-full blur-2xl pointer-events-none"
                aria-hidden="true"
              />

              <div className="flex flex-wrap items-center justify-between gap-2 relative z-10 pb-2.5 sm:pb-3 border-b border-[#DED0BC]/50">
                <div className="flex items-center gap-2 min-w-0 max-w-full">
                  <span lang="mr" className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#E8850A]/12 text-[#C66A00] border border-[#E8850A]/25 shadow-2xs truncate max-w-full font-devanagari">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#E8850A] shrink-0" />
                    <span className="truncate">
                      {activeMeta ? activeMeta.badgeMr : "संपादकीय निवड"}
                    </span>
                  </span>
                  {activeMeta && (
                    <span lang="mr" className="text-[11px] text-[#7D6F63] hidden sm:inline-block font-medium truncate font-devanagari">
                      {activeMeta.categoryMr}
                    </span>
                  )}
                </div>

                {spotlightLength > 1 && (
                  <div className="flex items-center gap-0.5 shrink-0 ml-auto">
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FAF6EF] hover:bg-[#EFE7D8] text-[#5C4E42] border border-[#DED0BC] active:scale-[0.96] transition-transform duration-150 ease-out cursor-pointer"
                      aria-label="Previous book"
                    >
                      <ChevronLeft className="w-3.5 h-3.5" />
                    </button>

                    <div className="flex items-center">
                      {safeSpotlight.map((item, idx) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setCurrentIndex(idx)}
                          className="min-w-[20px] min-h-[28px] flex items-center justify-center cursor-pointer"
                          aria-label={`Go to book ${idx + 1}`}
                        >
                          <span
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              idx === safeIndex
                                ? "w-4 bg-[#E8850A]"
                                : "w-1.5 bg-[#DED0BC] hover:bg-[#8C7B6E]"
                            }`}
                          />
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={handleNext}
                      className="w-8 h-8 rounded-full flex items-center justify-center bg-[#FAF6EF] hover:bg-[#EFE7D8] text-[#5C4E42] border border-[#DED0BC] active:scale-[0.96] transition-transform duration-150 ease-out cursor-pointer"
                      aria-label="Next book"
                    >
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>

              <div className="my-auto py-3 sm:py-4 flex flex-row items-center gap-3.5 sm:gap-6 relative z-10">
                <Link
                  href={`/products/${activeBook.handle}`}
                  className="relative w-24 sm:w-32 lg:w-36 aspect-[2/3] shrink-0 book-spine-3d bg-[#EFE7D8] shadow-[0_16px_36px_-8px_rgba(31,26,22,0.25),0_4px_12px_-2px_rgba(31,26,22,0.12)] group-hover:scale-[1.02] transition-transform duration-300 cursor-pointer rounded-xs overflow-hidden"
                  aria-label={activeBook.title}
                >
                  <Image
                    src={activeBook.coverImage}
                    alt={activeBook.coverImageAlt}
                    fill
                    sizes="(max-width: 640px) 96px, 144px"
                    className="object-cover outline outline-1 -outline-offset-1 outline-black/10"
                    priority
                  />
                  <div className="book-sheen" />
                </Link>

                <div className="flex-1 min-w-0 space-y-1.5 sm:space-y-2">
                  <div className="space-y-0.5 sm:space-y-1">
                    <Link
                      href={`/products/${activeBook.handle}`}
                      lang={activeBook.language === "marathi" ? "mr" : "en"}
                      className="block font-bold text-base sm:text-lg lg:text-xl text-[#1F1A16] hover:text-[#E8850A] transition-colors leading-tight line-clamp-2 optical-title font-devanagari"
                    >
                      {activeBook.title}
                    </Link>

                    <p className="text-xs sm:text-[13px] text-[#5C4E42] font-medium line-clamp-1 font-devanagari">
                      {activeBook.author}
                      {activeBook.publisher && (
                        <span className="text-[#8C7B6E] font-normal">
                          {" "}• {activeBook.publisher}
                        </span>
                      )}
                    </p>
                  </div>

                  {(activeMeta || activeBook.description) && (
                    <p lang="mr" className="text-[11px] sm:text-xs text-[#6B5C4F] italic leading-[1.75] line-clamp-4 bg-[#FFFDF9]/80 border border-[#EAE0D2] p-2.5 rounded-lg sm:rounded-xl shadow-2xs font-devanagari">
                      “{activeMeta ? activeMeta.taglineMr : activeBook.description}”
                    </p>
                  )}

                  <div className="flex items-center gap-2 pt-0.5 flex-wrap">
                    {discountPercent && (
                      <span className="text-[10px] sm:text-[11px] font-bold text-[#236B2B] bg-[#236B2B]/10 px-2 py-0.5 rounded-full">
                        {discountPercent}% OFF
                      </span>
                    )}
                    <span className="text-[10px] sm:text-[11px] text-[#7D6F63] flex items-center gap-1">
                      <Award className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#E8850A]" />
                      <span>Authentic Print Edition</span>
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-2.5 sm:pt-3 border-t border-[#DED0BC]/60 flex items-center justify-between gap-2 relative z-10">
                <div className="flex items-baseline gap-1.5 sm:gap-2 shrink-0">
                  <span className="text-lg sm:text-2xl font-extrabold text-[#1F1A16] tabular-nums">
                    ₹{activeBook.price}
                  </span>
                  {activeBook.compareAtPrice && (
                    <span className="text-xs sm:text-sm text-[#8C7B6E] line-through font-medium tabular-nums">
                      ₹{activeBook.compareAtPrice}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  <Link
                    href={`/products/${activeBook.handle}`}
                    className="hidden md:inline-flex text-xs font-semibold text-[#7D6F63] hover:text-[#1F1A16] transition-colors py-2 px-1"
                  >
                    Details →
                  </Link>

                  <button
                    type="button"
                    onClick={handleQuickAdd}
                    disabled={!activeBook.availableForSale}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 sm:ps-4 sm:pe-3.5 sm:py-2.5 rounded-full bg-[#1F1A16] hover:bg-[#E8850A] text-white text-xs sm:text-sm font-bold active:scale-[0.96] transition-transform duration-150 ease-out shadow-sm hover:shadow cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8850A] shrink-0 min-h-[38px] sm:min-h-[42px] disabled:opacity-50 disabled:cursor-not-allowed"
                    aria-label={`Add ${activeBook.title} to cart`}
                  >
                    {!activeBook.availableForSale ? (
                      <span>Out of Stock</span>
                    ) : added ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#A5D6A7]" />
                        <span>Added</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Quick Add</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
