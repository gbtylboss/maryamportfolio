import { PortfolioIcon } from "@/components/portfolio/icons";

const footerLinks = [
  { name: "Email", href: "mailto:gbtylboss@gmail.com", icon: "mail" as const },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 px-4 py-8 sm:px-6">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <p className="text-sm font-semibold text-white">Maryam Ashfaq</p>
          <p className="mt-1 text-sm text-slate-400">© 2026</p>
        </div>
        <div className="flex items-center gap-3">
          {footerLinks.map((link) => (
            <a
              aria-label={link.name}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-200 transition hover:border-sky-300/40 hover:bg-white/10 hover:text-white"
              href={link.href}
              key={link.name}
              rel="noreferrer"
              target={link.href.startsWith("http") ? "_blank" : undefined}
            >
              <PortfolioIcon className="h-5 w-5" name={link.icon} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
