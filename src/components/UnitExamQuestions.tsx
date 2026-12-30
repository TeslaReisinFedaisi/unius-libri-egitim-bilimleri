import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Lightbulb,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import quizRaw from '../data/quiz-bank.json';
import type { QuizQuestion } from '../types/content';
import { MathText } from './MathText';

const quizBank = quizRaw as QuizQuestion[];
const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

type UnitExamQuestionsProps = {
  unitId: string;
  onSaveQuizScore?: (scopeKey: string, score: number, total: number) => void;
};

export const UnitExamQuestions: React.FC<UnitExamQuestionsProps> = ({
  unitId,
  onSaveQuizScore,
}) => {
  const items = useMemo(() => quizBank.filter((q) => q.unitId === unitId), [unitId]);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  useEffect(() => {
    setAnswers({});
  }, [unitId]);

  if (items.length === 0) return null;

  const answeredCount = items.filter((q) => answers[q.id] !== undefined).length;
  const correctCount = items.filter((q) => answers[q.id] === q.correctIndex).length;

  const handleSelect = (q: QuizQuestion, optIdx: number) => {
    if (answers[q.id] !== undefined) return;
    const next = { ...answers, [q.id]: optIdx };
    setAnswers(next);

    const nextAnswered = items.filter((it) => next[it.id] !== undefined).length;
    if (nextAnswered === items.length && onSaveQuizScore) {
      const nextCorrect = items.filter((it) => next[it.id] === it.correctIndex).length;
      onSaveQuizScore(`unit-${unitId}`, nextCorrect, items.length);
    }
  };

  return (
    <section
      id="unite-sinav-sorulari"
      className="mt-12 pt-8 border-t scroll-mt-28 space-y-6 no-print"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider mb-2.5"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>KPSS &amp; MEB-AGS Tarzı · {items.length} Özgün Soru</span>
          </div>
          <h2 className="font-editorial text-2xl sm:text-[1.75rem] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
            Ünite Sonu Sınav Soruları
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl border text-xs font-mono-code font-semibold"
            style={{
              backgroundColor: 'var(--bg-soft)',
              borderColor: 'var(--border)',
              color: 'var(--ink-secondary)',
            }}
          >
            <span>
              Çözülen: <strong style={{ color: 'var(--ink)' }}>{answeredCount}/{items.length}</strong>
            </span>
            <span style={{ color: 'var(--muted)' }}>·</span>
            <span>
              Doğru: <strong style={{ color: 'var(--success)' }}>{correctCount}</strong>
            </span>
          </div>

          {answeredCount > 0 && (
            <button
              type="button"
              onClick={() => setAnswers({})}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold cursor-pointer transition-colors"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--ink-secondary)',
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Tekrar Çöz</span>
            </button>
          )}
        </div>
      </div>

      {/* Question Cards */}
      <div className="space-y-5">
        {items.map((q, qIdx) => {
          const chosen = answers[q.id];
          const answered = chosen !== undefined;
          const gotRight = answered && chosen === q.correctIndex;

          return (
            <article
              key={q.id}
              className="rounded-2xl border p-5 sm:p-6 space-y-4"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: answered
                  ? gotRight
                    ? 'var(--success)'
                    : 'var(--warn)'
                  : 'var(--border)',
              }}
            >
              {/* Meta pills */}
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="w-6.5 h-6.5 rounded-lg inline-flex items-center justify-center font-mono-code text-xs font-bold shrink-0"
                  style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                >
                  {qIdx + 1}
                </span>
                {q.topicTag && (
                  <span
                    className="px-2.5 py-0.5 rounded-full text-[11px] font-semibold"
                    style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                  >
                    {q.topicTag}
                  </span>
                )}
                {q.examStyle && (
                  <span
                    className="text-[11px] font-medium"
                    style={{ color: 'var(--muted)' }}
                  >
                    {q.examStyle}
                  </span>
                )}
              </div>

              {/* Question Stem */}
              <div
                className="font-prose text-[15.5px] leading-relaxed whitespace-pre-line font-medium"
                style={{ color: 'var(--ink)' }}
              >
                <MathText text={q.question} />
              </div>

              {/* Options A-E */}
              <div className="space-y-2">
                {q.options.map((opt, optIdx) => {
                  const isCorrect = optIdx === q.correctIndex;
                  const isChosen = optIdx === chosen;
                  let bg = 'var(--bg-soft)';
                  let bd = 'var(--border)';
                  let col = 'var(--ink-secondary)';
                  let badgeBg = 'var(--surface)';
                  let badgeColor = 'var(--ink)';

                  if (answered) {
                    if (isCorrect) {
                      bg = 'var(--success-soft)';
                      bd = 'var(--success)';
                      col = 'var(--success)';
                      badgeBg = 'var(--success)';
                      badgeColor = 'var(--surface)';
                    } else if (isChosen) {
                      bg = 'var(--warn-soft)';
                      bd = 'var(--warn)';
                      col = 'var(--warn)';
                      badgeBg = 'var(--warn)';
                      badgeColor = 'var(--surface)';
                    }
                  }

                  return (
                    <button
                      key={optIdx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelect(q, optIdx)}
                      className="w-full text-left px-3.5 py-2.5 rounded-xl border text-[14px] leading-snug flex items-start gap-3 transition-colors cursor-pointer disabled:cursor-default"
                      style={{ backgroundColor: bg, borderColor: bd, color: col }}
                    >
                      <span
                        className="w-6 h-6 rounded-md inline-flex items-center justify-center font-mono-code text-[11.5px] font-bold shrink-0 mt-0.5"
                        style={{ backgroundColor: badgeBg, color: badgeColor }}
                      >
                        {OPTION_LETTERS[optIdx] ?? optIdx + 1}
                      </span>
                      <span className="flex-1 min-w-0 pt-0.5">
                        <MathText text={opt} />
                      </span>
                      {answered && isCorrect && (
                        <CheckCircle2 className="w-4.5 h-4.5 shrink-0 mt-1" />
                      )}
                      {answered && isChosen && !isCorrect && (
                        <XCircle className="w-4.5 h-4.5 shrink-0 mt-1" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Solution & Distractor Analysis */}
              {answered && (
                <div
                  className="rounded-xl border p-4 space-y-2.5 text-[13.5px] leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-soft)',
                    borderColor: 'var(--border)',
                    color: 'var(--ink-secondary)',
                  }}
                >
                  <div>
                    <strong style={{ color: 'var(--ink)' }}>
                      Çözüm ve Çeldirici Analizi (Doğru Cevap: {OPTION_LETTERS[q.correctIndex] ?? q.correctIndex + 1}):{' '}
                    </strong>
                    <MathText text={q.explanation} className="whitespace-pre-line" />
                  </div>
                  {q.examHint && (
                    <div
                      className="flex items-start gap-2 pt-2.5 border-t text-[12.5px]"
                      style={{ borderColor: 'var(--border)', color: 'var(--gold)' }}
                    >
                      <Lightbulb className="w-4 h-4 shrink-0 mt-0.5" />
                      <span>
                        <strong>Sınav İpucu: </strong>
                        <MathText text={q.examHint} />
                      </span>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Footer note */}
      <div
        className="rounded-xl border px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[12px]"
        style={{
          backgroundColor: 'var(--bg-soft)',
          borderColor: 'var(--border)',
          color: 'var(--muted)',
        }}
      >
        <p className="italic m-0">
          Bu sorular telif haklarına saygı gereği ÖSYM metinlerinden kopyalanmamış, sınav mantığına uygun olarak özgün biçimde hazırlanmıştır.
        </p>
        <a
          href="https://www.osym.gov.tr/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-semibold shrink-0 hover:underline"
          style={{ color: 'var(--accent)' }}
        >
          <span>ÖSYM Resmî Sınav Arşivi</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </section>
  );
};
