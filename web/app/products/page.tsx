import Link from "next/link";
import prisma from "@/lib/prisma";
import { ProductCard } from "@/components/store/product-card";
import { toProductWithRelations } from "@/lib/products";

type ProductsPageProps = {
  searchParams: {
    category?: string;
    q?: string;
  };
};

export const revalidate = 0;

export default async function ProductsPage({ searchParams }: ProductsPageProps) {
  const { category, q } = searchParams;

  const [categories, productsRaw] = await Promise.all([
    prisma.category.findMany({ orderBy: { name: "asc" } }),
    prisma.product.findMany({
      where: {
        ...(category
          ? {
              categories: {
                some: {
                  category: {
                    slug: category,
                  },
                },
              },
            }
          : {}),
        ...(q
          ? {
              OR: [
                { name: { contains: q, mode: "insensitive" } },
                { description: { contains: q, mode: "insensitive" } },
              ],
            }
          : {}),
      },
      include: {
        categories: { include: { category: true } },
        variants: true,
      },
      orderBy: { createdAt: "desc" },
    }),
  ]);

  const products = productsRaw.map(toProductWithRelations);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">
          Collection
        </span>
        <h1 className="text-3xl font-semibold text-neutral-900">All products</h1>
        <p className="text-sm text-neutral-500">
          Explore the full Luxora assortment. Filter by category or search to discover new capsules.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Link
          href="/products"
          className={`rounded-full border px-4 py-2 text-sm transition ${
            !category ? "border-neutral-900 bg-neutral-900 text-white" : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
          }`}
        >
          All
        </Link>
        {categories.map((cat) => (
          <Link
            key={cat.id}
            href={`/products?category=${cat.slug}`}
            className={`rounded-full border px-4 py-2 text-sm transition ${
              category === cat.slug
                ? "border-neutral-900 bg-neutral-900 text-white"
                : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.length === 0 ? (
          <div className="col-span-full flex flex-col items-center gap-2 rounded-3xl border border-neutral-200 bg-white/80 p-12 text-center">
            <span className="text-lg font-medium text-neutral-900">
              No pieces found.
            </span>
            <p className="text-sm text-neutral-500">
              Try adjusting your filters or explore another category.
            </p>
          </div>
        ) : (
          products.map((product) => <ProductCard key={product.id} product={product} />)
        )}
      </div>
    </div>
  );
}
