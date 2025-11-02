import Link from "next/link";

const footerLinks = [
  {
    title: "Customer Care",
    links: [
      { label: "Shipping & Returns", href: "/support/shipping" },
      { label: "FAQs", href: "/support/faqs" },
      { label: "Size Guide", href: "/support/size-guide" },
    ],
  },
  {
    title: "Our Story",
    links: [
      { label: "About Luxora", href: "/about" },
      { label: "Sustainability", href: "/about/sustainability" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "https://www.instagram.com" },
      { label: "Pinterest", href: "https://www.pinterest.com" },
      { label: "Newsletter", href: "/newsletter" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-white">
      <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-16 md:grid-cols-4">
        <div className="flex flex-col gap-4">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-neutral-900">
            LUXORA
          </span>
          <p className="text-sm leading-relaxed text-neutral-500">
            Elevated essentials and statement pieces crafted with precision and a
            focus on sustainable luxury.
          </p>
        </div>
        {footerLinks.map((section) => (
          <div key={section.title} className="flex flex-col gap-4">
            <span className="text-sm font-semibold uppercase tracking-[0.2em] text-neutral-900">
              {section.title}
            </span>
            <ul className="space-y-2 text-sm text-neutral-500">
              {section.links.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="transition hover:text-neutral-900"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-neutral-200 py-6">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-neutral-400 md:flex-row">
          <span>&copy; {new Date().getFullYear()} LUXORA Studio. All rights reserved.</span>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-neutral-600">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-neutral-600">
              Terms of Service
            </Link>
            <Link href="/cookies" className="hover:text-neutral-600">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
