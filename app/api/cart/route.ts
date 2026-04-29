import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addToCart, getCart } from "@/lib/cart";

const cartSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().positive().default(1)
});

export async function GET() {
  const cart = await getCart();
  return NextResponse.json(cart);
}

export async function POST(request: NextRequest) {
  const body = cartSchema.safeParse(await request.json());
  if (!body.success) {
    return NextResponse.json({ message: "Invalid cart payload" }, { status: 400 });
  }

  try {
    const cart = await addToCart(body.data.productId, body.data.quantity);
    return NextResponse.json(cart);
  } catch (error) {
    return NextResponse.json({ message: error instanceof Error ? error.message : "Cart update failed" }, { status: 404 });
  }
}
