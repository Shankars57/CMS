import Link from "next/link";

export default function SuccessPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-20">
      <h1 className="text-4xl font-bold">Payment received</h1>
      <p className="mt-4 text-ink/70">Your checkout session completed successfully.</p>
      <Link href="/products" className="mt-8 inline-flex rounded-md bg-moss px-5 py-3 font-semibold text-white">
        Continue shopping
      </Link>
    </main>
  );
}
