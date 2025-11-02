"use client";

import { useState, useTransition } from "react";
import { Button, type ButtonProps } from "@/components/ui/button";

type CheckoutButtonProps = ButtonProps & {
  label?: string;
};

export function CheckoutButton({ label = "Secure checkout", ...props }: CheckoutButtonProps) {
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleCheckout = () => {
    setError(null);
    startTransition(async () => {
      const response = await fetch("/api/checkout", {
        method: "POST",
      });

      if (!response.ok) {
        const payload = await response.json().catch(() => ({}));
        setError(payload?.error ?? "Unable to start checkout.");
        return;
      }

      const { url } = await response.json();
      if (url) {
        window.location.href = url;
      }
    });
  };

  return (
    <div className="flex flex-col gap-2">
      <Button type="button" onClick={handleCheckout} disabled={isPending} {...props}>
        {isPending ? "Redirecting..." : label}
      </Button>
      {error ? <span className="text-xs text-red-500">{error}</span> : null}
    </div>
  );
}
