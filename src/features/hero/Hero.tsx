import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { ArchitectureDiagram } from './ArchitectureDiagram';

export function Hero() {



  return (
    <section
      id="top"
      className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28"
    >
      <div className="absolute inset-0 hero-grid pointer-events-none" aria-hidden="true" />
      <div
        className="absolute inset-x-0 top-0 h-[600px] pointer-events-none"
        style={{
          background:
            'radial-gradient(600px 300px at 50% 0%, rgba(59,130,246,0.12), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10 lg:items-center">
          <div className="lg:col-span-6">
            <Badge>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" aria-hidden="true" />
              Estudio de Desarrollo Web &amp; Software a Medida
            </Badge>

            <h1 className="mt-6 text-4xl sm:text-5xl lg:text-[56px] lg:leading-[1.05] font-bold tracking-[-0.03em] text-ink">
              Software a medida con{' '}
              <span className="text-accent">diseño impecable</span> y
              arquitectura segura.
            </h1>

            <p className="mt-6 max-w-xl text-[15.5px] leading-relaxed text-muted">
              Somos un equipo de{' '}
              <strong className="text-ink font-semibold">3 especialistas</strong>{' '}
              construyendo aplicaciones web, sistemas internos y plataformas
              digitales sin burocracia. Hablas directamente con quienes diseñan
              y programan tu proyecto.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Button href="#contacto">
                Agendar charla inicial
                <ArrowIcon />
              </Button>
              <Button href="#demos" variant="secondary">
                Explorar demos técnicas
                <ArrowDownIcon />
              </Button>
            </div>

            <p className="mt-6 flex items-center gap-2 text-xs text-muted font-mono">
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path
                  d="M2 6l2.5 2.5L10 3.5"
                  stroke="#10B981"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              Respuesta en &lt;24h · Sin costos de descubrimiento
            </p>
          </div>

          <div className="lg:col-span-6">
            <ArchitectureDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}

function ArrowIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M3 11L11 3M11 3H5M11 3v6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ArrowDownIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
      <path
        d="M7 2v10M2 7l5 5 5-5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
