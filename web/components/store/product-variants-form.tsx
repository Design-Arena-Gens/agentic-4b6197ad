"use client";

import { useState } from "react";
import type { ProductVariant } from "@prisma/client";
import { AddToCartButton } from "@/components/cart/add-to-cart-button";
import { cn } from "@/lib/utils";

type ProductVariantsFormProps = {
  productId: string;
  variants: ProductVariant[];
};

export function ProductVariantsForm({ productId, variants }: ProductVariantsFormProps) {
  const [selectedVariantId, setSelectedVariantId] = useState<string | null>(
    variants[0]?.id ?? null
  );

  return (
    <div className="flex flex-col gap-6">
      {variants.length > 0 ? (
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
            Select size
          </span>
          <div className="flex flex-wrap gap-3">
            {variants.map((variant) => (
              <button
                key={variant.id}
                type="button"
                onClick={() => setSelectedVariantId(variant.id)}
                className={cn(
                  "rounded-full border px-4 py-2 text-sm transition",
                  selectedVariantId === variant.id
                    ? "border-neutral-900 bg-neutral-900 text-white"
                    : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
                )}
              >
                {variant.name}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      <AddToCartButton
        productId={productId}
        variantId={selectedVariantId ?? undefined}
        size="lg"
      />
    </div>
  );
}
