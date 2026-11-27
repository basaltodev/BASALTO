export function Team() {
  return (
    <section id="nosotros" className="relative py-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 lg:items-center">
          <div className="lg:col-span-5">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">
              04 — Equipo
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
              Tres socios. Cero capas intermedias.
            </h2>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <p className="text-[15px] leading-relaxed text-muted">
              Somos{' '}
              <strong className="text-ink">
                3 socios apasionados por el código bien hecho
              </strong>{' '}
              y el buen diseño. No tenemos una estructura corporativa que
              mantener ni un equipo comercial que llenar de reuniones.
            </p>
            <p className="text-[15px] leading-relaxed text-muted">
              Tomamos <strong className="text-ink">pocos proyectos a la vez</strong>{' '}
              — de forma intencional. Cada cliente trabaja codo a codo con quien
              diseña y programa su solución. Esa es la garantía artesanal que un
              equipo grande no puede darte.
            </p>

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <div className="flex -space-x-2" aria-hidden="true">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-bg bg-surface font-mono text-[11px] text-accent">
                  U
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-bg bg-surface font-mono text-[11px] text-emerald">
                  L
                </span>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-bg bg-surface font-mono text-[11px] text-ink">
                  R
                </span>
              </div>
              <p className="text-[13px] text-muted font-mono">
                Diseño · Backend · Frontend
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
