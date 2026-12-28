"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Send, CheckCircle2, ShieldCheck, AlertCircle } from "lucide-react";

export function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("topicGeneral");
  const [message, setMessage] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [submittedTopic, setSubmittedTopic] = useState("topicGeneral");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      setErrorMessage("Please enter your full name (at least 2 characters).");
      return;
    }

    if (trimmedMessage.length < 10) {
      setErrorMessage("Please enter a message of at least 10 characters.");
      return;
    }

    if (!trimmedEmail || !consent) return;

    setIsSubmitting(true);
    setErrorMessage(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          topic,
          message: trimmedMessage,
          consent,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        if (response.status === 429 || data?.error === "RATE_LIMITED") {
          setErrorMessage(
            "Too many messages sent in a short time. Please wait a few minutes before trying again."
          );
        } else if (data?.error === "NOT_CONFIGURED") {
          setErrorMessage(
            "Online contact delivery is still being connected. Please reach us directly via our Facebook page (/SahityaYatraShop) or support email."
          );
        } else {
          setErrorMessage(
            "Unable to send your message right now. Please verify your details and try again."
          );
        }
        setIsSubmitting(false);
        return;
      }

      setSubmittedTopic(topic);
      setSubmitted(true);
      setName("");
      setEmail("");
      setMessage("");
      setConsent(false);
      setWebsite("");
    } catch {
      setErrorMessage("Network error while sending message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitted) {
    const isPrivacyRequest = submittedTopic === "topicDataPrivacy";

    return (
      <div className="p-8 text-center bg-white rounded-2xl border border-[#2E7D32]/30 space-y-4">
        <div className="w-12 h-12 rounded-full bg-[#E8F5E9] text-[#2E7D32] flex items-center justify-center mx-auto">
          {isPrivacyRequest ? (
            <ShieldCheck className="w-6 h-6" />
          ) : (
            <CheckCircle2 className="w-6 h-6" />
          )}
        </div>
        <h3 className="text-lg font-bold text-[#2E2620]">
          {isPrivacyRequest
            ? "Privacy / Data Request Received"
            : "Thank you! We'll get back to you soon."}
        </h3>
        <p className="text-xs sm:text-sm text-[#5C4E42] max-w-md mx-auto leading-relaxed">
          {isPrivacyRequest
            ? "Your data deletion / erasure request has been forwarded to our team. In accordance with the DPDP Act 2023, we will verify and process your request within 30 days and confirm via email."
            : "Your message has been sent. We will get in touch with you shortly."}
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="text-xs font-bold text-[#E8850A] hover:underline cursor-pointer"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="p-6 sm:p-8 rounded-2xl bg-white border border-[#DED0BC] space-y-4 shadow-2xs"
    >
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      {errorMessage && (
        <div
          role="alert"
          className="p-3.5 rounded-xl bg-[#FFEBEE] border border-[#C62828]/30 text-[#C62828] text-xs flex items-start gap-2"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="leading-snug font-medium">{errorMessage}</p>
        </div>
      )}

      <div>
        <label
          htmlFor="contact-name"
          className="block text-xs font-bold text-[#2E2620] mb-1"
        >
          Your Name <span className="text-[#C62828]">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          required
          minLength={2}
          maxLength={120}
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Rahul Sharma"
          className="w-full px-3.5 py-2.5 bg-[#F8F4EC] border border-[#DED0BC] rounded-lg text-base sm:text-sm text-[#2E2620] focus:outline-none focus:ring-2 focus:ring-[#E8850A]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-email"
          className="block text-xs font-bold text-[#2E2620] mb-1"
        >
          Email Address <span className="text-[#C62828]">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          required
          maxLength={254}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          className="w-full px-3.5 py-2.5 bg-[#F8F4EC] border border-[#DED0BC] rounded-lg text-base sm:text-sm text-[#2E2620] focus:outline-none focus:ring-2 focus:ring-[#E8850A]"
        />
      </div>

      <div>
        <label
          htmlFor="contact-topic"
          className="block text-xs font-bold text-[#2E2620] mb-1"
        >
          Purpose of Inquiry <span className="text-[#C62828]">*</span>
        </label>
        <select
          id="contact-topic"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-[#F8F4EC] border border-[#DED0BC] rounded-lg text-base sm:text-sm text-[#2E2620] focus:outline-none focus:ring-2 focus:ring-[#E8850A]"
        >
          <option value="topicGeneral">General Inquiry</option>
          <option value="topicOrder">Order & Delivery Support</option>
          <option value="topicRareBook">Rare Book Request</option>
          <option value="topicDataPrivacy">Data Deletion / Privacy Request (DPDP Act)</option>
        </select>
        {topic === "topicDataPrivacy" && (
          <p className="text-[11px] text-[#8C7B6E] mt-1 bg-[#F0E8D8] p-2 rounded-md">
            ℹ️ Under India&apos;s DPDP Act 2023, you have the right to request access, correction, or permanent erasure of your personal data.
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="block text-xs font-bold text-[#2E2620] mb-1"
        >
          Message <span className="text-[#C62828]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          minLength={10}
          maxLength={4000}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={
            topic === "topicDataPrivacy"
              ? "Please specify your registered phone number, order references, and what personal data you want erased..."
              : "Tell us about the books you're looking for or your query..."
          }
          className="w-full px-3.5 py-2.5 bg-[#F8F4EC] border border-[#DED0BC] rounded-lg text-base sm:text-sm text-[#2E2620] focus:outline-none focus:ring-2 focus:ring-[#E8850A]"
        />
      </div>

      <div className="pt-1">
        <label className="flex items-start gap-2.5 cursor-pointer text-xs text-[#5C4E42]">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-0.5 w-4 h-4 rounded border-[#DED0BC] text-[#E8850A] focus:ring-[#E8850A] focus:ring-offset-0 accent-[#E8850A]"
          />
          <span className="leading-snug">
            I agree to the processing of my contact information in accordance with the Privacy Policy for the purpose of responding to this request.{" "}
            <Link
              href="/policies/privacy"
              target="_blank"
              className="text-[#E8850A] hover:underline font-medium"
            >
              (View Privacy Policy)
            </Link>{" "}
            <span className="text-[#C62828]">*</span>
          </span>
        </label>
      </div>

      <div className="pt-2">
        <Button
          variant="primary"
          size="lg"
          type="submit"
          isLoading={isSubmitting}
          className="w-full shadow-md"
        >
          <Send className="w-4 h-4 mr-1.5" />
          <span>Send Message</span>
        </Button>
      </div>

      <p className="text-[11px] text-[#8C7B6E] text-center pt-1">
        Your contact details are used solely to respond to your inquiry and never sold or monetized.
      </p>
    </form>
  );
}
