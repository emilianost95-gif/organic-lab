import { Fragment } from 'react';
import { cn } from '@/utils/cn';

interface FormulaProps {
  /** Ej: "C2H6O", "CH3-CH2-OH", "CnH2n+2" */
  value: string;
  className?: string;
}

interface Token {
  text: string;
  sub: boolean;
}

/**
 * Escribe una fórmula química con los subíndices donde corresponde:
 * C2H6O se ve como C₂H₆O y CnH2n+2 como Cn H2n+2 con el subíndice completo.
 */
export function Formula({ value, className }: FormulaProps) {
  return (
    <span className={cn('formula', className)}>
      {tokenize(value).map((token, index) => (
        <Fragment key={`${index}-${token.text}`}>
          {token.sub ? <sub className="text-[0.72em]">{token.text}</sub> : token.text}
        </Fragment>
      ))}
    </span>
  );
}

const isDigit = (char: string | undefined) => char !== undefined && char >= '0' && char <= '9';
const isLetter = (char: string | undefined) => char !== undefined && /[A-Za-z)]/.test(char);

function tokenize(value: string): Token[] {
  const tokens: Token[] = [];
  let plain = '';

  const flush = () => {
    if (plain) {
      tokens.push({ text: plain, sub: false });
      plain = '';
    }
  };

  let i = 0;
  while (i < value.length) {
    const char = value[i] as string;
    const previous = value[i - 1];

    // Un número es subíndice sólo si viene inmediatamente después de una letra.
    if (isDigit(char) && isLetter(previous)) {
      flush();
      let subscript = '';

      while (isDigit(value[i])) {
        subscript += value[i] as string;
        i += 1;
      }
      // Fórmulas generales: CnH2n+2, CnH2n-2
      if (value[i] === 'n') {
        subscript += 'n';
        i += 1;
        const sign = value[i];
        if ((sign === '+' || sign === '-') && isDigit(value[i + 1]) && !isLetter(value[i + 2])) {
          subscript += sign;
          i += 1;
          while (isDigit(value[i])) {
            subscript += value[i] as string;
            i += 1;
          }
        }
      }

      tokens.push({ text: subscript, sub: true });
      continue;
    }

    plain += char;
    i += 1;
  }

  flush();
  return tokens;
}
