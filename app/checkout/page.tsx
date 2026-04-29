import { CheckoutForm } from "@/components/checkout-form";
import { getCart } from "@/lib/cart";
import { formatMoney } from "@/lib/format";

export default async function CheckoutPage() {
  const cart = await getCart();

  return (
    <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 md:grid-cols-[1fr_380px]">
      <section>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Checkout</p>
        <h1 className="mt-3 text-4xl font-bold">Complete your order</h1>
        <CheckoutForm items={cart.items} />
      </section>
      <aside className="h-fit rounded-md border border-ink/10 bg-white p-5 shadow-soft">
        <h2 className="font-semibold">Order summary</h2>
        <div className="mt-4 space-y-4">
          {cart.items.length === 0 ? (
            <p className="text-sm text-ink/60">Your cart is empty.</p>
          ) : (
            cart.items.map((item) => (
              <div key={item.productId} className="flex justify-between gap-4 text-sm">
                <div>
                  <p className="font-medium">{item.name}</p>
                  <p className="text-ink/55">Qty {item.quantity}</p>
                </div>
                <p>{formatMoney(item.price * item.quantity)}</p>
              </div>
            ))
          )}
        </div>
        <div className="mt-5 flex justify-between border-t border-ink/10 pt-4 font-semibold">
          <span>Total</span>
          <span>{formatMoney(cart.total)}</span>
        </div>
      </aside>
    </main>
  );
}
