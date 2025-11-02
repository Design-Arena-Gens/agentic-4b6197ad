import { auth } from "@/lib/auth";
import Link from "next/link";

export default async function AccountPage() {
  const session = await auth();

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Account</span>
        <h1 className="text-3xl font-semibold text-neutral-900">
          Welcome back, {session?.user?.name ?? "Guest"}
        </h1>
        <p className="text-sm text-neutral-500">
          Manage your orders, appointments, and saved measurements.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Link
          href="/account/orders"
          className="rounded-3xl border border-neutral-200 bg-white/80 p-6 transition hover:border-neutral-300"
        >
          <span className="text-sm font-medium text-neutral-900">Order history</span>
          <p className="mt-2 text-sm text-neutral-500">
            Track order status, download invoices, and start returns.
          </p>
        </Link>
        <Link
          href="/appointments"
          className="rounded-3xl border border-neutral-200 bg-white/80 p-6 transition hover:border-neutral-300"
        >
          <span className="text-sm font-medium text-neutral-900">Appointments</span>
          <p className="mt-2 text-sm text-neutral-500">
            Book private styling, atelier fittings, and trunk shows.
          </p>
        </Link>
      </div>
    </div>
  );
}
