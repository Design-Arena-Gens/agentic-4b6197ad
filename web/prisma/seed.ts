import { Prisma, PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const categories = [
    {
      name: "New Arrivals",
      slug: "new-arrivals",
      image:
        "https://images.unsplash.com/photo-1487412912498-0447578fcca8?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Womenswear",
      slug: "womens",
      image:
        "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Menswear",
      slug: "mens",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Footwear",
      slug: "footwear",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Essentials",
      slug: "essentials",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1200&q=80",
    },
    {
      name: "Outerwear",
      slug: "outerwear",
      image:
        "https://images.unsplash.com/photo-1475180098004-ca77a66827be?auto=format&fit=crop&w=1200&q=80",
    },
  ];

  await Promise.all(
    categories.map((category) =>
      prisma.category.upsert({
        where: { slug: category.slug },
        update: {
          name: category.name,
          image: category.image,
        },
        create: category,
      })
    )
  );

  const products = [
    {
      name: "Atlas Wool Overcoat",
      slug: "atlas-wool-overcoat",
      description:
        "Tailored with double-faced Italian wool for uncompromising warmth and structure.",
      details:
        "Crafted from responsibly sourced fibers, finished with horn buttons and a concealed interior pocket.",
      price: new Prisma.Decimal(620),
      isFeatured: true,
      categories: ["outerwear", "mens"],
      images: [
        "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1551024739-78e9d60c45ca?auto=format&fit=crop&w=1600&q=80",
      ],
      variants: [
        { name: "Small", sku: "ATLAS-M-COAT-S", stock: 12 },
        { name: "Medium", sku: "ATLAS-M-COAT-M", stock: 18 },
        { name: "Large", sku: "ATLAS-M-COAT-L", stock: 15 },
      ],
    },
    {
      name: "Serene Silk Blouse",
      slug: "serene-silk-blouse",
      description:
        "A fluid silk blouse with architectural pleats inspired by modern galleries.",
      details:
        "Mother-of-pearl buttons, French seams, and a subtle luster for elevated occasions.",
      price: new Prisma.Decimal(280),
      isFeatured: true,
      categories: ["womens", "new-arrivals"],
      images: [
        "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1600&q=80",
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80",
      ],
      variants: [
        { name: "XS", sku: "SERENE-BLOUSE-XS", stock: 20 },
        { name: "S", sku: "SERENE-BLOUSE-S", stock: 24 },
        { name: "M", sku: "SERENE-BLOUSE-M", stock: 20 },
      ],
    },
    {
      name: "Luna Knit Dress",
      slug: "luna-knit-dress",
      description:
        "Seamless rib-knit dress with sculptural lines that flatter every silhouette.",
      details:
        "Sustainably spun viscose blend with subtle stretch for all-day comfort.",
      price: new Prisma.Decimal(320),
      isFeatured: false,
      categories: ["womens", "essentials"],
      images: [
        "https://images.unsplash.com/photo-1511296265580-7b4ad6f10b66?auto=format&fit=crop&w=1600&q=80",
      ],
      variants: [
        { name: "XS", sku: "LUNA-KNIT-XS", stock: 18 },
        { name: "S", sku: "LUNA-KNIT-S", stock: 25 },
        { name: "M", sku: "LUNA-KNIT-M", stock: 17 },
        { name: "L", sku: "LUNA-KNIT-L", stock: 10 },
      ],
    },
    {
      name: "Aero Minimal Sneaker",
      slug: "aero-minimal-sneaker",
      description:
        "Ultralight leather sneaker with tonal stitching and recycled foam insoles.",
      details:
        "Hand-finished with Italian leather uppers and stitched cup soles for durability.",
      price: new Prisma.Decimal(220),
      isFeatured: true,
      categories: ["footwear", "mens"],
      images: [
        "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1600&q=80",
      ],
      variants: [
        { name: "US 8", sku: "AERO-SNEAKER-8", stock: 25 },
        { name: "US 9", sku: "AERO-SNEAKER-9", stock: 25 },
        { name: "US 10", sku: "AERO-SNEAKER-10", stock: 22 },
        { name: "US 11", sku: "AERO-SNEAKER-11", stock: 16 },
      ],
    },
    {
      name: "Eclipse Pleated Trouser",
      slug: "eclipse-pleated-trouser",
      description:
        "High-waist pleated trouser with a fluid drape and matte finish.",
      details:
        "Tailored waistband, adjustable tabs, and eco-conscious lining.",
      price: new Prisma.Decimal(260),
      isFeatured: false,
      categories: ["mens", "essentials"],
      images: [
        "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=1600&q=80",
      ],
      variants: [
        { name: "30", sku: "ECLIPSE-TROUSER-30", stock: 20 },
        { name: "32", sku: "ECLIPSE-TROUSER-32", stock: 22 },
        { name: "34", sku: "ECLIPSE-TROUSER-34", stock: 18 },
        { name: "36", sku: "ECLIPSE-TROUSER-36", stock: 14 },
      ],
    },
    {
      name: "Halo Cashmere Crew",
      slug: "halo-cashmere-crew",
      description:
        "Featherweight cashmere sweater finished with saddle shoulders and rolled hems.",
      details:
        "Grade-A Mongolian cashmere with traceable sourcing and biodegradable dyes.",
      price: new Prisma.Decimal(340),
      isFeatured: true,
      categories: ["essentials", "womens"],
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=1600&q=80",
      ],
      variants: [
        { name: "XS", sku: "HALO-CREW-XS", stock: 18 },
        { name: "S", sku: "HALO-CREW-S", stock: 24 },
        { name: "M", sku: "HALO-CREW-M", stock: 19 },
        { name: "L", sku: "HALO-CREW-L", stock: 15 },
      ],
    },
    {
      name: "Vanguard Technical Parka",
      slug: "vanguard-technical-parka",
      description:
        "Three-layer waterproof parka engineered for urban and alpine climates alike.",
      details:
        "Seam-sealed construction, recycled insulation, and detachable storm hood.",
      price: new Prisma.Decimal(540),
      isFeatured: false,
      categories: ["outerwear", "mens"],
      images: [
        "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
      ],
      variants: [
        { name: "Small", sku: "VANGUARD-PARKA-S", stock: 15 },
        { name: "Medium", sku: "VANGUARD-PARKA-M", stock: 20 },
        { name: "Large", sku: "VANGUARD-PARKA-L", stock: 16 },
      ],
    },
    {
      name: "Balance Leather Loafer",
      slug: "balance-leather-loafer",
      description:
        "Hand-lasted loafer with an elongated toe and memory foam footbed.",
      details:
        "Vegetable-tanned linings and Blake-stitched leather soles for longevity.",
      price: new Prisma.Decimal(295),
      isFeatured: false,
      categories: ["footwear", "womens"],
      images: [
        "https://images.unsplash.com/photo-1503341504253-dff4815485f1?auto=format&fit=crop&w=1600&q=80",
      ],
      variants: [
        { name: "US 6", sku: "BALANCE-LOAFER-6", stock: 20 },
        { name: "US 7", sku: "BALANCE-LOAFER-7", stock: 18 },
        { name: "US 8", sku: "BALANCE-LOAFER-8", stock: 16 },
        { name: "US 9", sku: "BALANCE-LOAFER-9", stock: 12 },
      ],
    },
  ];

  for (const product of products) {
    const created = await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        details: product.details,
        price: product.price,
        images: product.images,
        isFeatured: product.isFeatured,
        categories: {
          deleteMany: {},
          create: product.categories.map((slug) => ({
            category: {
              connect: { slug },
            },
          })),
        },
      },
      create: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        details: product.details,
        price: product.price,
        currency: "USD",
        images: product.images,
        isFeatured: product.isFeatured,
        categories: {
          create: product.categories.map((slug) => ({
            category: {
              connect: { slug },
            },
          })),
        },
        variants: {
          create: product.variants.map((variant) => ({
            ...variant,
            price: product.price,
          })),
        },
      },
      include: { variants: true },
    });

    const variantUpdates = product.variants.map((variant) =>
      prisma.productVariant.upsert({
        where: { sku: variant.sku },
        update: {
          name: variant.name,
          stock: variant.stock,
          price: product.price,
        },
        create: {
          name: variant.name,
          sku: variant.sku,
          stock: variant.stock,
          price: product.price,
          product: { connect: { id: created.id } },
        },
      })
    );

    await Promise.all(variantUpdates);
  }

  console.log("Database seeded successfully.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
