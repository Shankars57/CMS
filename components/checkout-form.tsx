"use client";

import { useState } from "react";
import { CreditCard } from "lucide-react";

type CartItem = {
  productId: string;
  name: string;
  price: number;
  quantity: number;
};

export function CheckoutForm({ items }: { items: CartItem[] }) {
  const [email, setEmail] = useState("test.user@example.com");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    try {
      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, items })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message ?? "Checkout failed");
      setMessage(`Checkout session created: ${data.sessionId}`);
      if (data.url) window.location.href = data.url;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Checkout failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={submit} className="mt-8 space-y-5 rounded-md border border-ink/10 bg-white p-5 shadow-soft">
      <label className="block">
        <span className="text-sm font-medium">Email</span>
        <input
          data-testid="checkout-email-input"
          type="email"
          required
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className="mt-2 w-full rounded-md border border-ink/15 px-3 py-3 outline-none focus:border-moss"
        />
      </label>
      <fieldset data-testid="checkout-shipping-address" className="grid gap-4 rounded-md border border-ink/10 p-4 sm:grid-cols-2">
        <legend className="px-2 text-sm font-medium">Shipping address</legend>
        <input required placeholder="Full name" className="rounded-md border border-ink/15 px-3 py-3 outline-none focus:border-moss" />
        <input required placeholder="City" className="rounded-md border border-ink/15 px-3 py-3 outline-none focus:border-moss" />
        <input required placeholder="Address line" className="rounded-md border border-ink/15 px-3 py-3 outline-none focus:border-moss sm:col-span-2" />
        <input required placeholder="Postal code" className="rounded-md border border-ink/15 px-3 py-3 outline-none focus:border-moss" />
        <input required placeholder="Country" className="rounded-md border border-ink/15 px-3 py-3 outline-none focus:border-moss" />
      </fieldset>
      <button
        data-testid="checkout-submit-button"
        type="submit"
        disabled={loading || items.length === 0}
        className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-moss px-5 py-3 font-semibold text-white disabled:opacity-60"
      >
        <CreditCard className="h-4 w-4" aria-hidden="true" />
        {loading ? "Creating session" : "Pay with Stripe"}
      </button>
      {message ? <p className="rounded-md bg-cloud p-3 text-sm text-ink/70">{message}</p> : null}
    </form>
  );
}
