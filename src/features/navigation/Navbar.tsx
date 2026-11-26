import { useEffect, useState } from 'react';
import { Logo } from '../../components/ui/Logo';
import { BRAND, NAV_LINKS, NAV_CTA } from '../../lib/brand';

export function Navbar() {
  const [open, setOpen] = useState(false);

  // Cierra el menú móvil al navegar
  useEffect(() => {
    if (!open) return;
    const close = () => setOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <nav
        aria-label="Navegación principal"
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="mt-3 flex h-14 items-center justify-between rounded-xl border border-border bg-bg/60 px-4 sm:px-5 backdrop-blur-md supports-[backdrop-filter]:bg-bg/40">
          <a
            href="#top"
            className="flex items-center gap-2.5 group"
            aria-label={`${BRAND.name} — inicio`}
          >
            <Logo size={24} />
            <span className="font-semibold tracking-tight text-[15px]">
              {BRAND.name}
            </span>
          </a>

          <ul className="hidden md:flex items-center gap-7 text-[13.5px] text-muted">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="hover:text-ink transition-colors duration-300"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={NAV_CTA.href}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-ink px-3.5 py-2 text-[13px] font-semibold text-bg transition-all duration-300 ease-smooth hover:bg-white hover:shadow-[0_0_0_1px_rgba(255,255,255,0.12),0_8px_24px_-8px_rgba(59,130,246,0.5)]"
            >
              {NAV_CTA.label}
              <svg
                width="12"
                height="12"
                viewBox="0 0 12 12"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M3 9L9 3M9 3H4M9 3v5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={open}
              aria-controls="mobile-menu"
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted hover:text-ink transition-colors"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M2 4h12M2 8h12M2 12h12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>
        </div>

        {open && (
          <div
            id="mobile-menu"
            className="md:hidden mt-2 rounded-xl border border-border bg-bg/90 backdrop-blur-md overflow-hidden"
          >
            <ul className="flex flex-col p-2 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-muted hover:text-ink hover:bg-white/5 transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-1 pt-2 border-t border-border">
                <a
                  href={NAV_CTA.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-lg bg-ink px-3 py-2.5 text-center font-semibold text-bg"
                >
                  {NAV_CTA.label}
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
