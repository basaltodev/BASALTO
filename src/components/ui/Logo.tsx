import { cn } from '../../lib/utils';
import logo from '../../logo.png';


interface LogoProps {
  size?: number;
  className?: string;
  title?: string;
}
export function Logo({ size = 35, className = '', title = 'BASALTO' }: LogoProps) {
  return (
    <img
      src={logo}
      alt={title}
      width={size}
      height={size}
      className={cn('object-contain rounded-md', className)}
    />
  );
}   