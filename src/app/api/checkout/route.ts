import { NextRequest, NextResponse } from "next/server";
import { createShopifyCheckoutCart } from "@/lib/shopify/queries";
import { isShopifyConfigured } from "@/lib/shopify/client";
import { checkRateLimit, getClientIp, verifySameOrigin } from "@/lib/rateLimit";

const VARIANT_GID_REGEX = /^gid:\/\/shopify\/ProductVariant\/\d+$/;

interface CheckoutLineInput {
  variantId?: unknown;
  quantity?: unknown;
}

export async function POST(request: NextRequest) {
  if (!verifySameOrigin(request)) {
    return NextResponse.json({ error: "FORBIDDEN_ORIGIN" }, { status: 403 });
  }

  const ip = getClientIp(request);
  const rate = await checkRateLimit(`rl:checkout:${ip}`, 20, 300);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "RATE_LIMITED", retryAfter: rate.retryAfter },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfter) },
      }
    );
  }

  if (!isShopifyConfigured()) {
    return NextResponse.json(
      { error: "SHOPIFY_NOT_CONFIGURED" },
      { status: 503 }
    );
  }

  let payload: { lines?: unknown };
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (!Array.isArray(payload.lines) || payload.lines.length === 0 || payload.lines.length > 50) {
    return NextResponse.json({ error: "INVALID_CART_LINES" }, { status: 422 });
  }

  const validatedLines: Array<{ merchandiseId: string; quantity: number }> = [];

  for (const rawLine of payload.lines as CheckoutLineInput[]) {
    if (
      typeof rawLine?.variantId !== "string" ||
      !VARIANT_GID_REGEX.test(rawLine.variantId) ||
      typeof rawLine?.quantity !== "number" ||
      !Number.isInteger(rawLine.quantity) ||
      rawLine.quantity < 1 ||
      rawLine.quantity > 99
    ) {
      return NextResponse.json({ error: "INVALID_LINE_ITEM" }, { status: 422 });
    }

    validatedLines.push({
      merchandiseId: rawLine.variantId,
      quantity: rawLine.quantity,
    });
  }

  const result = await createShopifyCheckoutCart(validatedLines);
  if (!result.cart?.checkoutUrl) {
    return NextResponse.json(
      { error: "CHECKOUT_CREATION_FAILED", message: result.error },
      { status: 502 }
    );
  }

  // Validate checkoutUrl uses HTTPS before forwarding it to browser redirect
  try {
    const parsedUrl = new URL(result.cart.checkoutUrl);
    if (parsedUrl.protocol !== "https:") {
      return NextResponse.json({ error: "UNSAFE_CHECKOUT_URL" }, { status: 502 });
    }
  } catch {
    return NextResponse.json({ error: "INVALID_CHECKOUT_URL" }, { status: 502 });
  }

  return NextResponse.json({
    checkoutUrl: result.cart.checkoutUrl,
    cartId: result.cart.id,
  });
}
