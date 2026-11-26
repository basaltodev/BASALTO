import type { TextareaHTMLAttributes } from 'react';
import { cn } from '../../lib/utils';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  id: string;
  hint?: string;
}

export function Textarea({ label, id, hint, className, ...rest }: TextareaProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="block font-mono text-[10.5px] uppercase tracking-widest text-muted mb-2"
      >
        {label}
      </label>
      <textarea
        id={id}
        className={cn(
          'w-full rounded-lg border border-border bg-bg px-3.5 py-2.5 text-[14px] text-ink placeholder:text-muted/60 transition-colors duration-300 focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20 resize-y',
          className
        )}
        {...rest}
      />
      {hint && (
        <p className="mt-1.5 text-[11px] text-muted/70 font-mono">{hint}</p>
      )}
    </div>
  );
}
