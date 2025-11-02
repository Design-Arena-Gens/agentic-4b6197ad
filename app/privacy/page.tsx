export default function PrivacyPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Policy</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Privacy Notice</h1>
        <p className="text-sm text-neutral-500">
          We respect your privacy and use your data only to deliver a bespoke experience. Below you
          can review how Luxora Studio collects, stores, and protects information.
        </p>
      </div>
      <div className="space-y-4 text-sm text-neutral-600">
        <section>
          <h2 className="text-base font-medium text-neutral-900">Data we collect</h2>
          <p className="mt-2">
            Contact details, purchase history, and appointment preferences help us tailor your
            experience. Payment data is securely processed by Stripe and never stored on our servers.
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-neutral-900">Your rights</h2>
          <p className="mt-2">
            Request access, updates, or deletion of your personal data at any time by contacting
            privacy@luxorastudio.com. We respond within 48 hours.
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-neutral-900">Security</h2>
          <p className="mt-2">
            Our infrastructure follows industry best practices including end-to-end encryption,
            annual audits, and role-based access controls.
          </p>
        </section>
      </div>
    </div>
  );
}
