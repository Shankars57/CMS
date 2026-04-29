import { OrderStatus } from "@prisma/client";
import { prisma } from "@/lib/prisma";

const TEST_USER_EMAIL = "test.user@example.com";

export async function createPaidOrder(input: {
  sessionId: string;
  paymentIntent?: string | null;
  email?: string | null;
  items: Array<{ productId: string; quantity: number; price: number }>;
}) {
  const user = await prisma.user.findUnique({ where: { email: input.email ?? TEST_USER_EMAIL } });
  if (!user) {
    throw new Error("Seed user not found");
  }

  const total = input.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return prisma.order.upsert({
    where: { stripeCheckoutSession: input.sessionId },
    update: { status: OrderStatus.PAID, stripePaymentIntent: input.paymentIntent ?? undefined },
    create: {
      userId: user.id,
      email: user.email,
      total,
      status: OrderStatus.PAID,
      stripeCheckoutSession: input.sessionId,
      stripePaymentIntent: input.paymentIntent,
      items: {
        create: input.items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price
        }))
      }
    }
  });
}
