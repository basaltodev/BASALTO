  import { BRAND } from '../../lib/brand';
  import { ContactForm } from './ContactForm';

  export function Contact() {
    return (
      <section
        id="contacto"
        className="relative py-24 border-t border-border overflow-hidden"
      >
        <div
          className="absolute inset-x-0 bottom-0 h-[400px] pointer-events-none"
          style={{
            background:
              'radial-gradient(500px 240px at 50% 100%, rgba(59,130,246,0.10), transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">
                05 — Contacto
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
                Hablemos de tu proyecto.
              </h2>
              <p className="mt-4 text-muted text-[15px] leading-relaxed">
                Cuéntanos qué necesitas construir. Respondemos en menos de 24
                horas hábiles con una primera evaluación honesta — aunque no
                seamos el fit adecuado.
              </p>

              <div className="mt-8 space-y-3 text-[13.5px]">
                <p className="flex items-center gap-3 text-muted">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60 w-16">
                    Email
                  </span>
                  <a
                    href={`mailto:${BRAND.email}`}
                    className="hover:text-ink transition-colors"
                  >
                    {BRAND.email}
                  </a>
                </p>
                <p className="flex items-center gap-3 text-muted">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink/60 w-16">
                    Ubicación
                  </span>
                  <span>{BRAND.location}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    );
  }
