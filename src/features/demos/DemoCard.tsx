import { Card } from '../../components/ui/Card';
import { DemoVisualSwitch } from './DemoVisuals';
import type { DemoItem } from './demosData';

export function DemoCard({ item }: { item: DemoItem }) {
  return (  
    <Card className="overflow-hidden flex flex-col">
      
      {item.img ? (
          <img
            src={item.img}
            alt={item.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <DemoVisualSwitch variant={item.visual} />
        )}
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-[15px] font-semibold tracking-[-0.01em]">
          {item.title}
        </h3>
        <p className="mt-2 text-[13px] leading-relaxed text-muted flex-1">
          {item.description}
        </p>
        <div className="mt-4 flex flex-wrap gap-1.5 font-mono text-[10px]">
          {item.stack.map((tech) => (
            <span
              key={tech}
              className="rounded border border-border bg-bg px-1.5 py-0.5 text-muted"
            >
              {tech}
            </span>
          ))}
        </div>
        <a
          href="#contacto"
          className="mt-5 inline-flex items-center gap-1.5 text-[12.5px] font-medium text-ink hover:text-accent transition-colors duration-300"
        >
          Ver arquitectura / Demo
          <svg width="11" height="11" viewBox="0 0 11 11" fill="none" aria-hidden="true">
            <path
              d="M2 9L9 2M9 2H3.5M9 2v5.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </a>
      </div>
    </Card>
  );
}
