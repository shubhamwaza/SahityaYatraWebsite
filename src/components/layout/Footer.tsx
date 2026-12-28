"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { OPEN_PREFERENCES_EVENT } from "@/lib/consent";
import { ShieldCheck, Mail, MapPin } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleOpenCookiePreferences = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT));
    }
  };

  return (
    <footer className="bg-[#16120F] text-[#ECE3D4] border-t border-[#2B231D] mt-auto">
      <div className="container-site py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand Column (Marathi literary roots) */}
          <div className="lg:col-span-2 space-y-4">
            <Link
              href="/"
              className="inline-block active:scale-98 transition-transform group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A020] rounded-2xl"
            >
              <div className="bg-[#F8F4EC] px-5 py-2.5 rounded-2xl inline-flex items-center shadow-md border border-[#DED0BC]/50 group-hover:border-[#E8850A]/70 transition-colors">
                <Image
                  src="/images/logo.png"
                  alt="SahityaYatra"
                  width={260}
                  height={145}
                  className="h-12 sm:h-14 w-auto object-contain drop-shadow-[0_1px_1px_rgba(31,26,22,0.08)]"
                />
              </div>
            </Link>

            <p lang="mr" className="text-xs sm:text-sm text-[#ECE3D4]/80 max-w-sm leading-relaxed font-devanagari">
              साहित्ययात्रा हे मराठी व इंग्रजी साहित्याचे विश्वासू ग्रंथदालन आहे. ग्रंथप्रदर्शने आणि ऑनलाइन दालनाद्वारे आम्ही भारतभरातील वाचकांपर्यंत अस्सल पुस्तके पोहोचवतो.
            </p>

            <div className="pt-1 flex flex-col gap-2">
              <div className="inline-flex items-center gap-2 text-[11px] text-[#DED0BC]/75 font-medium font-devanagari">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F5A020]" />
                <span>२५ वर्षांची अखंड साहित्य सेवा • २५+ शहरे • ५०+ प्रदर्शने</span>
              </div>

              <div>
                <a
                  href="https://www.facebook.com/SahityaYatraShop"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5A020] hover:text-[#E8850A] transition-colors bg-[#2B231D]/80 hover:bg-[#3D322A] px-3.5 py-1.5 rounded-full border border-white/10 hover:border-[#F5A020]/40 shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A020]"
                >
                  <span>Follow Us: Facebook.com/SahityaYatraShop</span>
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Categories (Marathi labels matching top menu) */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm font-devanagari">
              <li>
                <Link href="/collections/marathi-books" className="hover:text-white transition-colors">
                  मराठी पुस्तके
                </Link>
              </li>
              <li>
                <Link href="/collections/english-books" className="hover:text-white transition-colors">
                  इंग्रजी पुस्तके
                </Link>
              </li>
              <li>
                <Link href="/collections/poetry" className="hover:text-white transition-colors">
                  कविता
                </Link>
              </li>
              <li>
                <Link href="/collections/biography" className="hover:text-white transition-colors">
                  चरित्र व आत्मचरित्र
                </Link>
              </li>
              <li>
                <Link href="/collections/history" className="hover:text-white transition-colors">
                  इतिहास
                </Link>
              </li>
              <li>
                <Link href="/collections/fiction" className="hover:text-white transition-colors">
                  कथा व कादंबरी
                </Link>
              </li>
              <li>
                <Link href="/collections/children" className="hover:text-white transition-colors">
                  बालसाहित्य
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigation */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link href="/shop" className="hover:text-white transition-colors">
                  All Books
                </Link>
              </li>
              <li>
                <Link href="/collections" className="hover:text-white transition-colors">
                  Collections
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Policies & Trust (English) */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Customer Policies
            </h3>
            <ul className="space-y-2.5 text-xs sm:text-sm">
              <li>
                <Link href="/policies/shipping" className="hover:text-white transition-colors">
                  Shipping & Delivery
                </Link>
              </li>
              <li>
                <Link href="/policies/returns" className="hover:text-white transition-colors">
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link href="/policies/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/policies/terms" className="hover:text-white transition-colors">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link href="/policies/cookies" className="hover:text-white transition-colors">
                  Cookie Policy
                </Link>
              </li>
              <li className="pt-1">
                <button
                  type="button"
                  onClick={handleOpenCookiePreferences}
                  className="text-xs text-[#F5A020] hover:text-[#E8850A] transition-colors underline underline-offset-4 text-left cursor-pointer"
                >
                  ⚙ Cookie Preferences
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal & Regulatory Compliance Strip */}
        <div className="mt-12 pt-6 border-t border-[#2B231D] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#DED0BC]/75">
          <div className="flex items-start gap-2">
            <MapPin className="w-4 h-4 text-[#F5A020] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white">Registered Business Office</p>
              <p className="text-[11px] text-[#DED0BC]/70">
                SahityaYatra Books & Exhibitions • Sadashiv Peth, Pune, Maharashtra 411030
              </p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <Mail className="w-4 h-4 text-[#F5A020] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white">Grievance Redressal (IT Rules)</p>
              <a
                href="mailto:grievance@sahityayatra.com"
                className="text-[11px] text-[#F5A020] hover:underline"
              >
                grievance@sahityayatra.com
              </a>
              <p className="text-[10px] text-[#DED0BC]/60">Response window: 48 hours</p>
            </div>
          </div>

          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#4CAF50] shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-white">Consumer & Data Protection</p>
              <p className="text-[11px] text-[#DED0BC]/70">
                Committed to DPDP Act 2023 & Consumer Protection E-Commerce Rules 2020 standards.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Sub-bar */}
      <div className="border-t border-[#453A32] py-4 bg-[#231D18] text-xs text-[#DED0BC]/70">
        <div className="container-site flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© {currentYear} SahityaYatra. All rights reserved.</p>
          <p className="text-[11px] text-[#DED0BC]/60 text-center sm:text-right">
            Serving readers across India with authentic literature
          </p>
        </div>
      </div>
    </footer>
  );
}
