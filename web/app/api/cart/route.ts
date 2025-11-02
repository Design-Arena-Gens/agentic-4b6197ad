import { NextResponse } from "next/server";
import {
  addItemToCart,
  ensureActiveCart,
  getCartWithItems,
  removeCartItem,
  updateCartItemQuantity,
} from "@/lib/cart";

export const dynamic = "force-dynamic";

export async function GET() {
  const cart = await ensureActiveCart();
  if (!cart) {
    return NextResponse.json({ cart: null });
  }

  const detailedCart = await getCartWithItems();
  return NextResponse.json({ cart: detailedCart });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { productId, variantId, quantity } = body;
    if (!productId) {
      return NextResponse.json(
        { error: "Missing productId" },
        { status: 400 }
      );
    }
    await addItemToCart({ productId, variantId, quantity });
    const cart = await getCartWithItems();

    return NextResponse.json({ cart }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : "Unable to add item to cart.",
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { itemId, quantity } = body;
    if (!itemId || typeof quantity !== "number") {
      return NextResponse.json(
        { error: "Missing itemId or quantity" },
        { status: 400 }
      );
    }
    await updateCartItemQuantity({ itemId, quantity });
    const cart = await getCartWithItems();
    return NextResponse.json({ cart });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to update cart item.",
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const body = await request.json();
    const { itemId } = body;
    if (!itemId) {
      return NextResponse.json(
        { error: "Missing itemId" },
        { status: 400 }
      );
    }
    await removeCartItem({ itemId });
    const cart = await getCartWithItems();
    return NextResponse.json({ cart });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      {
        error:
          error instanceof Error
            ? error.message
            : "Unable to remove cart item.",
      },
      { status: 500 }
    );
  }
}
