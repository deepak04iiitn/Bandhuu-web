const footerLinks = ["Privacy", "Terms", "Editorial Policy", "Contact"];

export default function Footer() {
  return (
    <footer className="flex flex-col gap-12 p-8 lg:p-16 bg-surface w-full relative z-10">
      <div className="flex flex-col lg:flex-row justify-between items-center lg:items-end gap-8 w-full">
        <span
          className="font-display-lg text-display-lg text-outline opacity-20 leading-none tracking-tighter"
          aria-hidden="true"
        >
          BANDHUU
        </span>
        <p className="font-label-caps text-label-caps text-on-surface-variant tracking-widest">
          © 2024 BANDHUU — A Modern Colophon
        </p>
      </div>

      <div className="flex flex-wrap gap-8 lg:gap-12 border-t border-outline-variant pt-8 w-full justify-center lg:justify-start">
        {footerLinks.map((link) => (
          <a
            key={link}
            href="#"
            className="font-label-caps text-label-caps text-on-surface-variant hover:text-primary transition-colors tracking-widest"
          >
            {link}
          </a>
        ))}
      </div>
    </footer>
  );
}
