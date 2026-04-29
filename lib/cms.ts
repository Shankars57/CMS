import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";
import { sampleProducts } from "@/data/products";

export const PRODUCT_TAG = "products";

async function fetchProductsFromDatabase() {
  if (!process.env.DATABASE_URL) {
    return sampleProducts;
  }

  try {
    const products = await prisma.product.findMany({
      orderBy: { name: "asc" }
    });
    return products.length > 0 ? products : sampleProducts;
  } catch {
    return sampleProducts;
  }
}

export const getProducts = unstable_cache(fetchProductsFromDatabase, ["catalog-products"], {
  tags: [PRODUCT_TAG],
  revalidate: 300
});

export async function getProductBySlug(slug: string) {
  const products = await getProducts();
  return products.find((product) => product.slug === slug) ?? null;
}

export async function getProductById(id: string) {
  const products = await getProducts();
  return products.find((product) => product.id === id) ?? null;
}
