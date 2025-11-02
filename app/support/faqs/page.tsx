const faqs = [
  {
    question: "Do you offer made-to-measure?",
    answer:
      "Yes. Select garments are eligible for bespoke tailoring through our atelier. Book an appointment to begin the process with a master tailor.",
  },
  {
    question: "What forms of payment do you accept?",
    answer:
      "We accept Visa, Mastercard, American Express, Apple Pay, Google Pay, and Klarna installments via Stripe.",
  },
  {
    question: "How do I care for my Luxora pieces?",
    answer:
      "Each garment includes a care card. Most knits can be hand-washed cold and laid flat. Outerwear and tailoring should be dry cleaned sparingly.",
  },
  {
    question: "Can I track my order?",
    answer:
      "Tracking links are provided via email once your order ships. You can also view live tracking within your account dashboard.",
  },
];

export default function FaqsPage() {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-16">
      <div className="flex flex-col gap-2">
        <span className="text-xs uppercase tracking-[0.4em] text-neutral-500">Support</span>
        <h1 className="text-3xl font-semibold text-neutral-900">Frequently asked questions</h1>
        <p className="text-sm text-neutral-500">
          Quick answers about ordering, sizing, and services. Contact our concierge for anything more
          bespoke.
        </p>
      </div>
      <div className="space-y-4">
        {faqs.map((faq) => (
          <div key={faq.question} className="rounded-3xl border border-neutral-200 bg-white/80 p-6">
            <h2 className="text-base font-medium text-neutral-900">{faq.question}</h2>
            <p className="mt-2 text-sm text-neutral-600">{faq.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
