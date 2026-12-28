"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import {
  Award,
  BookOpen,
  MapPin,
  ShieldCheck,
  ArrowRight,
  Quote,
  CheckCircle2,
  Calendar,
} from "lucide-react";

const CITIES = [
  "पुणे",
  "मुंबई",
  "नाशिक",
  "कोल्हापूर",
  "छ. संभाजीनगर",
  "सातारा",
  "नागपूर",
  "सोलापूर",
  "ठाणे",
];

// Marathi brand narrative & heritage section + crisp English action buttons
export function HeritagePavilion() {
  return (
    <section className="container-site" aria-label="Exhibition Heritage">
      <div className="relative rounded-3xl bg-[#1C1612] text-white p-7 sm:p-12 lg:p-16 overflow-hidden shadow-2xl border border-[#D4AF37]/35">
        <div
          className="absolute inset-0 bg-gradient-to-b from-white/[0.03] to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 space-y-10 sm:space-y-12">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/12">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2">
                <Badge variant="saffron" size="sm" className="shadow-xs backdrop-blur-md font-devanagari">
                  <Calendar className="w-3 h-3 mr-1" />
                  <span>१९९९ – २०२६ • २५+ वर्षे</span>
                </Badge>
                <span lang="mr" className="text-xs font-semibold text-[#F5A020] tracking-widest hidden sm:inline font-devanagari">
                  ग्रंथ प्रदर्शन परंपरा
                </span>
              </div>

              <h2
                lang="mr"
                className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white leading-tight tracking-tight optical-display font-devanagari"
              >
                २५ वर्षांची प्रत्यक्ष ग्रंथसेवा, आता अखंड डिजिटल दालनात
              </h2>

              <p lang="mr" className="text-xs sm:text-sm lg:text-base text-[#ECE3D4]/90 leading-relaxed font-normal font-devanagari">
                साहित्य संमेलने, महाविद्यालयीन ग्रंथ दालने आणि गावोगावी भरवलेली प्रदर्शने यातून उभा राहिलेला अतूट वाचक विश्वास. ५,०००+ पुस्तकांच्या अनुभवातून थेट तुमच्या घरापर्यंत.
              </p>
            </div>

            <div className="shrink-0 flex items-center justify-start lg:justify-end">
              <div className="relative w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-[#2D2018] via-[#231812] to-[#150E0A] border-2 border-[#D4AF37]/70 shadow-2xl flex flex-col items-center justify-center text-center p-2 group hover:border-[#D4AF37] transition-colors">
                <Award className="w-6 h-6 text-[#F5A020] mb-0.5" />
                <span className="text-base sm:text-lg font-black text-white tracking-tight leading-none font-devanagari">
                  २५+ वर्षे
                </span>
                <span className="text-[9px] sm:text-[10px] font-bold text-[#F5E6BE] uppercase tracking-wider mt-0.5 font-devanagari">
                  ग्रंथ निष्ठा
                </span>
                <span className="text-[8px] text-[#A8988B] mt-0.5 font-medium">
                  1999 – 2026
                </span>
              </div>
            </div>
          </div>

          <div lang="mr" className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 font-devanagari">
            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-[#E8850A]/20 text-[#F5A020]">
                  <Calendar className="w-4 h-4" />
                </span>
                <span className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                  २५+
                </span>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white">अखंड ग्रंथसेवा</h3>
              <p className="text-[11px] sm:text-xs text-[#C5B4A5] leading-snug">
                १९९९ पासून अखंड सुरू असलेला समृद्ध वाचनप्रवास
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-[#236B2B]/25 text-[#48A853]">
                  <BookOpen className="w-4 h-4" />
                </span>
                <span className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                  ५,०००+
                </span>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white">अस्सल पुस्तके</h3>
              <p className="text-[11px] sm:text-xs text-[#C5B4A5] leading-snug">
                अभिजात साहित्यापासून आधुनिक विचारवंत लेखकांपर्यंत
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-[#E8850A]/20 text-[#F5A020]">
                  <MapPin className="w-4 h-4" />
                </span>
                <span className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                  १००+
                </span>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white">ग्रंथ प्रदर्शने</h3>
              <p className="text-[11px] sm:text-xs text-[#C5B4A5] leading-snug">
                महाराष्ट्रातील प्रमुख शहरे व महाविद्यालयांत थेट संवाद
              </p>
            </div>

            <div className="p-4 sm:p-5 rounded-2xl bg-white/[0.04] border border-white/10 hover:border-[#D4AF37]/50 transition-colors space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="p-1.5 rounded-lg bg-[#236B2B]/25 text-[#48A853]">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="text-xl sm:text-3xl font-extrabold text-white tracking-tight">
                  १००%
                </span>
              </div>
              <h3 className="text-xs sm:text-sm font-bold text-white">अस्सल आवृत्त्या</h3>
              <p className="text-[11px] sm:text-xs text-[#C5B4A5] leading-snug">
                थेट नामांकित प्रकाशकांकडून
              </p>
            </div>
          </div>

          <div className="relative rounded-2xl bg-[#FFFDF9] text-[#1F1A16] p-6 sm:p-8 lg:p-10 shadow-xl border border-[#DED0BC]">
            <div lang="mr" className="space-y-4 max-w-3xl font-devanagari">
              <div className="flex items-center gap-2 text-[#E8850A]">
                <Quote className="w-6 h-6 rotate-180" />
                <span className="text-xs font-bold tracking-wider text-[#7D6F63]">
                  संयोजकांचे मनोगत
                </span>
              </div>

              <blockquote className="text-sm sm:text-base lg:text-lg leading-relaxed text-[#2E2620] italic">
                “पुस्तके ही केवळ पानांची जुळवाजुळव नसतात; ती मानवी मनाला घडवणारे दीपस्तंभ असतात. २५ वर्षांपूर्वी जेव्हा आम्ही ग्रंथ प्रदर्शनांची सुरुवात केली, तेव्हा प्रत्येक वाचकासाठी योग्य पुस्तक निवडणे हेच आमचे व्रत होते. आज हेच व्रत या डिजिटल दालनाच्या माध्यमातून वाचकांपर्यंत पोहोचवत आहोत.”
              </blockquote>

              <div className="pt-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#DED0BC]/70">
                <div>
                  <h4 className="font-bold text-sm text-[#1F1A16]">
                    साहित्ययात्रा ग्रंथदालन परिवार
                  </h4>
                  <p className="text-xs text-[#7D6F63]">
                    २५+ वर्षे समर्पित ग्रंथ प्रचार व संवर्धन • महाराष्ट्र
                  </p>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#236B2B]">
                  <CheckCircle2 className="w-4 h-4 text-[#236B2B]" />
                  <span>प्रमाणित ग्रंथ प्रदर्शन संयोजक</span>
                </div>
              </div>
            </div>
          </div>

          <div lang="mr" className="pt-1 space-y-3 font-devanagari">
            <p className="text-xs font-bold text-[#D4AF37] tracking-wider flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#F5A020]" />
              <span>प्रदर्शनांचे प्रमुख थांबे</span>
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {CITIES.map((city) => (
                <span
                  key={city}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/[0.07] hover:bg-white/[0.12] border border-white/15 text-[#ECE3D4] transition-colors inline-flex items-center gap-1.5"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#F5A020]" aria-hidden="true" />
                  <span>{city}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-2">
            <Link href="/about">
              <Button
                variant="primary"
                size="md"
                className="bg-[#E8850A] text-white hover:bg-[#D47500] font-bold shadow-lg"
              >
                <span>Our Story</span>
                <ArrowRight className="w-4 h-4 ml-1.5" />
              </Button>
            </Link>

            <Link href="/collections/marathi-books">
              <Button
                variant="outline"
                size="md"
                className="text-white border-white/30 bg-white/10 hover:bg-white/20 backdrop-blur-xs font-medium"
              >
                <span>Browse Marathi Books</span>
              </Button>
            </Link>

            <a
              href="https://www.facebook.com/SahityaYatraShop"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs sm:text-sm font-semibold text-[#F5A020] hover:underline sm:ml-auto py-1"
            >
              Facebook: /SahityaYatraShop ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
