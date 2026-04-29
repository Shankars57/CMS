import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { canUseStripeApi, getStripe } from "@/lib/stripe";
import { getCart } from "@/lib/cart";

const checkoutSchema = z.object({
  email: z.string().email().optional(),
  items: z
    .array(
      z.object({
        productId: z.string(),
        name: z.string(),
        price: z.number().int().positive(),
        quantity: z.number().int().positive()
      })
    )
    .optional()
});

export async function POST(request: NextRequest) {
  const parsed = checkoutSchema.safeParse(await request.json());
  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid checkout payload" }, { status: 400 });
  }

  const cart = await getCart();
  const items = parsed.data.items?.length ? parsed.data.items : cart.items;
  if (items.length === 0) {
    return NextResponse.json({ message: "Cart is empty" }, { status: 400 });
  }

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? request.nextUrl.origin;

  if (!canUseStripeApi()) {
    return NextResponse.json({
      sessionId: `cs_test_mock_${Date.now()}`,
      url: null,
      mode: "mock"
    });
  }

  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: parsed.data.email,
    success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${siteUrl}/cancel`,
    metadata: {
      productIds: items.map((item) => item.productId).join(","),
      quantities: items.map((item) => item.quantity).join(",")
    },
    line_items: items.map((item) => ({
      quantity: item.quantity,
      price_data: {
        currency: "usd",
        unit_amount: item.price,
        product_data: {
          name: item.name
        }
      }
    }))
  });

  return NextResponse.json({ sessionId: session.id, url: session.url });
}
