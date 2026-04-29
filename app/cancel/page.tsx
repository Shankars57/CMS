import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="text-4xl font-bold">Checkout paused</h1>
      <p className="mt-4 text-ink/70">No payment was processed. Your cart is still available.</p>
      <Link href="/checkout" className="mt-8 inline-flex rounded-md bg-ink px-5 py-3 font-semibold text-white">
        Return to checkout
      </Link>
    </main>
  );
}
