import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { COLLECTIONS_META } from "@/lib/collections";
import {
  Layers,
  Flame,
  Globe,
  Feather,
  UserCheck,
  Compass,
  Smile,
  BookOpen,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "साहित्ययात्रा दालनातील मराठी व इंग्रजी साहित्याचे विषयवार विशेष संग्रह.",
  alternates: {
    canonical: "/collections",
  },
};

const COLLECTION_VISUALS: Record<string, { icon: LucideIcon; color: string }> = {
  "marathi-books": {
    icon: Flame,
    color: "bg-[#FFF3E0] border-[#F5A020]/40 text-[#C06B00]",
  },
  "english-books": {
    icon: Globe,
    color: "bg-[#F0E8D8] border-[#DED0BC] text-[#5C4E42]",
  },
  poetry: {
    icon: Feather,
    color: "bg-[#E8F5E9] border-[#43A047]/30 text-[#2E7D32]",
  },
  biography: {
    icon: UserCheck,
    color: "bg-[#FFF8E1] border-[#FFB300]/30 text-[#B78103]",
  },
  history: {
    icon: Compass,
    color: "bg-[#EFEBE9] border-[#8D6E63]/30 text-[#5D4037]",
  },
  fiction: {
    icon: BookOpen,
    color: "bg-[#EDE7F6] border-[#7E57C2]/30 text-[#512DA8]",
  },
  children: {
    icon: Smile,
    color: "bg-[#E0F7FA] border-[#00ACC1]/30 text-[#00838F]",
  },
  classics: {
    icon: Layers,
    color: "bg-[#FCE4EC] border-[#E91E63]/30 text-[#AD1457]",
  },
};

export default function CollectionsPage() {
  return (
    <div className="container-site py-8 sm:py-12 space-y-8">
      <div className="space-y-2 border-b border-[#DED0BC] pb-6">
        <Badge variant="saffron" size="sm">
          <Layers className="w-3.5 h-3.5 mr-1" />
          Curated Collections
        </Badge>
        <h1
          lang="mr"
          className="text-2xl sm:text-4xl font-bold text-[#2E2620] font-devanagari"
        >
          साहित्य संग्रह
        </h1>
        <p
          lang="mr"
          className="text-xs sm:text-sm text-[#5C4E42] max-w-2xl font-devanagari"
        >
          विविध विषयानुसार व साहित्य प्रकारानुसार निवडलेली पुस्तके सहज शोधा.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        {COLLECTIONS_META.map((col) => {
          const visual = COLLECTION_VISUALS[col.slug] ?? {
            icon: Layers,
            color: "bg-[#F0E8D8] border-[#DED0BC] text-[#5C4E42]",
          };
          const Icon = visual.icon;

          return (
            <Link
              key={col.slug}
              href={`/collections/${col.slug}`}
              className="p-6 rounded-2xl bg-white border border-[#DED0BC] hover:border-[#E8850A] hover:shadow-md transition-all duration-200 flex flex-col justify-between group"
            >
              <div className="space-y-3">
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center ${visual.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h2
                  lang="mr"
                  className="text-lg font-bold text-[#2E2620] group-hover:text-[#E8850A] transition-colors font-devanagari"
                >
                  {col.titleMr}
                </h2>
                <p
                  lang="mr"
                  className="text-xs text-[#5C4E42] leading-relaxed font-devanagari"
                >
                  {col.descMr}
                </p>
              </div>

              <div className="pt-4 mt-2 border-t border-[#DED0BC]/40 flex items-center justify-between text-xs font-bold text-[#E8850A]">
                <span>View Books</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
