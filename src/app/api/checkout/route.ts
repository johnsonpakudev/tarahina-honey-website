import { NextResponse } from "next/server";
import {
  PRODUCT_NAME,
  findOceanEdition,
  findPackage,
  skuId,
} from "@/lib/product-data";
import { getAppUrl, getStripe } from "@/lib/stripe";

type CheckoutItemInput = {
  skuId?: string;
  oceanEditionId?: string;
  packageId?: string;
  qty?: number;
};

type CheckoutBody = {
  items?: CheckoutItemInput[];
  gift?: {
    message?: string;
    wrapNote?: boolean;
  } | null;
};

export async function POST(request: Request) {
  const stripe = getStripe();
  if (!stripe) {
    return NextResponse.json(
      {
        error:
          "Checkout is not configured yet. Add STRIPE_SECRET_KEY to the project environment, then try again.",
      },
      { status: 503 },
    );
  }

  let body: CheckoutBody;
  try {
    body = (await request.json()) as CheckoutBody;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const rawItems = Array.isArray(body.items) ? body.items : [];
  if (rawItems.length === 0) {
    return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  }

  const lineItems = [];
  const metadataLines: string[] = [];

  for (const item of rawItems) {
    const oceanEditionId =
      typeof item.oceanEditionId === "string" ? item.oceanEditionId : "";
    const packageId = typeof item.packageId === "string" ? item.packageId : "";
    const qty = typeof item.qty === "number" ? Math.floor(item.qty) : 0;

    if (!oceanEditionId || !packageId || qty < 1 || qty > 20) {
      return NextResponse.json(
        { error: "One or more bag items are invalid." },
        { status: 400 },
      );
    }

    const ocean = findOceanEdition(oceanEditionId);
    const pkg = findPackage(packageId);

    if (ocean.id !== oceanEditionId || pkg.id !== packageId) {
      return NextResponse.json(
        { error: "Unknown ocean edition or package." },
        { status: 400 },
      );
    }

    const resolvedSku = skuId(ocean.id, pkg.id);
    if (item.skuId && item.skuId !== resolvedSku) {
      return NextResponse.json({ error: "SKU mismatch." }, { status: 400 });
    }

    const unitAmount = Math.round(pkg.price * 100);
    const productName = `${PRODUCT_NAME} — ${ocean.title} · ${pkg.name}`;

    lineItems.push({
      quantity: qty,
      price_data: {
        currency: "aud",
        unit_amount: unitAmount,
        product_data: {
          name: productName,
          description: `${pkg.detail}. ${ocean.caption}.`,
          images: [`${getAppUrl()}${ocean.image}`],
          metadata: {
            sku: resolvedSku,
            oceanEditionId: ocean.id,
            packageId: pkg.id,
          },
        },
      },
    });

    metadataLines.push(`${qty}× ${resolvedSku}`);
  }

  const giftMessage =
    body.gift && typeof body.gift.message === "string"
      ? body.gift.message.trim().slice(0, 280)
      : "";
  const wrapNote = Boolean(body.gift?.wrapNote);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      success_url: `${getAppUrl()}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${getAppUrl()}/?checkout=cancelled#reserve`,
      billing_address_collection: "required",
      shipping_address_collection: {
        allowed_countries: [
          "AU",
          "NZ",
          "US",
          "CA",
          "GB",
          "IE",
          "SG",
          "HK",
          "JP",
          "DE",
          "FR",
          "NL",
        ],
      },
      phone_number_collection: { enabled: true },
      allow_promotion_codes: false,
      line_items: lineItems,
      metadata: {
        items: metadataLines.join(" | ").slice(0, 450),
        is_gift: body.gift ? "true" : "false",
        gift_wrap_note: wrapNote ? "true" : "false",
        gift_message: giftMessage.slice(0, 450),
      },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 502 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout error", error);
    return NextResponse.json(
      { error: "Unable to create checkout session." },
      { status: 502 },
    );
  }
}
