import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import { ProductGallery } from "@/components/store/product-gallery";
import { ProductVariantsForm } from "@/components/store/product-variants-form";
import { formatCurrency } from "@/lib/utils";
import Link from "next/link";
import { ProductCard } from "@/components/store/product-card";
import { toProductWithRelations } from "@/lib/products";

type ProductPageProps = {
  params: {
    slug: string;
  };
};

export default async function ProductPage({ params }: ProductPageProps) {
  const product = await prisma.product.findUnique({
    where: { slug: params.slug },
    include: {
      categories: { include: { category: true } },
      variants: true,
    },
  });

  if (!product) {
    notFound();
  }

  const mappedProduct = toProductWithRelations(product);

  const relatedRaw = await prisma.product.findMany({
    where: {
      id: { not: product.id },
      categories: {
        some: {
          categoryId: {
            in: product.categories.map((item) => item.categoryId),
          },
        },
      },
    },
    take: 4,
    include: {
      categories: { include: { category: true } },
      variants: true,
    },
  });

  const relatedProducts = relatedRaw.map(toProductWithRelations);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-20 px-4 py-16">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
        <ProductGallery images={mappedProduct.images} alt={mappedProduct.name} />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">
              Luxora Studio
            </span>
            <h1 className="text-3xl font-semibold text-neutral-900 sm:text-4xl">
              {mappedProduct.name}
            </h1>
            <span className="text-lg font-medium text-neutral-700">
              {formatCurrency(Number(mappedProduct.price), mappedProduct.currency)}
            </span>
            <div className="flex flex-wrap gap-2 text-sm text-neutral-500">
              {mappedProduct.categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/collections/${category.slug}`}
                  className="rounded-full border border-neutral-200 px-3 py-1 transition hover:border-neutral-300 hover:text-neutral-900"
                >
                  {category.name}
                </Link>
              ))}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-neutral-500">
            {mappedProduct.description}
          </p>

          <ProductVariantsForm productId={mappedProduct.id} variants={mappedProduct.variants} />

          <div className="space-y-4 rounded-3xl border border-neutral-200 bg-white/80 p-6">
            <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-500">
              Details
            </h2>
            <p className="text-sm text-neutral-600 whitespace-pre-line">
              {mappedProduct.details}
            </p>
            <ul className="text-sm text-neutral-500">
              <li>• Complimentary tailoring on all garments</li>
              <li>• Climate neutral shipping within 2-4 business days</li>
              <li>• Free returns and exchanges within 30 days</li>
            </ul>
          </div>
        </div>
      </div>

      {relatedProducts.length > 0 ? (
        <section className="flex flex-col gap-8">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold text-neutral-900">Styled with</h2>
            <Link href="/products" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
              View collection
            </Link>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((related) => (
              <ProductCard key={related.id} product={related} />
            ))}
          </div>
        </section>
      ) : null}
    </div>
  );
}
