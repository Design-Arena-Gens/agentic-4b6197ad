import Image from "next/image";
import Link from "next/link";
import prisma from "@/lib/prisma";
import { ProductCard } from "@/components/store/product-card";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";
import { toProductWithRelations } from "@/lib/products";

export default async function Home() {
  const [featuredProductsRaw, latestProductRaw, categories] = await Promise.all([
    prisma.product.findMany({
      where: { isFeatured: true },
      include: {
        categories: { include: { category: true } },
        variants: true,
      },
      orderBy: { createdAt: "desc" },
      take: 6,
    }),
    prisma.product.findFirst({
      where: { isFeatured: true },
      include: {
        categories: { include: { category: true } },
        variants: true,
      },
      orderBy: { createdAt: "desc" },
    }),
    prisma.category.findMany({
      orderBy: { name: "asc" },
    }),
  ]);

  const heroProduct = latestProductRaw ? toProductWithRelations(latestProductRaw) : null;
  const featuredProducts = featuredProductsRaw.map(toProductWithRelations);

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-4 py-16">
      <section className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="flex flex-col gap-6">
          <span className="text-sm uppercase tracking-[0.6em] text-neutral-500">
            New Season 24/25
          </span>
          <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 sm:text-5xl">
            Architectural silhouettes designed for modern life.
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-neutral-500">
            Luxora Studio reimagines wardrobe foundations with sculptural lines, tactile
            fabrics, and a commitment to responsible craftsmanship.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/products">
              <Button size="lg">Shop the collection</Button>
            </Link>
            <Link href="/lookbook">
              <Button variant="ghost" size="lg">
                View lookbook
              </Button>
            </Link>
          </div>
          {heroProduct ? (
            <div className="mt-8 flex items-center gap-6 rounded-3xl border border-neutral-200 bg-white/70 p-6 backdrop-blur">
              <div className="relative h-20 w-20 overflow-hidden rounded-2xl">
                <Image
                  src={heroProduct.images[0]}
                  alt={heroProduct.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col gap-1">
                <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                  Spotlight
                </span>
                <Link
                  href={`/products/${heroProduct.slug}`}
                  className="text-lg font-medium text-neutral-900 hover:text-neutral-500"
                >
                  {heroProduct.name}
                </Link>
                <span className="text-sm text-neutral-600">
                  {formatCurrency(Number(heroProduct.price))}
                </span>
              </div>
            </div>
          ) : null}
        </div>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[48px] border border-neutral-200 bg-neutral-100">
          <Image
            src={
              heroProduct?.images[0] ??
              "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=80"
            }
            alt={heroProduct?.name ?? "Luxora Campaign"}
            fill
            className="object-cover"
            sizes="(min-width: 1024px) 40vw, 90vw"
            priority
          />
          <div className="absolute inset-x-0 bottom-0 flex justify-between bg-gradient-to-t from-black/80 to-transparent p-8 text-white">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/70">
                Capsule 02
              </p>
              <p className="text-lg font-medium">Sculpted Essentials</p>
            </div>
            <Link href={heroProduct ? `/products/${heroProduct.slug}` : "/products"}>
              <Button variant="secondary" className="bg-white/90 text-neutral-900">
                Explore
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-10">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-semibold text-neutral-900 sm:text-3xl">
              Featured Capsules
            </h2>
            <p className="text-sm text-neutral-500">
              Limited-edition drops designed for seasonless styling.
            </p>
          </div>
          <Link href="/products" className="text-sm font-medium text-neutral-600 hover:text-neutral-900">
            View all
          </Link>
        </div>
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 overflow-hidden rounded-[48px] border border-neutral-200 bg-white/80 p-12 backdrop-blur lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">
            Curated Lines
          </span>
          <h2 className="text-3xl font-semibold text-neutral-900">
            Shop by category
          </h2>
          <p className="max-w-lg text-sm text-neutral-500">
            Discover mindful designs across ready-to-wear, footwear, and accessories.
            Each capsule is produced in limited quantities to minimize excess.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {categories.slice(0, 4).map((category) => (
            <Link
              key={category.id}
              href={`/collections/${category.slug}`}
              className="group relative flex aspect-square items-end overflow-hidden rounded-3xl border border-neutral-200"
            >
              <Image
                src={
                  category.image ??
                  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80"
                }
                alt={category.name}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="relative w-full bg-gradient-to-t from-black/80 to-transparent p-5 text-white">
                <span className="text-sm font-medium tracking-wide">
                  {category.name}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="relative overflow-hidden rounded-[48px] border border-neutral-200 bg-neutral-900 text-white">
          <Image
            src="https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1600&q=80"
            alt="Sustainable craftsmanship"
            fill
            className="absolute inset-0 h-full w-full object-cover opacity-70"
          />
          <div className="relative flex flex-col gap-4 p-12">
            <span className="text-xs uppercase tracking-[0.4em] text-white/60">
              Responsibility
            </span>
            <h3 className="text-3xl font-semibold">
              Low-impact materials, transparent sourcing, elevated feel.
            </h3>
            <p className="text-sm text-white/80">
              From regenerative wool to recycled technical fibers, every fabric is monitored
              through the Luxora traceability program.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center rounded-full border border-white/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80">
                Carbon Neutral Shipping
              </span>
              <span className="inline-flex items-center rounded-full border border-white/40 px-4 py-2 text-xs uppercase tracking-[0.3em] text-white/80">
                Responsible Sourcing
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-6">
          <h3 className="text-2xl font-semibold text-neutral-900">
            Visit the Atelier
          </h3>
          <p className="text-sm leading-relaxed text-neutral-500">
            Experience the collection in person at our Flagship Atelier in Tribeca. Book a private
            styling appointment or attend upcoming trunk shows and workshops.
          </p>
          <div className="grid gap-4 rounded-3xl border border-neutral-200 bg-white/70 p-6">
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                Address
              </span>
              <span className="text-sm text-neutral-700">
                148 Franklin Street, New York, NY
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                Hours
              </span>
              <span className="text-sm text-neutral-700">
                Tuesday - Saturday, 10:00 - 18:00
              </span>
            </div>
            <Link
              href="/appointments"
              className="text-sm font-medium text-neutral-600 underline-offset-4 hover:underline"
            >
              Reserve a styling appointment →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
