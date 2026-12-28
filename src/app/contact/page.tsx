import React from "react";
import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { Badge } from "@/components/ui/Badge";
import { MapPin, MessageSquare } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with SahityaYatra for book orders, exhibition schedules, rare book requests, or privacy inquiries.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <div className="container-site py-8 sm:py-16 max-w-4xl space-y-12">
      <div className="text-center space-y-3 max-w-xl mx-auto">
        <Badge variant="saffron" size="sm">
          <MessageSquare className="w-3.5 h-3.5 mr-1" />
          Get in Touch
        </Badge>
        <h1 className="text-3xl sm:text-5xl font-bold text-[#2E2620]">
          Contact Us
        </h1>
        <p className="text-xs sm:text-sm text-[#5C4E42]">
          Have a question about an order, exhibition schedules, or looking for a
          rare book? Send us a message directly below.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <div className="md:col-span-5 space-y-4">
          <div className="p-6 rounded-2xl bg-white border border-[#DED0BC] space-y-4 shadow-2xs">
            <h2 className="text-lg font-bold text-[#2E2620]">
              Direct Channels
            </h2>

            <div className="space-y-3 text-xs sm:text-sm text-[#5C4E42]">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E8850A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#2E2620]">Service Region</p>
                  <p className="text-xs text-[#8C7B6E]">
                    Maharashtra &amp; Pan-India Doorstep Delivery
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 text-[#E8850A] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-[#2E2620]">Facebook</p>
                  <a
                    href="https://www.facebook.com/SahityaYatraShop"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#E8850A] hover:underline"
                  >
                    /SahityaYatraShop ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#F0E8D8] border border-[#DED0BC] space-y-2 text-xs text-[#5C4E42]">
            <p className="font-bold text-[#2E2620]">Book Exhibitions</p>
            <p>
              Follow our Facebook page for upcoming exhibition schedules, book
              fairs, and stall announcements across Maharashtra.
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
