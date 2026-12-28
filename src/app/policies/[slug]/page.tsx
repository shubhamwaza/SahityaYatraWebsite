import React from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import { ShieldCheck, ArrowLeft } from "lucide-react";

type Props = {
  params: Promise<{ slug: string }>;
};

interface PolicyContent {
  title: string;
  lastUpdated: string;
  sections: { heading: string; body: string }[];
}

const policiesData: Record<string, PolicyContent> = {
  privacy: {
    title: "Privacy Policy",
    lastUpdated: "27 October 2026",
    sections: [
      {
        heading: "1. Data Fiduciary & Legal Standing (DPDP Act 2023)",
        body: "SahityaYatra Books & Exhibitions acts as a Data Fiduciary under India's Digital Personal Data Protection Act, 2023 (DPDP Act) and the Information Technology Act, 2000 (Section 43A and SPDI Rules 2011). Our registered office is located at Sadashiv Peth, Pune, Maharashtra 411030, India. We are dedicated to maintaining strict confidentiality, data security, and consumer privacy.",
      },
      {
        heading: "2. Data Minimization & Categories of Data Collected",
        body: "Under our strict Data Minimization principle, we collect only the minimum personal data strictly necessary to fulfill your book purchases, provide legal tax invoices, and arrange courier delivery: (a) Full Name, (b) Accurate postal Delivery Address with PIN code, (c) Mobile Phone Number (strictly for courier delivery dispatch and SMS tracking), and (d) Email Address (for order receipts and dispatch updates). We do not collect biometric, sensitive personal, or unnecessary background data.",
      },
      {
        heading: "3. Payment Security & Zero Raw Card Data Storage",
        body: "SahityaYatra does NOT store, process, or retain any customer credit/debit card numbers, CVVs, or Net Banking passwords on its servers. All payments are processed directly via certified, PCI-DSS Level 1 compliant payment gateways (Shopify Payments / Razorpay / UPI) utilizing industry-standard TLS 1.3 cryptographic encryption.",
      },
      {
        heading: "4. Zero Data Monetization & Authorized Logistics Processors",
        body: "We strictly DO NOT sell, rent, monetize, or trade your personal information with data brokers, marketing agencies, or advertisers. Delivery information is shared solely with designated logistics partners (India Post, Shiprocket, trusted registered couriers) and our commerce infrastructure host (Shopify Inc.) under strict confidentiality agreements to execute physical parcel dispatch.",
      },
      {
        heading: "5. Children's Data & Parental Consent (DPDP Act Sec 9)",
        body: "In accordance with Section 9 of the DPDP Act, 2023, SahityaYatra does not knowingly collect or process personal data of children under 18 years of age without verifiable parental or guardian consent. While we curate wholesome children's literature, all purchases and inquiries must be executed by parents, guardians, or adults. Any inadvertent minor data reported by a parent will be immediately and permanently erased.",
      },
      {
        heading: "6. Right to Data Erasure & Data Subject Access (DPDP Act / GDPR)",
        body: "Under the DPDP Act, 2023 and global data protection standards, users enjoy full statutory rights: (1) Right to access a summary of personal data held, (2) Right to correction of inaccurate data, (3) Right to complete, permanent data erasure / deletion, (4) Right to withdraw consent, and (5) Right to grievance redressal. You can submit a request directly via the 'Data Deletion / Privacy Request' topic on our Contact page or email grievance@sahityayatra.com. Verified requests are fulfilled within 30 days.",
      },
      {
        heading: "7. Statutory Grievance Redressal Officer (IT Rules 2021)",
        body: "In compliance with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021 and Section 12 of the DPDP Act, 2023, our designated Grievance Officer is:\n• Officer: Grievance Redressal Officer\n• Organization: SahityaYatra Books & Exhibitions\n• Address: Sadashiv Peth, Tilak Road, Pune, Maharashtra 411030, India\n• Email: grievance@sahityayatra.com\n• Response time: Acknowledgment within 48 hours; resolution within 30 days.",
      },
      {
        heading: "8. Transparent Email Communications & Unsubscribe Policy",
        body: "We respect your inbox. Transactional emails (invoices, dispatch tracking) are strictly separated from exhibition newsletters. Any promotional announcement sent by SahityaYatra contains a conspicuous, one-click Unsubscribe link at the bottom of the email. You may also opt out at any time by emailing contact@sahityayatra.com with the subject line 'Unsubscribe', processed within 48 hours.",
      },
    ],
  },
  terms: {
    title: "Terms of Service",
    lastUpdated: "27 October 2026",
    sections: [
      {
        heading: "1. Acceptance of Terms & Eligibility",
        body: "By accessing, browsing, or purchasing from SahityaYatra, you agree to be bound by these Terms of Service. You affirm that you are at least 18 years old or are using the platform under the active supervision of a parent or legal guardian.",
      },
      {
        heading: "2. Authentic Publisher Editions & Intellectual Property",
        body: "SahityaYatra acts as an authorized bookseller representing recognized publishers. All book titles, covers, literary contents, and author trademarks remain the intellectual property of their respective creators and publishing houses. The SahityaYatra name, logo, motifs, and editorial designs are protected under Indian trademark and copyright statutes.",
      },
      {
        heading: "3. Transparent Pricing & Protection Against Pricing Errors",
        body: "Under the Consumer Protection (E-Commerce) Rules, 2020, all prices are displayed in Indian Rupees (INR) and are fully inclusive of all applicable taxes. In the event of a typographical or clerical error in pricing, SahityaYatra reserves the right to cancel the order prior to parcel dispatch and issue an immediate 100% full refund.",
      },
      {
        heading: "4. Prohibition of Dark Patterns & Consumer Protection",
        body: "In accordance with the Guidelines for Prevention and Regulation of Dark Patterns, 2023 issued by the Central Consumer Protection Authority (CCPA), SahityaYatra guarantees: zero false scarcity countdowns, zero drip pricing, zero disguised fees, and zero pre-ticked opt-in checkboxes. All transactions are fully transparent.",
      },
      {
        heading: "5. Order Acceptance & Pre-Dispatch Cancellation",
        body: "A sales contract is concluded once the parcel has been dispatched and tracking information generated. Customers retain the right to cancel any order prior to physical dispatch for an immediate, no-fee 100% refund by contacting customer support.",
      },
      {
        heading: "6. Limitation of Liability & Force Majeure",
        body: "To the maximum extent permitted by applicable Indian law, SahityaYatra's total liability for any claim shall not exceed the actual purchase price paid by the customer for the specific book in dispute. We are not liable for transit delays caused by natural calamities, weather disruptions, or courier operational strikes (Force Majeure).",
      },
      {
        heading: "7. Governing Law & Dispute Jurisdiction",
        body: "These Terms of Service are governed by and construed in accordance with the laws of the Republic of India. Any legal dispute, arbitration, or proceeding shall be subject to the exclusive jurisdiction of the competent civil courts in Pune, Maharashtra, India.",
      },
    ],
  },
  returns: {
    title: "Returns & Refund Policy",
    lastUpdated: "27 October 2026",
    sections: [
      {
        heading: "1. 7-Day Return & Replacement Guarantee",
        body: "We inspect every copy with care. If you receive a book with misprinted pages, binding defects, transit damage, or an incorrect title, you are covered by our 7-day return guarantee. Please notify us within 48 hours of delivery with clear photographs at contact@sahityayatra.com.",
      },
      {
        heading: "2. Free Replacement or 100% Full Refund Choice",
        body: "At the customer's choice, SahityaYatra will either dispatch a fresh, authentic replacement copy at zero additional cost (we bear all courier charges) or process a 100% full refund directly to the original payment source. We charge ZERO restocking fees and ZERO return processing penalties.",
      },
      {
        heading: "3. Refund Settlement Timelines (RBI Mandated)",
        body: "Once approved, refunds are credited back to your original payment method (UPI, Net Banking, Credit/Debit Card) within 5 to 7 business days, strictly conforming to Reserve Bank of India (RBI) turnaround benchmarks.",
      },
      {
        heading: "4. Instant Cancellation Prior to Dispatch",
        body: "You may cancel any order before physical courier dispatch for an immediate, no-questions-asked 100% refund. Simply message our support team with your order reference.",
      },
    ],
  },
  shipping: {
    title: "Shipping & Delivery Policy",
    lastUpdated: "27 October 2026",
    sections: [
      {
        heading: "1. Comprehensive All-India Delivery Coverage",
        body: "SahityaYatra ships books across 19,000+ PIN codes in all Indian states and Union Territories utilizing trusted registered courier aggregators and India Post Speed Post services.",
      },
      {
        heading: "2. Damage-Proof Archival Packaging",
        body: "To prevent corner bumping, spine wear, or moisture damage during transit, books are packed in heavy-duty multi-layer bubble wrap and waterproof security envelopes.",
      },
      {
        heading: "3. Dispatch Timelines & Doorstep Delivery Estimates",
        body: "Orders are prepared and dispatched within 1 to 2 business days. Estimated delivery takes 3–5 business days within Maharashtra and 4–7 business days across other Indian states. A tracking link is dispatched via SMS and email immediately upon carrier handover.",
      },
      {
        heading: "4. Free Delivery Threshold & Transparent Shipping Fees",
        body: "Free shipping is automatically applied on all orders of ₹500 or more across India. For orders under ₹500, a modest flat courier fee (₹40 to ₹60 depending on weight/distance) is calculated transparently before checkout. There are zero hidden handling charges.",
      },
    ],
  },
  cookies: {
    title: "Cookie Policy",
    lastUpdated: "27 October 2026",
    sections: [
      {
        heading: "1. What Are Cookies & Our Privacy-First Approach",
        body: "Cookies are small text files placed on your device to ensure smooth website operation. SahityaYatra strictly adheres to a privacy-first approach: we use essential storage exclusively to support your reading experience, preserve your shopping cart, and remember your cookie consent decision. We do not deploy invasive cross-site tracking cookies.",
      },
      {
        heading: "2. Categories of Cookies We Use",
        body: "• Strictly Necessary Cookies: Essential for maintaining your cart, session security, and checkout tokens (Shopify storefront token). These cannot be disabled.\n• Preference Cookies: Remember your cookie consent decision.\n• Diagnostic / Performance Cookies (Opt-in only): Collect anonymized aggregate metrics to monitor page load speeds without identifying individual visitors.",
      },
      {
        heading: "3. Managing and Withdrawing Cookie Consent",
        body: "You have complete control over your cookies. You can accept or decline non-essential cookies at any time via our Cookie Consent banner or by clicking 'Cookie Preferences' in our website footer. You can also block or clear cookies via your browser settings (Chrome, Safari, Firefox, Edge).",
      },
      {
        heading: "4. Third-Party Technologies & Font Privacy",
        body: "Payment transactions are secured via Shopify's certified infrastructure. Web fonts (Mukta and IBM Plex Sans) are bundled through Next.js font optimization, eliminating external user IP tracking by third parties.",
      },
    ],
  },
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const policy = policiesData[slug];
  if (!policy) return { title: "Policy" };

  return {
    title: policy.title,
    description: `Official ${policy.title} of SahityaYatra Bookstore.`,
    alternates: {
      canonical: `/policies/${slug}`,
    },
  };
}

