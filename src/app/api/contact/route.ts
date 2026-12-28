import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientIp, verifySameOrigin } from "@/lib/rateLimit";

const ALLOWED_TOPICS = new Set([
  "topicGeneral",
  "topicOrder",
  "topicRareBook",
  "topicDataPrivacy",
]);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const TOPIC_LABELS: Record<string, string> = {
  topicGeneral: "General Inquiry",
  topicOrder: "Order & Delivery Support",
  topicRareBook: "Rare Book Request",
  topicDataPrivacy: "DPDP Act Data / Privacy Request",
};

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  topic?: unknown;
  message?: unknown;
  consent?: unknown;
  website?: unknown; // Honeypot field
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "FORBIDDEN_ORIGIN" }, { status: 403 });
  }

  const ip = getClientIp(request);
  const rate = await checkRateLimit(`rl:contact:${ip}`, 5, 600);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "RATE_LIMITED", retryAfter: rate.retryAfter },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfter) },
      }
    );
  }

  let body: ContactPayload;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  // Bot honeypot trap
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ error: "INVALID_SUBMISSION" }, { status: 400 });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const topic = typeof body.topic === "string" ? body.topic : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";
  const consent = body.consent === true;

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: "INVALID_NAME" }, { status: 422 });
  }
  if (email.length > 254 || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "INVALID_EMAIL" }, { status: 422 });
  }
  if (!ALLOWED_TOPICS.has(topic)) {
    return NextResponse.json({ error: "INVALID_TOPIC" }, { status: 422 });
  }
  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json({ error: "INVALID_MESSAGE" }, { status: 422 });
  }
  if (!consent) {
    return NextResponse.json({ error: "CONSENT_REQUIRED" }, { status: 422 });
  }

  const resendApiKey = process.env.RESEND_API_KEY;
  const destinationEmail = process.env.CONTACT_FORM_DESTINATION;
  const fromEmail = process.env.RESEND_FROM_EMAIL || "onboarding@resend.dev";
  const webhookUrl = process.env.CONTACT_FORM_WEBHOOK_URL;

  const topicLabel = TOPIC_LABELS[topic] || "General Inquiry";

  // Option 1: Deliver via Resend API
  if (resendApiKey && destinationEmail) {
    try {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: `SahityaYatra Contact <${fromEmail}>`,
          to: [destinationEmail],
          reply_to: email,
          subject: `[SahityaYatra] ${topicLabel} from ${name}`,
          text: [
            `Topic: ${topicLabel}`,
            `Name: ${name}`,
            `Email: ${email}`,
            `Consent Confirmed: Yes`,
            "",
            "Message:",
            message,
          ].join("\n"),
        }),
      });

      if (!resendRes.ok) {
        console.error("Resend contact delivery failed:", resendRes.status);
        return NextResponse.json({ error: "DELIVERY_FAILED" }, { status: 502 });
      }

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Resend contact fetch error:", err);
      return NextResponse.json({ error: "DELIVERY_FAILED" }, { status: 502 });
    }
  }

  // Option 2: Deliver via configured HTTPS webhook (e.g., Formspree / Make / n8n)
  if (webhookUrl) {
    try {
      const parsed = new URL(webhookUrl);
      if (parsed.protocol !== "https:") {
        return NextResponse.json({ error: "UNSAFE_WEBHOOK" }, { status: 500 });
      }

      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          topic: topicLabel,
          message,
          consent: true,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        console.error("Webhook contact delivery failed:", webhookRes.status);
        return NextResponse.json({ error: "DELIVERY_FAILED" }, { status: 502 });
      }

      return NextResponse.json({ ok: true });
    } catch (err) {
      console.error("Webhook contact fetch error:", err);
      return NextResponse.json({ error: "DELIVERY_FAILED" }, { status: 502 });
    }
  }

  // Never pretend a submission succeeded when no email/webhook handler is configured
  return NextResponse.json({ error: "NOT_CONFIGURED" }, { status: 503 });
}
