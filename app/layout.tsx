import type { Metadata } from "next";
import Link from "next/link";
import { ShoppingBag } from "lucide-react";
import "./globals.css";
import { getCart } from "@/lib/cart";

export const metadata: Metadata = {
  title: "Field & Forma Commerce",
  description: "A production-grade headless commerce demo built with Next.js 14, Prisma, Stripe, and cache tags."
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cart = await getCart();
  const count = cart.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <html lang="en">
      <body>
        <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/90 backdrop-blur">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
            <Link href="/" className="font-semibold tracking-wide text-moss">
              Field & Forma
            </Link>
            <nav className="flex items-center gap-5 text-sm font-medium">
              <Link href="/products">Catalog</Link>
              <Link href="/checkout" className="relative inline-flex items-center gap-2 rounded-md bg-ink px-3 py-2 text-white">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span data-testid="cart-item-count">{count}</span>
              </Link>
            </nav>
          </div>
        </header>
        {children}
        <footer className="border-t border-ink/10 bg-ink py-8 text-white">
          <div className="mx-auto max-w-6xl px-4 text-sm">
            Field & Forma demo commerce stack. Built for the Global Placement Program.
          </div>
        </footer>
      </body>
    </html>
  );
}