export function generateStaticParams() {
  return Object.keys(policiesData).map((slug) => ({ slug }));
}

export default async function PolicyPage({ params }: Props) {
  const { slug } = await params;
  const policy = policiesData[slug];

  if (!policy) {
    notFound();
  }

  return (
    <div className="container-site py-8 sm:py-16 max-w-3xl space-y-8">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C7B6E] hover:text-[#2E2620]"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Home</span>
        </Link>
      </div>

      <div className="space-y-2 border-b border-[#DED0BC] pb-6">
        <Badge variant="saffron" size="sm">
          <ShieldCheck className="w-3.5 h-3.5 mr-1" />
          Official Policy
        </Badge>
        <h1 className="text-2xl sm:text-4xl font-bold text-[#2E2620]">
          {policy.title}
        </h1>
        <p className="text-xs text-[#8C7B6E]">
          Last updated: {policy.lastUpdated}
        </p>
      </div>

      <div className="space-y-6">
        {policy.sections.map((section, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-white border border-[#DED0BC] space-y-2 shadow-2xs"
          >
            <h2 className="text-base sm:text-lg font-bold text-[#2E2620]">
              {section.heading}
            </h2>
            <p className="text-xs sm:text-sm text-[#5C4E42] leading-relaxed whitespace-pre-line">
              {section.body}
            </p>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl bg-[#F0E8D8] text-xs text-[#5C4E42] flex items-center justify-between gap-4">
        <span>Have questions about this policy? Please contact our team.</span>
        <Link
          href="/contact"
          className="font-bold text-[#E8850A] hover:underline shrink-0"
        >
          Contact Us →
        </Link>
      </div>
    </div>
  );
}
