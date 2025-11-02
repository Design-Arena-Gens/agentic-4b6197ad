import Image from "next/image";
import Link from "next/link";
import type { ProductWithRelations } from "@/types/product";
import { formatCurrency, getProductUrl } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";

type ProductCardProps = {
  product: ProductWithRelations;
};

export function ProductCard({ product }: ProductCardProps) {
  const primaryImage =
    product.images[0] ??
    "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1600&q=80";

  return (
    <div className="group flex flex-col gap-4">
      <Link
        href={getProductUrl(product.slug)}
        className="relative aspect-[3/4] overflow-hidden rounded-[32px] bg-neutral-100"
      >
        <Image
          src={primaryImage}
          alt={product.name}
          fill
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(min-width: 768px) 25vw, 90vw"
          priority={product.isFeatured}
        />
        {product.isFeatured ? (
          <div className="absolute left-4 top-4">
            <Badge className="bg-white/80 text-neutral-900">Featured</Badge>
          </div>
        ) : null}
      </Link>
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-4">
          <Link
            href={getProductUrl(product.slug)}
            className="text-base font-semibold text-neutral-900 transition hover:text-neutral-500"
          >
            {product.name}
          </Link>
          <span className="text-sm font-medium text-neutral-600">
            {formatCurrency(Number(product.price), product.currency)}
          </span>
        </div>
        <p className="line-clamp-2 text-sm text-neutral-500">
          {product.description}
        </p>
        <AddToCartButton
          productId={product.id}
          className="self-start"
          variant="secondary"
          label="Add to bag"
        />
      </div>
    </div>
  );
}
