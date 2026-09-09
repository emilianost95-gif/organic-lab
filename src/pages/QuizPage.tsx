import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { QuestionCard } from '@/components/quiz/QuestionCard';
import { QUIZ_QUESTIONS } from '@/data/quizQuestions';
import { feedbackFor, questionsForLevel, summarize } from '@/engine/quiz';
import { progressActions, useProgress } from '@/hooks/useProgress';
import { LEVELS } from '@/types/assessment';
import type { AnsweredQuestion, Level, QuizQuestion } from '@/types/assessment';
import { cn } from '@/utils/cn';

const LEVEL_INFO: Record<Level, { description: string; color: string }> = {
  principiante: {
    description: 'Qué es la química orgánica, el carbono y los tipos de enlace.',
    color: '#4ade80',
  },
  intermedio: {
    description: 'Familias, fórmulas generales y reconocimiento de grupos funcionales.',
    color: '#fbbf24',
  },
  avanzado: {
    description: 'Identificar moléculas, isomería y relacionar con la vida diaria.',
    color: '#f87171',
  },
};

export function QuizPage() {
  const progress = useProgress();
  const [level, setLevel] = useState<Level | null>(null);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<AnsweredQuestion[]>([]);
  const [finished, setFinished] = useState(false);

  const start = (chosen: Level) => {
    setLevel(chosen);
    setQuestions(questionsForLevel(QUIZ_QUESTIONS, chosen));
    setCurrent(0);
    setAnswers([]);
    setFinished(false);
  };

  const reset = () => {
    setLevel(null);
    setQuestions([]);
    setAnswers([]);
    setFinished(false);
  };

  const summary = useMemo(() => summarize(questions, answers), [questions, answers]);

  const handleAnswer = (correct: boolean, given: AnsweredQuestion['given']) => {
    const question = questions[current];
    if (!question) return;
    setAnswers((prev) => [...prev, { questionId: question.id, correct, given }]);
  };

  const goNext = () => {
    if (current + 1 < questions.length) {
      setCurrent((value) => value + 1);
      return;
    }
    if (level) {
      const finalSummary = summarize(questions, answers);
      progressActions.recordQuizAttempt({
        level,
        score: finalSummary.score,
        total: finalSummary.total,
        date: new Date().toISOString(),
        answers,
      });
    }
    setFinished(true);
  };

  // --- Selección de nivel -------------------------------------------------
  if (!level) {
    return (
      <>
        <PageHeader
          eyebrow="Quiz"
          title="Comprobá lo que entendiste"
          description="Tres niveles con distintos tipos de pregunta. Al terminar ves tu puntaje, tu porcentaje y la explicación de cada respuesta."
        />

        <div className="grid gap-3 sm:grid-cols-3">
          {LEVELS.map((item) => {
            const info = LEVEL_INFO[item];
            const attempts = progress.quizAttempts.filter((attempt) => attempt.level === item);
            const best = attempts.reduce(
              (max, attempt) => Math.max(max, Math.round((attempt.score / attempt.total) * 100)),
              0,
            );
            const total = QUIZ_QUESTIONS.filter((question) => question.level === item).length;

            return (
              <Card key={item} accent={info.color} className="flex flex-col">
                <h2 className="text-base font-semibold capitalize text-white">{item}</h2>
                <p className="mt-1.5 flex-1 text-sm leading-relaxed text-slate-400">
                  {info.description}
                </p>
                <p className="mt-3 font-mono text-xs text-slate-400">
                  {total} preguntas
                  {attempts.length > 0 && ` · mejor ${best}%`}
                </p>
                <Button className="mt-4" onClick={() => start(item)}>
                  Empezar
                  <ArrowRight size={16} aria-hidden="true" />
                </Button>
              </Card>
            );
          })}
        </div>

        <Card className="mt-6">
          <h2 className="text-sm font-semibold text-white">La regla del proyecto</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
            Nunca vas a leer sólo «incorrecto». Cada respuesta viene con su explicación, así que
            equivocarse también sirve para aprender.
          </p>
        </Card>
      </>
    );
  }

  // --- Resultados ---------------------------------------------------------
  if (finished) {
    return (
      <>
        <PageHeader
          eyebrow={`Quiz ${level}`}
          title={`${summary.score} de ${summary.total} correctas`}
          description={feedbackFor(summary.percentage)}
        />

        <Card className="mb-6">
          <ProgressBar
            value={summary.score}
            max={summary.total}
            color={LEVEL_INFO[level].color}
            label={`Porcentaje de acierto: ${summary.percentage}%`}
          />
          <dl className="mt-5 grid grid-cols-3 gap-4 text-center">
            <div>
              <dt className="text-xs text-slate-400">Correctas</dt>
              <dd className="mt-0.5 font-mono text-2xl font-bold text-emerald-400">
                {summary.score}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Incorrectas</dt>
              <dd className="mt-0.5 font-mono text-2xl font-bold text-red-400">
                {summary.wrong.length}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-slate-400">Porcentaje</dt>
              <dd className="mt-0.5 font-mono text-2xl font-bold text-white">
                {summary.percentage}%
              </dd>
            </div>
          </dl>

          {summary.weakTopics.length > 0 && (
            <div className="mt-5 rounded-xl border border-white/10 bg-lab-950/50 px-4 py-3">
              <p className="text-xs uppercase tracking-wider text-slate-400">Para repasar</p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {summary.weakTopics.map((topic) => (
                  <Badge key={topic}>{topic}</Badge>
                ))}
              </div>
            </div>
          )}
        </Card>

        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-slate-400">
          Revisión pregunta por pregunta
        </h2>
        <ul className="mb-6 space-y-2">
          {questions.map((question) => {
            const answer = answers.find((item) => item.questionId === question.id);
            const correct = answer?.correct ?? false;
            return (
              <li
                key={question.id}
                className={cn(
                  'rounded-xl border px-4 py-3',
                  correct
                    ? 'border-emerald-400/25 bg-emerald-400/5'
                    : 'border-red-400/25 bg-red-400/5',
                )}
              >
                <p className="text-sm font-medium text-white">
                  {questionTitle(question)}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-slate-300">
                  {question.explanation}
                </p>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-wrap gap-2">
          <Button onClick={() => start(level)}>
            <RotateCcw size={16} aria-hidden="true" />
            Repetir este nivel
          </Button>
          <Button variant="secondary" onClick={reset}>
            Elegir otro nivel
          </Button>
          <ButtonLink to="/aprender" variant="ghost">
            Volver a estudiar
          </ButtonLink>
        </div>
      </>
    );
  }

  // --- Pregunta en curso --------------------------------------------------
  const question = questions[current];
  if (!question) return null;
  const answered = answers.length > current;

  return (
    <>
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between gap-3">
          <p className="text-sm text-slate-400">
            Pregunta {current + 1} de {questions.length}
          </p>
          <button
            type="button"
            onClick={reset}
            className="text-xs text-slate-400 underline hover:text-slate-300"
          >
            Salir del quiz
          </button>
        </div>
        <ProgressBar
          value={current}
          max={questions.length}
          color={LEVEL_INFO[level].color}
          showValue={false}
        />
      </div>

      <QuestionCard key={question.id} question={question} onAnswer={handleAnswer} />

      {answered && (
        <div className="mt-5 flex justify-end">
          <Button onClick={goNext}>
            {current + 1 < questions.length ? 'Siguiente pregunta' : 'Ver resultados'}
            <ArrowRight size={16} aria-hidden="true" />
          </Button>
        </div>
      )}

      <p className="mt-6 text-center text-xs text-slate-400">
        ¿Te trabaste? Podés{' '}
        <Link to="/grupos-funcionales" className="text-slate-400 underline">
          consultar la tabla de grupos funcionales
        </Link>{' '}
        y volver.
      </p>
    </>
  );
}

function questionTitle(question: QuizQuestion): string {
  switch (question.type) {
    case 'alternativas':
    case 'relacionar':
      return question.question;
    case 'verdadero-falso':
      return question.statement;
    case 'identificar-grupo':
      return 'Identificar el grupo funcional de una molécula';
    case 'identificar-molecula':
      return 'Identificar una molécula por su estructura';
    default:
      return 'Pregunta';
  }
}
