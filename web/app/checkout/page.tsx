import Link from "next/link";
import { auth } from "@/lib/auth";
import { getCartWithItems } from "@/lib/cart";
import { formatCurrency } from "@/lib/utils";
import { CheckoutButton } from "@/components/checkout/checkout-button";
import { Button } from "@/components/ui/button";

export default async function CheckoutPage() {
  const [session, cart] = await Promise.all([auth(), getCartWithItems()]);
  const items = cart?.items ?? [];

  if (!cart || items.length === 0) {
    return (
      <div className="mx-auto flex w-full max-w-4xl flex-col items-center gap-4 px-4 py-16 text-center">
        <h1 className="text-3xl font-semibold text-neutral-900">Your bag is empty</h1>
        <p className="text-sm text-neutral-500">
          Add pieces to your bag to begin the Luxora checkout experience.
        </p>
        <Link href="/products">
          <Button size="lg">Shop the collection</Button>
        </Link>
      </div>
    );
  }

  const subtotal = items.reduce((sum, item) => {
    const unit = Number(item.variant?.price ?? item.product.price);
    return sum + unit * item.quantity;
  }, 0);
  const estimatedShipping = subtotal > 500 ? 0 : 20;
  const total = subtotal + estimatedShipping;

  return (
    <div className="mx-auto grid w-full max-w-5xl gap-10 px-4 py-16 lg:grid-cols-[1fr_0.8fr]">
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Checkout</span>
          <h1 className="text-3xl font-semibold text-neutral-900">Secure your order</h1>
          <p className="text-sm text-neutral-500">
            Complete your purchase in a few steps. Shipping and payment handled by Stripe for
            encrypted transactions.
          </p>
        </div>

        <div className="space-y-4 rounded-3xl border border-neutral-200 bg-white/80 p-6">
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">Contact</span>
            <span className="text-sm text-neutral-700">
              {session?.user?.email ?? "Guest checkout"}
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">Shipping</span>
            <span className="text-sm text-neutral-700">
              Complimentary tailoring and carbon-neutral shipping worldwide.
            </span>
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">Payment</span>
            <span className="text-sm text-neutral-700">
              Secure card payments powered by Stripe with buyer protection.
            </span>
          </div>
        </div>
      </div>

      <aside className="flex flex-col gap-6 rounded-3xl border border-neutral-200 bg-white/90 p-8">
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm text-neutral-600">
              <div className="flex flex-col">
                <span className="font-medium text-neutral-900">{item.product.name}</span>
                {item.variant?.name ? (
                  <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                    {item.variant.name}
                  </span>
                ) : null}
              </div>
              <span>
                {formatCurrency(
                  Number(item.variant?.price ?? item.product.price) * item.quantity
                )}
              </span>
            </div>
          ))}
        </div>

        <div className="space-y-3 text-sm text-neutral-600">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatCurrency(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>Estimated shipping</span>
            <span>
              {estimatedShipping === 0
                ? "Complimentary"
                : formatCurrency(estimatedShipping)}
            </span>
          </div>
          <div className="flex justify-between text-base font-semibold text-neutral-900">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>

        <CheckoutButton size="lg" className="w-full" />
        <p className="text-xs text-neutral-500">
          Taxes are calculated at checkout. By placing your order you agree to our Terms of Service
          and Privacy Notice.
        </p>
      </aside>
    </div>
  );
}
