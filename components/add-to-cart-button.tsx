"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { ShoppingCart } from "lucide-react";

export function AddToCartButton({ productId }: { productId: string }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function addToCart() {
    setLoading(true);
    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 })
      });
      if (!response.ok) throw new Error("Unable to add item");
      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      data-testid="add-to-cart-button"
      type="button"
      onClick={addToCart}
      disabled={loading}
      className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-md bg-ink px-5 py-3 font-semibold text-white disabled:opacity-60"
    >
      <ShoppingCart className="h-4 w-4" aria-hidden="true" />
      {loading ? "Adding" : "Add to Cart"}
    </button>
  );
}
