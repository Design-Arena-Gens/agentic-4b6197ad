import { Prisma } from "@prisma/client";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth";
import { getCartWithItems } from "@/lib/cart";
import prisma from "@/lib/prisma";
import { stripe } from "@/lib/stripe";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  if (!stripe) {
    return NextResponse.json(
      { error: "Stripe is not configured. Set STRIPE_SECRET_KEY." },
      { status: 500 }
    );
  }

  const origin = request.headers.get("origin") ?? process.env.NEXTAUTH_URL;
  if (!origin) {
    return NextResponse.json(
      { error: "Unable to determine request origin." },
      { status: 500 }
    );
  }

  const cart = await getCartWithItems();

  if (!cart || cart.items.length === 0) {
    return NextResponse.json(
      { error: "Cart is empty. Add items before checking out." },
      { status: 400 }
    );
  }

  const session = await auth();

  const lineItems = cart.items.map((item) => {
    const unitAmount =
      Number(item.variant?.price ?? item.product.price) * 100;

    return {
      price_data: {
        currency: item.product.currency ?? "USD",
        product_data: {
          name: item.product.name,
          description: item.product.description,
          images: item.product.images.slice(0, 1),
        },
        unit_amount: Math.round(unitAmount),
      },
      quantity: item.quantity,
    };
  });

  const total = cart.items.reduce((sum, item) => {
    const unit = Number(item.variant?.price ?? item.product.price);
    return sum + unit * item.quantity;
  }, 0);

  const checkoutSession = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: lineItems,
    success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/cart`,
    customer_email: session?.user?.email ?? undefined,
    metadata: {
      cartId: cart.id,
    },
  });

  await prisma.order.upsert({
    where: { stripeSessionId: checkoutSession.id },
    create: {
      cartId: cart.id,
      userId: session?.user?.id,
      total: new Prisma.Decimal(total),
      currency: cart.items[0]?.product.currency ?? "USD",
      status: "PENDING",
      paymentStatus: "PENDING",
      stripeSessionId: checkoutSession.id,
      email: session?.user?.email ?? "guest@customer.com",
    },
    update: {
      total: new Prisma.Decimal(total),
      email: session?.user?.email ?? "guest@customer.com",
    },
  });

  return NextResponse.json({ url: checkoutSession.url });
}
