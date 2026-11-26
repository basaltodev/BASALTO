import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { useCardGlow } from '../../hooks/useCardGlow';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  glow?: boolean;
  className?: string;
}

export function Card({ children, glow = true, className, ...rest }: CardProps) {
  const ref = useCardGlow<HTMLDivElement>();
  return (
    <div
      ref={glow ? ref : undefined}
      className={cn(
        'rounded-2xl border border-border bg-surface',
        glow && 'card-glow',
        className
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
