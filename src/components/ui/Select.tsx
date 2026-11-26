import type { SelectHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  children: ReactNode;
}

export function Select({ label, id, children, className, ...rest }: SelectProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-mono text-[10.5px] uppercase tracking-widest text-muted mb-2"
      >
        {label}
      </label>
      <select
        id={id}
        className={cn(
          'select-arrow w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-[14px] text-ink transition-colors duration-300 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20',
          className
        )}
        {...rest}
      >
        {children}
      </select>
    </div>
  );
}
