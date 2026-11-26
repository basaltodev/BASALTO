import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md' | 'lg';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
  href?: string;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:bg-blue-500 hover:shadow-[0_0_0_1px_rgba(59,130,246,0.4),0_12px_32px_-12px_rgba(59,130,246,0.8)]',
  secondary:
    'border border-border bg-surface/60 text-ink hover:border-white/20 hover:bg-surface',
  ghost: 'text-ink hover:bg-white/5',
};

const sizes: Record<Size, string> = {
  sm: 'px-3.5 py-2 text-[13px]',
  md: 'px-5 py-3 text-[14px]',
  lg: 'px-6 py-3.5 text-[15px]',
};

const shared =
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-all duration-300 ease-smooth disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none disabled:hover:bg-accent';

type ButtonProps = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'> & {
    href?: undefined;
  };

type AnchorProps = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  'aria-label'?: string;
};

export function Button(props: ButtonProps | AnchorProps) {
  const { variant = 'primary', size = 'md', className, children } = props;
  const cls = cn(shared, variants[variant], sizes[size], className);

  if ('href' in props && props.href) {
    const { href, target, rel, ...rest } = props as AnchorProps;
    const isExternal = /^https?:\/\//.test(href);
    return (
      <a
        href={href}
        className={cls}
        target={target ?? (isExternal ? '_blank' : undefined)}
        rel={rel ?? (isExternal ? 'noopener noreferrer' : undefined)}
        {...rest}
      >
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, ...rest } =
    props as ButtonProps;
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
