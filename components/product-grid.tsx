import Link from "next/link";
import { formatMoney } from "@/lib/format";

type Product = {
  id: string;
  slug: string;
  name: string;
  price: number;
  currency: string;
  image: string;
  category: string;
};

export function ProductGrid({ products }: { products: Product[] }) {
  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {products.map((product) => (
        <Link
          key={product.id}
          href={`/products/${product.slug}`}
          data-testid={`product-card-${product.id}`}
          className="group rounded-md border border-ink/10 bg-white p-3 shadow-soft transition hover:-translate-y-0.5"
        >
          <img src={product.image} alt={product.name} className="aspect-[4/3] w-full rounded object-cover" />
          <div className="mt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-coral">{product.category}</p>
            <h2 className="mt-2 min-h-12 font-semibold leading-6">{product.name}</h2>
            <p className="mt-3 text-moss">{formatMoney(product.price, product.currency)}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}
