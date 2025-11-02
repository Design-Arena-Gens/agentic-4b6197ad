export default function ShippingSupportPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Support</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Shipping & Returns</h1>
        <p className="text-sm text-neutral-500">
          Luxora Studio offers carbon-neutral delivery worldwide with complimentary returns on all
          apparel and footwear.
        </p>
      </div>
      <div className="space-y-6 text-sm text-neutral-600">
        <section>
          <h2 className="text-base font-medium text-neutral-900">Delivery windows</h2>
          <ul className="mt-2 space-y-2">
            <li>• United States: 2–4 business days via UPS Premier</li>
            <li>• Europe: 3–5 business days via DHL Express Green</li>
            <li>• Asia-Pacific: 5–7 business days via FedEx International Priority</li>
          </ul>
        </section>
        <section>
          <h2 className="text-base font-medium text-neutral-900">Returns & exchanges</h2>
          <p className="mt-2">
            Initiate returns within 30 days of delivery. Footwear must be tried on a clean surface.
            Custom-tailored items are eligible for credit only.
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-neutral-900">Need assistance?</h2>
          <p className="mt-2">
            Email concierge@luxorastudio.com or call +1 (212) 555-1480. Our team is available
            Monday–Saturday, 9:00–19:00 ET.
          </p>
        </section>
      </div>
    </div>
  );
}
