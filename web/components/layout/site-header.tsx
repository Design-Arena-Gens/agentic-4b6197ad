import Link from "next/link";
import prisma from "@/lib/prisma";
import { Button } from "@/components/ui/button";
import { auth } from "@/lib/auth";
import { getCartWithItems } from "@/lib/cart";
import { SignOutButton } from "@/components/auth/sign-out-button";

export default async function SiteHeader() {
  const [categories, session, cart] = await Promise.all([
    prisma.category.findMany({
      orderBy: { name: "asc" },
    }),
    auth(),
    getCartWithItems(),
  ]);

  const cartCount = cart?.items.reduce((count, item) => count + item.quantity, 0) ?? 0;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-6 px-4 py-6">
        <Link
          href="/"
          className="text-xl font-semibold uppercase tracking-[0.3em] text-neutral-900"
        >
          LUXORA
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {categories.slice(0, 6).map((category) => (
            <Link
              key={category.id}
              href={`/collections/${category.slug}`}
              className="text-sm font-medium text-neutral-600 transition hover:text-neutral-900"
            >
              {category.name}
            </Link>
          ))}
          <Link
            href="/products"
            className="text-sm font-medium text-neutral-600 transition hover:text-neutral-900"
          >
            Shop All
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          {session?.user ? (
            <>
              <Link
                href="/account/orders"
                className="hidden text-sm font-medium text-neutral-600 transition hover:text-neutral-900 sm:inline-flex"
              >
                Orders
              </Link>
              <SignOutButton
                variant="ghost"
                className="text-sm font-medium text-neutral-600 hover:text-neutral-900"
              >
                Sign out
              </SignOutButton>
            </>
          ) : (
            <Link href="/auth/sign-in">
              <Button variant="ghost" className="text-sm font-medium">
                Sign in
              </Button>
            </Link>
          )}
          <Link href="/cart" className="relative">
            <Button variant="secondary" className="rounded-full px-4">
              Cart
              {cartCount > 0 && (
                <span className="ml-2 inline-flex h-6 min-w-[1.5rem] items-center justify-center rounded-full bg-black px-2 text-xs font-semibold text-white">
                  {cartCount}
                </span>
              )}
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}
