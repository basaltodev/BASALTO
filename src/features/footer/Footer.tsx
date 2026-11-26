import { Logo } from '../../components/ui/Logo';
import { BRAND } from '../../lib/brand';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo size={28} />
            <div className="flex flex-col leading-tight">
              <span className="font-semibold tracking-tight text-[14px]">
                {BRAND.name}
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-muted">
                {BRAND.tagline}
              </span>
            </div>
            <span className="font-mono text-[10.5px] text-muted ml-2">
              © {year}
            </span>
          </div>

          <nav
            aria-label="Footer"
            className="flex items-center gap-5 text-[12.5px] text-muted"
          >
            <a href="#soluciones" className="hover:text-ink transition-colors">
              Soluciones
            </a>
            <a href="#demos" className="hover:text-ink transition-colors">
              Demos
            </a>
            <a href="#contacto" className="hover:text-ink transition-colors">
              Contacto
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
