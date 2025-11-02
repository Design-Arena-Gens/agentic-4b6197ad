import Link from "next/link";
import { Button } from "@/components/ui/button";
import { CartLineItem } from "@/components/cart/cart-line-item";
import { getCartWithItems } from "@/lib/cart";
import { formatCurrency } from "@/lib/utils";

export default async function CartPage() {
  const cart = await getCartWithItems();

  const items = cart?.items ?? [];
  const subtotal = items.reduce((sum, item) => {
    const unit = Number(item.variant?.price ?? item.product.price);
    return sum + unit * item.quantity;
  }, 0);
  const estimatedShipping = subtotal > 500 ? 0 : 20;
  const total = subtotal + estimatedShipping;

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">
          Your bag
        </span>
        <h1 className="text-3xl font-semibold text-neutral-900">
          {items.length > 0 ? "Ready to check out" : "Your bag is empty"}
        </h1>
        <p className="text-sm text-neutral-500">
          Complimentary tailoring and returns on all apparel. Taxes calculated at checkout.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-3xl border border-neutral-200 bg-white/80 p-12 text-center">
          <p className="text-base text-neutral-600">
            You haven&apos;t added any pieces yet.
          </p>
          <Link href="/products">
            <Button size="lg">Explore collection</Button>
          </Link>
        </div>
      ) : (
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="flex flex-col gap-4">
            {items.map((item) => (
              <CartLineItem
                key={item.id}
                id={item.id}
                productName={item.product.name}
                variantName={item.variant?.name}
                imageUrl={item.product.images[0]}
                quantity={item.quantity}
                unitPrice={Number(item.variant?.price ?? item.product.price)}
                currency={item.product.currency}
              />
            ))}
          </div>

          <aside className="flex flex-col gap-6 rounded-3xl border border-neutral-200 bg-white/90 p-8">
            <div className="flex items-center justify-between text-sm text-neutral-600">
              <span>Subtotal</span>
              <span>{formatCurrency(subtotal)}</span>
            </div>
            <div className="flex items-center justify-between text-sm text-neutral-600">
              <span>Estimated shipping</span>
              <span>
                {estimatedShipping === 0
                  ? "Complimentary"
                  : formatCurrency(estimatedShipping)}
              </span>
            </div>
            <div className="flex items-center justify-between text-base font-semibold text-neutral-900">
              <span>Total</span>
              <span>{formatCurrency(total)}</span>
            </div>
            <Link href="/checkout">
              <Button size="lg" className="w-full">
                Proceed to checkout
              </Button>
            </Link>
            <p className="text-xs text-neutral-500">
              By completing your purchase you agree to the Luxora Studio terms and conditions of
              sale. Duties & taxes are calculated at checkout for international orders.
            </p>
          </aside>
        </div>
      )}
    </div>
  );
}
