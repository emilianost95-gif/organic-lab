import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/utils/cn';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  /** Color de acento de la tarjeta (ej. color de la familia química). */
  accent?: string;
  interactive?: boolean;
}

export function Card({ children, className, accent, interactive, style, ...rest }: CardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-white/10 bg-lab-900/70 p-5 shadow-lg shadow-black/20 backdrop-blur',
        interactive &&
          'transition duration-200 hover:-translate-y-0.5 hover:border-white/20 hover:shadow-xl',
        className,
      )}
      style={accent ? { ...style, borderTopColor: accent, borderTopWidth: 2 } : style}
      {...rest}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className }: { children: ReactNode; className?: string }) {
  return <h3 className={cn('text-base font-semibold text-white', className)}>{children}</h3>;
}

export function CardBody({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn('mt-1.5 text-sm leading-relaxed text-slate-400', className)}>{children}</p>;
}
