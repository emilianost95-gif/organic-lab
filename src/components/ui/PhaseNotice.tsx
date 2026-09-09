import { Hammer } from 'lucide-react';
import { Card } from './Card';

interface PhaseNoticeProps {
  phase: number;
  /** Lo que va a contener realmente esta sección cuando esté construida. */
  contents: string[];
}

/**
 * Aviso honesto para las secciones que todavía no se construyeron.
 * No es un "lorem ipsum": dice exactamente qué va a haber acá y en qué fase.
 */
export function PhaseNotice({ phase, contents }: PhaseNoticeProps) {
  return (
    <Card className="border-dashed">
      <div className="flex items-start gap-3">
        <span
          className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent"
          aria-hidden="true"
        >
          <Hammer size={18} />
        </span>
        <div>
          <h2 className="text-sm font-semibold text-white">
            Se construye en la Fase {phase}
          </h2>
          <p className="mt-1 text-sm text-slate-400">Esta sección va a incluir:</p>
          <ul className="mt-3 space-y-1.5">
            {contents.map((item) => (
              <li key={item} className="flex gap-2 text-sm text-slate-300">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
