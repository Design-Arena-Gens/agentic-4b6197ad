import { notFound } from "next/navigation";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { ProductCard } from "@/components/store/product-card";
import { toProductWithRelations } from "@/lib/products";

type CollectionPageProps = {
  params: { slug: string };
};

export default async function CollectionPage({ params }: CollectionPageProps) {
  const category = await prisma.category.findUnique({
    where: { slug: params.slug },
  });

  if (!category) {
    notFound();
  }

  const productsRaw = await prisma.product.findMany({
    where: {
      categories: {
        some: {
          category: {
            slug: params.slug,
          },
        },
      },
    },
    include: {
      categories: { include: { category: true } },
      variants: true,
    },
    orderBy: { createdAt: "desc" },
  });

  const products = productsRaw.map(toProductWithRelations);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-10 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">
          Capsule
        </span>
        <h1 className="text-3xl font-semibold text-neutral-900">{category.name}</h1>
        <p className="text-sm text-neutral-500">
          Discover signature silhouettes curated for the {category.name.toLowerCase()} capsule.
        </p>
      </div>

      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {products.length === 0 ? (
          <div className="col-span-full flex flex-col items-center gap-2 rounded-3xl border border-neutral-200 bg-white/80 p-12 text-center">
            <span className="text-lg font-medium text-neutral-900">No styles available.</span>
            <p className="text-sm text-neutral-500">
              We are restocking this capsule. Explore our other collections in the meantime.
            </p>
            <Link href="/products" className="text-sm font-medium text-neutral-600 underline-offset-4 hover:underline">
              Shop all products →
            </Link>
          </div>
        ) : (
          products.map((product) => <ProductCard key={product.id} product={product} />)
        )}
      </div>
    </div>
  );
}
