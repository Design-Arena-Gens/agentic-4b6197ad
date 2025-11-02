import type { Cart, CartItem, Product, ProductVariant } from "@prisma/client";

export type CartItemWithProduct = CartItem & {
  product: Product;
  variant: ProductVariant | null;
};

export type CartWithRelations = Cart & {
  items: CartItemWithProduct[];
};
