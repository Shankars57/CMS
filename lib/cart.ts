import { cookies } from "next/headers";
import { prisma } from "@/lib/prisma";
import { getProductById } from "@/lib/cms";

const CART_COOKIE = "commerce_cart";
const TEST_USER_EMAIL = "test.user@example.com";

type CookieCart = Record<string, number>;

function readCookieCart(): CookieCart {
  const raw = cookies().get(CART_COOKIE)?.value;
  if (!raw) return {};
  try {
    return JSON.parse(Buffer.from(raw, "base64url").toString("utf8")) as CookieCart;
  } catch {
    return {};
  }
}

function writeCookieCart(cart: CookieCart) {
  cookies().set(CART_COOKIE, Buffer.from(JSON.stringify(cart)).toString("base64url"), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
}

async function getSeedUserCart() {
  if (!process.env.DATABASE_URL) {
    return null;
  }

  try {
    const user = await prisma.user.findUnique({ where: { email: TEST_USER_EMAIL } });
    if (!user) return null;
    return prisma.cart.upsert({
      where: { id: "seed-cart-test-user" },
      update: { userId: user.id },
      create: { id: "seed-cart-test-user", userId: user.id }
    });
  } catch {
    return null;
  }
}

export async function addToCart(productId: string, quantity = 1) {
  const product = await getProductById(productId);
  if (!product) {
    throw new Error("Product not found");
  }

  const nextQuantity = Math.max(1, quantity);
  const cart = await getSeedUserCart();
  if (cart) {
    await prisma.cartItem.upsert({
      where: { cartId_productId: { cartId: cart.id, productId } },
      update: { quantity: { increment: nextQuantity } },
      create: { cartId: cart.id, productId, quantity: nextQuantity }
    });
    return getCart();
  }

  const cookieCart = readCookieCart();
  cookieCart[productId] = (cookieCart[productId] ?? 0) + nextQuantity;
  writeCookieCart(cookieCart);
  return getCart();
}

export async function getCart() {
  const cart = await getSeedUserCart();
  if (cart) {
    const items = await prisma.cartItem.findMany({
      where: { cartId: cart.id },
      include: { product: true },
      orderBy: { product: { name: "asc" } }
    });
    const normalized = items.map((item) => ({
      productId: item.productId,
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    }));
    return {
      items: normalized,
      total: normalized.reduce((sum, item) => sum + item.price * item.quantity, 0)
    };
  }

  const cookieCart = readCookieCart();
  const items = [];
  for (const [productId, quantity] of Object.entries(cookieCart)) {
    const product = await getProductById(productId);
    if (product) {
      items.push({ productId, name: product.name, price: product.price, quantity });
    }
  }
  return { items, total: items.reduce((sum, item) => sum + item.price * item.quantity, 0) };
}

export async function clearCart() {
  const cart = await getSeedUserCart();
  if (cart) {
    await prisma.cartItem.deleteMany({ where: { cartId: cart.id } });
  }
  writeCookieCart({});
}
