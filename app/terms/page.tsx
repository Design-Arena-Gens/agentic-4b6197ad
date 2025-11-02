export default function TermsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Policy</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Terms of Service</h1>
        <p className="text-sm text-neutral-500">
          These terms govern your use of Luxora Studio services, including online purchases, atelier
          appointments, and digital content.
        </p>
      </div>
      <div className="space-y-4 text-sm text-neutral-600">
        <section>
          <h2 className="text-base font-medium text-neutral-900">Purchases</h2>
          <p className="mt-2">
            All sales are subject to availability. We reserve the right to refuse or cancel any order
            placed with incorrect pricing or availability information.
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-neutral-900">Intellectual property</h2>
          <p className="mt-2">
            The Luxora name, logos, product designs, and photography are trademarks and may not be
            reproduced without permission.
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-neutral-900">Governing law</h2>
          <p className="mt-2">
            These terms are governed by the laws of the State of New York, USA. Disputes will be
            resolved through binding arbitration in Manhattan, NY.
          </p>
        </section>
      </div>
    </div>
  );
}
