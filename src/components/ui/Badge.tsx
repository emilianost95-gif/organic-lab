import type { ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface BadgeProps {
  children: ReactNode;
  /** Color semántico (ej. el de la familia química). Se aplica por estilo, no por clase. */
  color?: string;
  className?: string;
}

export function Badge({ children, color, className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium',
        color ? 'border' : 'border border-white/10 bg-white/5 text-slate-300',
        className,
      )}
      style={
        color
          ? {
              color,
              borderColor: `${color}55`,
              backgroundColor: `${color}1a`,
            }
          : undefined
      }
    >
      {children}
    </span>
  );
}
