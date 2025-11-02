"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Button, type ButtonProps } from "@/components/ui/button";

type AddToCartButtonProps = {
  productId: string;
  variantId?: string | null;
  quantity?: number;
  label?: string;
} & ButtonProps;

export function AddToCartButton({
  productId,
  variantId,
  quantity = 1,
  label = "Add to bag",
  disabled,
  ...props
}: AddToCartButtonProps) {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleAddToCart = () => {
    setError(null);
    startTransition(async () => {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productId,
          variantId,
          quantity,
        }),
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        setError(payload?.error ?? "Unable to add item to bag.");
        return;
      }

      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <Button
        type="button"
        disabled={disabled || isPending}
        onClick={handleAddToCart}
        {...props}
      >
        {isPending ? "Adding..." : label}
      </Button>
      {error && <span className="text-xs text-red-500">{error}</span>}
    </div>
  );
}
