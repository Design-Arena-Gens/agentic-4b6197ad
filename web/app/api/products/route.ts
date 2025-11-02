import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get("category");
  const featured = searchParams.get("featured") === "true";
  const take = Number.parseInt(searchParams.get("take") ?? "12", 10);

  const products = await prisma.product.findMany({
    where: {
      ...(category
        ? {
            categories: {
              some: {
                category: {
                  slug: category,
                },
              },
            },
          }
        : {}),
      ...(featured ? { isFeatured: true } : {}),
    },
    include: {
      categories: {
        include: {
          category: true,
        },
      },
      variants: true,
    },
    orderBy: {
      createdAt: "desc",
    },
    take: Number.isNaN(take) ? 12 : take,
  });

  return NextResponse.json({
    products: products.map((product) => ({
      ...product,
      categories: product.categories.map(({ category: cat }) => cat),
    })),
  });
}
