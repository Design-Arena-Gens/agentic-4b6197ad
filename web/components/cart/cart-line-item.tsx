"use client";

import Image from "next/image";
import { useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { formatCurrency } from "@/lib/utils";

type CartLineItemProps = {
  id: string;
  productName: string;
  variantName?: string | null;
  imageUrl?: string | null;
  quantity: number;
  unitPrice: number;
  currency: string;
};

export function CartLineItem({
  id,
  productName,
  variantName,
  imageUrl,
  quantity,
  unitPrice,
  currency,
}: CartLineItemProps) {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();

  const updateQuantity = (nextQuantity: number) => {
    startTransition(async () => {
      await fetch("/api/cart", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: id, quantity: nextQuantity }),
      });
      router.refresh();
    });
  };

  const removeItem = () => {
    startTransition(async () => {
      await fetch("/api/cart", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId: id }),
      });
      router.refresh();
    });
  };

  return (
    <div className="flex gap-5 rounded-3xl border border-neutral-200 bg-white/80 p-5">
      <div className="relative h-28 w-24 overflow-hidden rounded-2xl bg-neutral-100">
        {imageUrl ? (
          <Image src={imageUrl} alt={productName} fill className="object-cover" sizes="120px" />
        ) : null}
      </div>
      <div className="flex flex-1 flex-col justify-between gap-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-col gap-1">
            <span className="text-sm font-medium text-neutral-900">{productName}</span>
            {variantName ? (
              <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                {variantName}
              </span>
            ) : null}
          </div>
          <Button variant="ghost" size="sm" onClick={removeItem} disabled={isPending}>
            Remove
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="secondary"
              size="icon"
              onClick={() => updateQuantity(quantity - 1)}
              disabled={isPending || quantity <= 1}
            >
              -
            </Button>
            <span className="w-6 text-center text-sm font-medium">{quantity}</span>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => updateQuantity(quantity + 1)}
              disabled={isPending}
            >
              +
            </Button>
          </div>
          <span className="text-sm font-medium text-neutral-900">
            {formatCurrency(unitPrice * quantity, currency)}
          </span>
        </div>
      </div>
    </div>
  );
}
