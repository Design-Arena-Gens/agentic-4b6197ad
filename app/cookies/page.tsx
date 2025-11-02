export default function CookiesPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Policy</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Cookie preferences</h1>
        <p className="text-sm text-neutral-500">
          We use cookies to tailor your experience, analyze traffic, and enable secure checkout.
          Manage your preferences below.
        </p>
      </div>
      <div className="space-y-4 text-sm text-neutral-600">
        <section>
          <h2 className="text-base font-medium text-neutral-900">Essential cookies</h2>
          <p className="mt-2">
            Required for site functionality such as cart persistence, authentication, and security.
            These cannot be disabled.
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-neutral-900">Analytics</h2>
          <p className="mt-2">
            Optional cookies help us understand how clients interact with Luxora. Disable anytime by
            emailing privacy@luxorastudio.com.
          </p>
        </section>
        <section>
          <h2 className="text-base font-medium text-neutral-900">Advertising</h2>
          <p className="mt-2">
            We do not sell your data. Occasional campaigns may use anonymized segments to highlight
            limited capsules.
          </p>
        </section>
      </div>
    </div>
  );
}
