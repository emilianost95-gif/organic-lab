import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Send, User } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { ASSISTANT_ENTRIES, SUGGESTED_QUESTIONS } from '@/data/assistantKnowledge';
import { answer } from '@/engine/assistant';
import type { AssistantEntry } from '@/types/learning';

interface Message {
  id: number;
  from: 'estudiante' | 'asistente';
  text: string;
  entry?: AssistantEntry;
  suggestions?: AssistantEntry[];
}

const WELCOME: Message = {
  id: 0,
  from: 'asistente',
  text: 'Hola. Preguntame lo que quieras sobre química orgánica. Respondo con explicaciones sencillas y ejemplos de todos los días. Si no sé algo, te lo digo: no invento.',
};

export function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [draft, setDraft] = useState('');
  const nextId = useRef(1);
  const endRef = useRef<HTMLDivElement>(null);

  const ask = (question: string) => {
    const text = question.trim();
    if (!text) return;

    const reply = answer(text, ASSISTANT_ENTRIES);
    const studentMessage: Message = { id: nextId.current++, from: 'estudiante', text };

    const assistantMessage: Message =
      reply.kind === 'respuesta' && reply.entry
        ? {
            id: nextId.current++,
            from: 'asistente',
            text: reply.entry.answer,
            entry: reply.entry,
            suggestions: reply.suggestions,
          }
        : {
            id: nextId.current++,
            from: 'asistente',
            text:
              'Esa no la sé responder con seguridad, así que prefiero no inventarte una respuesta. Probá con alguna de estas, que sí puedo contestar:',
            suggestions:
              reply.suggestions.length > 0
                ? reply.suggestions
                : ASSISTANT_ENTRIES.filter((entry) => entry.category === 'fundamentos').slice(0, 3),
          };

    setMessages((prev) => [...prev, studentMessage, assistantMessage]);
    setDraft('');
    window.setTimeout(() => endRef.current?.scrollIntoView({ behavior: 'smooth' }), 60);
  };

  return (
    <>
      <PageHeader
        eyebrow="Pregúntale a la Química"
        title="Un asistente que explica, no que adivina"
        description="Funciona sin internet: las respuestas están guardadas dentro de la aplicación. Si no sabe algo, lo dice."
      />

      {/* Conversación */}
      <div
        role="log"
        aria-label="Conversación con el asistente"
        aria-live="polite"
        className="mb-4 space-y-3"
      >
        {messages.map((message) => (
          <div
            key={message.id}
            className={
              message.from === 'estudiante'
                ? 'flex justify-end'
                : 'flex justify-start'
            }
          >
            <div
              className={
                message.from === 'estudiante'
                  ? 'max-w-[85%] rounded-2xl rounded-br-sm border border-accent/30 bg-accent/10 px-4 py-3'
                  : 'max-w-[92%] rounded-2xl rounded-bl-sm border border-white/10 bg-lab-900/70 px-4 py-3'
              }
            >
              <p className="mb-1 flex items-center gap-1.5 text-[11px] uppercase tracking-wider text-slate-400">
                {message.from === 'estudiante' ? (
                  <>
                    <User size={12} aria-hidden="true" /> Vos
                  </>
                ) : (
                  <>
                    <Bot size={12} aria-hidden="true" /> Asistente
                  </>
                )}
              </p>

              <p className="text-sm leading-relaxed text-slate-200">{message.text}</p>

              {message.entry?.example && (
                <p className="mt-2 rounded-lg border border-white/10 bg-lab-950/50 px-3 py-2 text-sm leading-relaxed text-slate-400">
                  <span className="text-xs uppercase tracking-wider text-slate-400">Ejemplo: </span>
                  {message.entry.example}
                </p>
              )}

              {message.entry?.link && (
                <Link
                  to={message.entry.link.to}
                  className="mt-2 inline-flex items-center gap-1.5 text-sm text-accent hover:underline"
                >
                  {message.entry.link.label}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              )}

              {message.suggestions && message.suggestions.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {message.suggestions.map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => ask(entry.questions[0] ?? '')}
                      className="rounded-lg border border-white/10 bg-lab-800 px-2.5 py-1.5 text-xs text-slate-300 transition hover:border-white/30 hover:text-white"
                    >
                      {entry.questions[0]}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={endRef} />
      </div>

      {/* Entrada */}
      <form
        onSubmit={(event) => {
          event.preventDefault();
          ask(draft);
        }}
        className="sticky bottom-20 mb-6 lg:bottom-4"
      >
        <label htmlFor="pregunta" className="sr-only">
          Escribí tu pregunta
        </label>
        <div className="flex gap-2 rounded-2xl border border-white/10 bg-lab-900 p-2">
          <input
            id="pregunta"
            type="text"
            value={draft}
            onChange={(event) => setDraft(event.target.value)}
            placeholder="¿Qué es un alcano?"
            className="flex-1 bg-transparent px-3 py-2 text-sm text-slate-100 placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="submit"
            disabled={!draft.trim()}
            aria-label="Enviar pregunta"
            className="rounded-xl bg-accent px-4 py-2 text-lab-950 transition hover:bg-accent-soft disabled:opacity-40"
          >
            <Send size={17} aria-hidden="true" />
          </button>
        </div>
      </form>

      {/* Sugerencias */}
      <section aria-labelledby="sugerencias">
        <h2 id="sugerencias" className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Para empezar
        </h2>
        <div className="mb-6 flex flex-wrap gap-2">
          {SUGGESTED_QUESTIONS.map((question) => (
            <button
              key={question}
              type="button"
              onClick={() => ask(question)}
              className="rounded-xl border border-white/10 bg-lab-900/60 px-3 py-2 text-sm text-slate-300 transition hover:border-white/25 hover:text-white"
            >
              {question}
            </button>
          ))}
        </div>
      </section>

      <Card>
        <h2 className="text-sm font-semibold text-white">Cómo funciona</h2>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
          No hay inteligencia artificial ni conexión a un servidor: el asistente busca dentro de{' '}
          {ASSISTANT_ENTRIES.length} respuestas escritas y guardadas en la propia aplicación.
          Reconoce la pregunta aunque la escribas sin tildes o con otras palabras, y cuando no
          encuentra nada con seguridad lo dice en vez de inventar.
        </p>
      </Card>
    </>
  );
}
