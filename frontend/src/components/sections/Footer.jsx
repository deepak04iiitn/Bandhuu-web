import Link from "next/link";

const footerLinks = [
  { label: "Privacy",          href: "/privacy" },
  { label: "Terms",            href: "/terms" },
  { label: "Editorial Policy", href: "/editorial-policy" },
  { label: "Contact",          href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="flex flex-col gap-12 p-8 lg:p-16 bg-surface w-full relative z-10">
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end gap-8 w-full">
        <Link href="/">
          <span className="font-display-lg text-display-lg text-outline opacity-20 leading-none tracking-tighter hover:opacity-40 transition-opacity duration-200">
            BANDHUU
          </span>
        </Link>
        <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
          © 2024 BANDHUU — A Modern Colophon
        </p>
      </div>

      <div className="flex flex-wrap gap-8 lg:gap-12 border-t border-outline-variant pt-8 w-full justify-center lg:justify-start">
        {footerLinks.map(({ label, href }) => (
          <Link
            key={label}
            href={href}
            className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors tracking-widest"
          >
            {label}
          </Link>
        ))}
      </div>
    </footer>
  );
}
