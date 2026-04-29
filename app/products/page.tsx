import { ProductGrid } from "@/components/product-grid";
import { getProducts } from "@/lib/cms";

export const revalidate = 300;

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <main className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-coral">Catalog</p>
        <h1 className="mt-3 text-4xl font-bold">Products</h1>
        <p className="mt-3 max-w-2xl text-ink/65">
          Products are loaded through a CMS abstraction and cached with the shared products tag for on-demand revalidation.
        </p>
      </div>
      <ProductGrid products={products} />
    </main>
  );
}
