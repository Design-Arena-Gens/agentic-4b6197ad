import type { Category, Product, ProductVariant } from "@prisma/client";

export type ProductWithRelations = Product & {
  categories: Category[];
  variants: ProductVariant[];
};
