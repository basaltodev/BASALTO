import { DemoCard } from './DemoCard';
import { demosData } from './demosData';

export function Demos() {
  return (
    <section id="demos" className="relative py-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">
              02 — Arquitectura &amp; Demos
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
              Prototipos funcionales, no casos de éxito falsos.
            </h2>
          </div>
          <p className="text-[14px] text-muted max-w-sm">
            Preferimos mostrarte lo que sabemos hacer antes de hablar de
            clientes que no tenemos. Cada solución es un sistema real que puedes
            explorar.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {demosData.map((item) => (
            <DemoCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}
