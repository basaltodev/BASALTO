import type { InputHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
}

export function Input({ label, id, className, ...rest }: InputProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-mono text-[10.5px] uppercase tracking-widest text-muted mb-2"
      >
        {label}
      </label>
      <input
        id={id}
        className={cn(
          'w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-[14px] text-ink placeholder:text-muted/60 transition-colors duration-300 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20',
          className
        )}
        {...rest}
      />
    </div>
  );
}
