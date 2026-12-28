import React from "react";
import type { Metadata } from "next";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  BookOpen,
  HeartHandshake,
  ShieldCheck,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us — आमच्याबद्दल",
  description:
    "साहित्ययात्रा ग्रंथदालनाची परंपरा, ग्रंथ प्रदर्शनांचा इतिहास आणि वाचन संस्कृती.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div
      lang="mr"
      className="container-site py-8 sm:py-16 space-y-12 max-w-4xl font-devanagari"
    >
      <div className="space-y-3 text-center max-w-2xl mx-auto">
        <Badge variant="saffron" size="sm">
          <BookOpen className="w-3.5 h-3.5 mr-1" />
          आमची ग्रंथगाथा
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#2E2620]">
          साहित्ययात्रा विषयी
        </h1>
        <p className="text-sm sm:text-base text-[#5C4E42]">
          ग्रंथ प्रदर्शनांच्या प्रत्यक्ष संवादातून वाचकांच्या घरात पुस्तकांचे
          दालन.
        </p>
      </div>

      <div className="p-6 sm:p-10 rounded-2xl bg-white border border-[#DED0BC] space-y-6 text-[#5C4E42] text-sm sm:text-base leading-relaxed shadow-2xs">
        <h2 className="text-xl sm:text-2xl font-bold text-[#2E2620]">
          प्रदर्शनांच्या परंपरेतून जन्मलेले डिजिटल दालन
        </h2>

        <p>
          साहित्ययात्रा ही केवळ पुस्तकांची विक्री करणारी वेबसाइट नाही, तर अनेक
          वर्षांपासून राज्यभरात आयोजित केलेल्या ग्रंथ प्रदर्शनांच्या अनुभवातून
          वाचकांच्या आवडीनिवडी, गरजा आणि अभिरुची समजून घेतलेली एक आपुलकीची
          संस्था आहे.
        </p>

        <p>
          आमच्या प्रत्यक्ष कॅटलॉगमध्ये 5,000 ते 6,000 पुस्तकांचा खजिना आहे. या
          ऑनलाइन दालनाद्वारे, आम्ही सुरुवातीला अत्यंत निवडक आणि दर्जेदार पुस्तके
          घेऊन आलो आहोत, जेणेकरून वाचकांना चांगल्या पुस्तकांपर्यंत पोहोचणे अधिक
          सोपे व्हावे.
        </p>

        <div className="p-5 rounded-xl bg-[#F8F4EC] border-l-4 border-[#E8850A] space-y-2">
          <p className="font-bold text-[#2E2620] text-base">आमचे मुख्य तत्त्व</p>
          <p className="italic text-xs sm:text-sm text-[#5C4E42]">
            ‘वाचकांना योग्य पुस्तक शोधण्यास मदत करणे, ते काय विकत घेत आहेत हे
            स्पष्टपणे समजणे, आणि संपूर्ण विश्वासाने खरेदी पूर्ण करणे.’
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-xl bg-white border border-[#DED0BC] space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#E8850A]/10 text-[#E8850A] flex items-center justify-center">
            <BookOpen className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#2E2620]">निवडक वाचन</h3>
          <p className="text-xs text-[#5C4E42] leading-relaxed">
            केवळ पुस्तकांची संख्या वाढवणे नव्हे, तर खरोखर मोलाचे साहित्य
            वाचकांपर्यंत पोहोचवणे.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-white border border-[#DED0BC] space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#2E7D32]/10 text-[#2E7D32] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#2E2620]">विश्वसनीय माहिती</h3>
          <p className="text-xs text-[#5C4E42] leading-relaxed">
            प्रत्येक पुस्तकाचे मूळ नाव, लेखक, प्रकाशक आणि माहितीची सत्यता
            पडताळलेली.
          </p>
        </div>

        <div className="p-6 rounded-xl bg-white border border-[#DED0BC] space-y-3">
          <div className="w-10 h-10 rounded-lg bg-[#3F51B5]/10 text-[#3F51B5] flex items-center justify-center">
            <HeartHandshake className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-[#2E2620]">वाचक नाते</h3>
          <p className="text-xs text-[#5C4E42] leading-relaxed">
            प्रदर्शनांच्या प्रत्यक्ष नात्याप्रमाणे ऑनलाइन ग्राहकांशी प्रामाणिक
            संवाद.
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-[#2E2620] text-white flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold">आमच्या फेसबुक पेजला भेट द्या</h3>
          <p className="text-xs text-[#DED0BC]">
            नवीन पुस्तके, प्रदर्शने व कार्यक्रमांचे अपडेट्स मिळवा.
          </p>
        </div>

        <a
          href="https://www.facebook.com/SahityaYatraShop"
          target="_blank"
          rel="noopener noreferrer"
          className="font-sans"
        >
          <Button variant="primary" size="md">
            <span>Facebook: /SahityaYatraShop ↗</span>
          </Button>
        </a>
      </div>
    </div>
  );
}
