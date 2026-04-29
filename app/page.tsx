import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProductGrid } from "@/components/product-grid";
import { getProducts } from "@/lib/cms";

export const revalidate = 300;

export default async function HomePage() {
  const products = (await getProducts()).slice(0, 8);

  return (
    <main>
      <section className="bg-cloud">
        <div className="mx-auto grid min-h-[520px] max-w-6xl grid-cols-1 items-center gap-10 px-4 py-16 md:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Headless commerce</p>
            <h1 className="mt-4 max-w-3xl text-5xl font-bold leading-tight text-ink md:text-6xl">
              Fast storefronts for carefully made goods.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-ink/70">
              A Next.js 14 catalog with cache-tag revalidation, seeded CMS-style product data, Stripe Checkout, and a Prisma order pipeline.
            </p>
            <Link
              href="/products"
              className="mt-8 inline-flex items-center gap-2 rounded-md bg-moss px-5 py-3 font-semibold text-white"
            >
              Shop catalog <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {products.slice(0, 4).map((product) => (
              <img
                key={product.id}
                src={product.image}
                alt={product.name}
                className="h-48 w-full rounded-md object-cover shadow-soft"
              />
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="mb-6 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold">New arrivals</h2>
            <p className="mt-1 text-ink/60">Static catalog rendering with cache tags and ISR.</p>
          </div>
          <Link href="/products" className="text-sm font-semibold text-moss">
            View all
          </Link>
        </div>
        <ProductGrid products={products} />
      </section>
    </main>
  );
}
