import Link from "next/link";
import prisma from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";
import { Button } from "@/components/ui/button";

type SuccessPageProps = {
  searchParams: {
    session_id?: string;
  };
};

export default async function CheckoutSuccessPage({ searchParams }: SuccessPageProps) {
  const sessionId = searchParams.session_id;

  const order = sessionId
    ? await prisma.order.findUnique({
        where: { stripeSessionId: sessionId },
        include: {
          items: {
            include: {
              product: true,
              variant: true,
            },
          },
        },
      })
    : null;

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center gap-6 px-4 py-20 text-center">
      <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">
        Order confirmed
      </span>
      <h1 className="text-4xl font-semibold text-neutral-900">Thank you for your purchase</h1>
      <p className="text-sm text-neutral-500">
        We&apos;ve emailed your receipt and order details. Your pieces are being prepared for shipment.
      </p>

      {order ? (
        <div className="w-full rounded-3xl border border-neutral-200 bg-white/80 p-8 text-left">
          <div className="flex items-center justify-between text-sm text-neutral-600">
            <span>Order reference</span>
            <span className="font-medium text-neutral-900">{order.id.slice(0, 10).toUpperCase()}</span>
          </div>
          <div className="mt-6 space-y-4 text-sm text-neutral-600">
            {order.items.map((item) => (
              <div key={item.id} className="flex justify-between">
                <div className="flex flex-col">
                  <span className="font-medium text-neutral-900">{item.product.name}</span>
                  {item.variant?.name ? (
                    <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">
                      {item.variant.name}
                    </span>
                  ) : null}
                </div>
                <span>{formatCurrency(Number(item.unitPrice) * item.quantity)}</span>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center justify-between text-base font-semibold text-neutral-900">
            <span>Total paid</span>
            <span>{formatCurrency(Number(order.total))}</span>
          </div>
        </div>
      ) : null}

      <div className="flex flex-wrap items-center justify-center gap-4">
        <Link href="/products">
          <Button size="lg">Continue shopping</Button>
        </Link>
        <Link href="/account/orders" className="text-sm font-medium text-neutral-600 underline-offset-4 hover:underline">
          View order history →
        </Link>
      </div>
    </div>
  );
}
