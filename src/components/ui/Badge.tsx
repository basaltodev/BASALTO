import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

interface BadgeProps {
  children: ReactNode;
  className?: string;
  tone?: 'default' | 'accent' | 'emerald';
}

const tones = {
  default: 'border-border bg-surface/60 text-muted',
  accent: 'border-accent/30 bg-accent/10 text-accent',
  emerald: 'border-emerald/30 bg-emerald/10 text-emerald',
} as const;

export function Badge({ children, className, tone = 'default' }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[11px]',
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
