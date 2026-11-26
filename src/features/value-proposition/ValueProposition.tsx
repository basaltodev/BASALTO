import { Card } from '../../components/ui/Card';
import { cn } from '../../lib/utils';
import { valueData, type ValueItem } from './valueData';

export function ValueProposition() {
  return (
    <section
      id="soluciones"
      className="relative py-24 border-t border-border"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-widest text-muted mb-4">
            01 — Propuesta
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">
            Cuatro razones concretas para trabajar con nosotros.
          </h2>
          <p className="mt-4 text-muted text-[15px] leading-relaxed">
            Nada de métricas inventadas ni casos de éxito de fantasía. Esto es
            lo que realmente hacemos distinto.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {valueData.map((item) => (
            <ValueCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ValueCard({ item }: { item: ValueItem }) {
  const isWide = item.span === 'wide';
  return (
    <Card
      className={cn(
        'p-7 sm:p-8',
        isWide ? 'lg:col-span-7' : 'lg:col-span-5'
      )}
    >
      <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-bg">
        <Icon name={item.icon} />
      </span>
      <h3
        className={cn(
          'mt-5 font-semibold tracking-[-0.02em]',
          isWide ? 'text-xl' : 'text-lg'
        )}
      >
        {item.title}
      </h3>
      <p className="mt-2 text-[14px] leading-relaxed text-muted">
        {item.description}
      </p>
    </Card>
  );
}

function Icon({ name }: { name: ValueItem['icon'] }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 16 16',
    fill: 'none',
    'aria-hidden': true,
  } as const;
  switch (name) {
    case 'code':
      return (
        <svg {...common}>
          <path
            d="M8 2L14 5v3c0 3-2.5 5-6 6-3.5-1-6-3-6-6V5l6-3z"
            stroke="#3B82F6"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'shield':
      return (
        <svg {...common}>
          <rect x="3" y="6.5" width="10" height="7" rx="1.5" stroke="#10B981" strokeWidth="1.4" />
          <path d="M5.5 6.5V4.5a2.5 2.5 0 015 0v2" stroke="#10B981" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'layout':
      return (
        <svg {...common}>
          <rect x="2" y="3" width="12" height="10" rx="1.5" stroke="#3B82F6" strokeWidth="1.4" />
          <path d="M2 6h12" stroke="#3B82F6" strokeWidth="1.4" />
          <circle cx="4.5" cy="4.5" r=".5" fill="#3B82F6" />
        </svg>
      );
    case 'users':
      return (
        <svg {...common}>
          <circle cx="5" cy="6" r="2" stroke="#3B82F6" strokeWidth="1.4" />
          <circle cx="11" cy="6" r="2" stroke="#3B82F6" strokeWidth="1.4" />
          <path d="M2 13c0-1.6 1.3-3 3-3s3 1.4 3 3M8 13c0-1.6 1.3-3 3-3s3 1.4 3 3" stroke="#3B82F6" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
  }
}
