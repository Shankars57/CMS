import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { getProductById } from "@/lib/cms";
import { createPaidOrder } from "@/lib/orders";
import { getStripe } from "@/lib/stripe";

export const dynamic = "force-dynamic";

async function buildItemsFromMetadata(metadata?: Stripe.Metadata | null) {
  const productIds = metadata?.productIds?.split(",").filter(Boolean) ?? [];
  const quantities = metadata?.quantities?.split(",").map((value) => Number(value)) ?? [];

  const items = [];
  for (const [index, productId] of productIds.entries()) {
    const product = await getProductById(productId);
    if (product) {
      items.push({
        productId,
        quantity: quantities[index] || 1,
        price: product.price
      });
    }
  }
  return items;
}

export async function POST(request: NextRequest) {
  const payload = await request.text();
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event: Stripe.Event;

  if (process.env.MOCK_STRIPE_WEBHOOKS === "true" && (!signature || webhookSecret === "whsec_replace_me")) {
    event = JSON.parse(payload) as Stripe.Event;
  } else {
    if (!signature || !webhookSecret) {
      return NextResponse.json({ message: "Missing Stripe signature" }, { status: 400 });
    }

    try {
      event = getStripe().webhooks.constructEvent(payload, signature, webhookSecret);
    } catch (error) {
      return NextResponse.json(
        { message: error instanceof Error ? error.message : "Invalid Stripe signature" },
        { status: 400 }
      );
    }
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object as Stripe.Checkout.Session;
    const items = await buildItemsFromMetadata(session.metadata);

    if (items.length > 0) {
      await createPaidOrder({
        sessionId: session.id,
        paymentIntent: typeof session.payment_intent === "string" ? session.payment_intent : null,
        email: session.customer_email,
        items
      });
    }
  }

  return NextResponse.json({ received: true });
}
