import { notFound } from "next/navigation";
import { AddToCartButton } from "@/components/add-to-cart-button";
import { getProductBySlug, getProducts } from "@/lib/cms";
import { formatMoney } from "@/lib/format";

export const revalidate = 300;

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) return {};
  return {
    title: `${product.name} | Field & Forma`,
    description: product.description,
    openGraph: {
      images: [product.image]
    }
  };
}

export default async function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = await getProductBySlug(params.slug);
  if (!product) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images,
    sku: product.id,
    offers: {
      "@type": "Offer",
      price: (product.price / 100).toFixed(2),
      priceCurrency: product.currency,
      availability: product.stock > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
      url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"}/products/${product.slug}`
    }
  };

  return (
    <main className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-4 py-10 md:grid-cols-[1.1fr_0.9fr]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="grid gap-3 sm:grid-cols-2">
        {product.images.map((image) => (
          <img key={image} src={image} alt={product.name} className="aspect-square w-full rounded-md object-cover shadow-soft" />
        ))}
      </section>
      <section className="md:sticky md:top-24 md:self-start">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">{product.category}</p>
        <h1 data-testid="product-title" className="mt-3 text-4xl font-bold leading-tight">
          {product.name}
        </h1>
        <p data-testid="product-price" className="mt-4 text-2xl font-semibold text-moss">
          {formatMoney(product.price, product.currency)}
        </p>
        <p className="mt-5 leading-7 text-ink/70">{product.description}</p>
        <div className="mt-6 rounded-md border border-ink/10 bg-cloud p-4 text-sm text-ink/70">
          {product.stock} units in stock. Ships in recyclable packaging.
        </div>
        <AddToCartButton productId={product.id} />
      </section>
    </main>
  );
}
