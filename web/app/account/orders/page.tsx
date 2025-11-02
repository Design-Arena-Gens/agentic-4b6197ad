import prisma from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { formatCurrency } from "@/lib/utils";

export default async function OrdersPage() {
  const session = await auth();

  if (!session?.user) {
    return null;
  }

  const orders = await prisma.order.findMany({
    where: { userId: session.user.id },
    include: {
      items: {
        include: {
          product: true,
          variant: true,
        },
      },
    },
    orderBy: { createdAt: "desc" },
  });

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Orders</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Order history</h1>
        <p className="text-sm text-neutral-500">
          Track current orders and access receipts for past purchases.
        </p>
      </div>

      {orders.length === 0 ? (
        <div className="rounded-3xl border border-neutral-200 bg-white/80 p-8 text-sm text-neutral-500">
          You have no orders yet. Once you place your first order it will appear here.
        </div>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="rounded-3xl border border-neutral-200 bg-white/80 p-6">
              <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-neutral-600">
                <div className="flex flex-col">
                  <span className="font-medium text-neutral-900">Order #{order.id.slice(0, 8).toUpperCase()}</span>
                  <span>{order.createdAt.toLocaleDateString()}</span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-neutral-500">Status</span>
                  <span className="font-medium text-neutral-900">{order.status}</span>
                </div>
                <div className="flex flex-col text-right">
                  <span className="text-neutral-500">Total</span>
                  <span className="font-medium text-neutral-900">{formatCurrency(Number(order.total))}</span>
                </div>
              </div>
              <div className="mt-4 space-y-3 text-sm text-neutral-600">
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
                    <span>
                      {item.quantity} × {formatCurrency(Number(item.unitPrice))}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
