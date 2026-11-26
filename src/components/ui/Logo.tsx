import { cn } from '../../lib/utils';

interface LogoProps {
  size?: number;
  className?: string;
  title?: string;
}

export function Logo({ size = 40, className = '', title = 'BASALTO' }: LogoProps) {
  return (
    <img
      src="/logo.jpg" 
      alt={title}
      width={size}
      height={size}
      className={cn('object-contain rounded-md', className)}
    />
  );
}
