import { cn } from '../../lib/utils';
import { processData } from './processData';

export function Process() {
  return (
    <section id="proceso" className="relative py-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">
            03 — Proceso
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
            Un proceso transparente en 4 pasos.
          </h2>
          <p className="mt-4 text-muted text-[15px] leading-relaxed">
            Sin cajas negras, sin sorpresas en la factura. Sabes exactamente en
            qué punto está tu proyecto cada semana.
          </p>
        </div>

        <ol className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 list-none">
          {processData.map((step) => (
            <li
              key={step.num}
              className="relative rounded-2xl border border-border bg-surface p-6"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[11px] text-muted">
                  {step.num}
                </span>
                <span
                  className={cn(
                    'h-1.5 w-1.5 rounded-full',
                    step.accent === 'emerald' ? 'bg-emerald' : 'bg-accent'
                  )}
                  aria-hidden="true"
                />
              </div>
              <h3 className="mt-6 text-[15px] font-semibold">{step.title}</h3>
              <p className="mt-2 text-[13px] leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
