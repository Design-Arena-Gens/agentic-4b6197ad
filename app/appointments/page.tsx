import { Button } from "@/components/ui/button";

export default function AppointmentsPage() {
  return (
    <div className="mx-auto flex w-full max-w-4xl flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Atelier</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Book a private appointment</h1>
        <p className="text-sm text-neutral-500">
          Receive one-on-one styling with our atelier team. Sessions are complimentary and fully
          tailored to your wardrobe needs.
        </p>
      </div>

      <div className="grid gap-6 rounded-3xl border border-neutral-200 bg-white/80 p-8">
        <div className="flex flex-col gap-1">
          <span className="text-xs uppercase tracking-[0.3em] text-neutral-500">What to expect</span>
          <p className="text-sm text-neutral-600">
            A curated edit of pieces in your size, bespoke alterations on-site, and a dedicated
            concierge to coordinate travel, delivery, and after-care.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
            <span className="font-medium text-neutral-900">Signature Styling</span>
            <p className="mt-2">
              60 minutes of focused looks for upcoming events or capsule planning.
            </p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
            <span className="font-medium text-neutral-900">Bespoke Tailoring</span>
            <p className="mt-2">Meet our master tailors for custom alterations and made-to-order.</p>
          </div>
          <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4 text-sm text-neutral-600">
            <span className="font-medium text-neutral-900">Digital Preview</span>
            <p className="mt-2">Virtual walk-through with express worldwide shipping in 3-5 days.</p>
          </div>
        </div>
        <Button size="lg" className="w-full sm:w-auto">
          Request appointment
        </Button>
      </div>
    </div>
  );
}
