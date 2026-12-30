import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  GraduationCap,
  Layers,
  RotateCcw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import glossaryRaw from '../data/glossary.json';
import quizRaw from '../data/quiz-bank.json';
import mockExamRaw from '../data/mock-exam-33.json';
import manifestRaw from '../data/manifest.json';
import type { GlossaryTerm, ManifestData, QuizQuestion } from '../types/content';
import type { QuizAttempt } from '../hooks/useStudyProgress';
import { RichText } from './RichText';
import { MathText } from './MathText';

const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

const glossary = glossaryRaw as GlossaryTerm[];
const quizBank = quizRaw as QuizQuestion[];
const mockExam33 = mockExamRaw as QuizQuestion[];
const manifest = manifestRaw as ManifestData;

type StudyViewProps = {
  flashcardMastered: string[];
  quizScores: Record<string, QuizAttempt>;
  onToggleFlashcardMastered: (cardId: string) => void;
  onSaveQuizScore: (scopeKey: string, score: number, total: number) => void;
  onOpenUnit: (unitId: string) => void;
};

export const StudyView: React.FC<StudyViewProps> = ({
  flashcardMastered,
  quizScores,
  onToggleFlashcardMastered,
  onSaveQuizScore,
  onOpenUnit,
}) => {
  const [tab, setTab] = useState<'flashcards' | 'quiz' | 'deneme'>('flashcards');
  const [domainFilter, setDomainFilter] = useState('all');
  const [unitFilter, setUnitFilter] = useState('all');

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [shuffleSeed, setShuffleSeed] = useState(0);

  // Quiz state
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizIdx, setQuizIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [activeQuizItems, setActiveQuizItems] = useState<QuizQuestion[]>([]);

  // 33-Question Mock Exam state
  const [denemeStarted, setDenemeStarted] = useState(false);
  const [denemeIdx, setDenemeIdx] = useState(0);
  const [denemeSelectedOpt, setDenemeSelectedOpt] = useState<number | null>(null);
  const [denemeResults, setDenemeResults] = useState<Record<string, boolean>>({});
  const [denemeFinished, setDenemeFinished] = useState(false);
  const [activeDenemeItems, setActiveDenemeItems] = useState<QuizQuestion[]>(mockExam33);

  const masteredSet = useMemo(() => new Set(flashcardMastered), [flashcardMastered]);

  const deck = useMemo(() => {
    const base = glossary.filter((g) => {
      if (domainFilter !== 'all' && g.domainId !== domainFilter) return false;
      if (unitFilter !== 'all' && g.unitId !== unitFilter) return false;
      return true;
    });
    if (shuffleSeed === 0) return base;
    // Deterministic-ish shuffle on user button click
    const copy = [...base];
    let s = shuffleSeed * 9301 + 49297;
    for (let i = copy.length - 1; i > 0; i--) {
      s = (s * 9301 + 49297) % 233280;
      const j = Math.floor((s / 233280) * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }, [domainFilter, unitFilter, shuffleSeed]);

  const quizPool = useMemo(() => {
    return quizBank.filter((q) => {
      if (domainFilter !== 'all' && q.domainId !== domainFilter) return false;
      if (unitFilter !== 'all' && q.unitId !== unitFilter) return false;
      return true;
    });
  }, [domainFilter, unitFilter]);

  const scopeKey = unitFilter !== 'all' ? `unit-${unitFilter}` : domainFilter !== 'all' ? `domain-${domainFilter}` : 'all';
  const lastAttempt = quizScores[scopeKey];

  const currentCard = deck[cardIdx % Math.max(1, deck.length)];
  const masteredInDeck = deck.filter((c) => masteredSet.has(c.id)).length;

  const startQuiz = (limit = 10) => {
    const shuffled = [...quizPool].sort(() => Math.random() - 0.5).slice(0, limit);
    setActiveQuizItems(shuffled);
    setQuizIdx(0);
    setSelectedOpt(null);
    setQuizScore(0);
    setQuizFinished(false);
    setQuizStarted(true);
  };

  const handleSelectOption = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    const q = activeQuizItems[quizIdx];
    if (q && idx === q.correctIndex) {
      setQuizScore((s) => s + 1);
    }
  };

  const handleNextQuestion = () => {
    if (quizIdx + 1 >= activeQuizItems.length) {
      const finalScore = quizScore;
      onSaveQuizScore(scopeKey, finalScore, activeQuizItems.length);
      setQuizFinished(true);
    } else {
      setQuizIdx((i) => i + 1);
      setSelectedOpt(null);
    }
  };

  const denemeScore = useMemo(
    () => Object.values(denemeResults).filter(Boolean).length,
    [denemeResults]
  );
  const denemeLastAttempt = quizScores['karma-deneme-33'];

  const startDeneme = (shuffle: boolean) => {
    const items = shuffle ? [...mockExam33].sort(() => Math.random() - 0.5) : [...mockExam33];
    setActiveDenemeItems(items);
    setDenemeIdx(0);
    setDenemeSelectedOpt(null);
    setDenemeResults({});
    setDenemeFinished(false);
    setDenemeStarted(true);
  };

  const handleSelectDenemeOption = (idx: number) => {
    if (denemeSelectedOpt !== null) return;
    setDenemeSelectedOpt(idx);
    const q = activeDenemeItems[denemeIdx];
    if (q) {
      setDenemeResults((prev) => ({ ...prev, [q.id]: idx === q.correctIndex }));
    }
  };

  const handleNextDenemeQuestion = () => {
    if (denemeIdx + 1 >= activeDenemeItems.length) {
      const finalScore = Object.values(denemeResults).filter(Boolean).length;
      onSaveQuizScore('karma-deneme-33', finalScore, activeDenemeItems.length);
      setDenemeFinished(true);
    } else {
      setDenemeIdx((i) => i + 1);
      setDenemeSelectedOpt(null);
    }
  };

  return (
    <div className="max-w-[1040px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--accent)' }}>
            Aktif Geri Getirme · Pekiştirme Alanı
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold" style={{ color: 'var(--ink)' }}>
            Bilgi Kartları & Kendini Sına
          </h1>
          <p className="mt-2 text-sm max-w-2xl" style={{ color: 'var(--muted)' }}>
            {manifest.totals.units} üniteye yayılmış, ÖSYM / MEB-AGS formatında 5 şıklı ve çözümlü özgün vaka soruları.
          </p>
        </div>

        <div
          className="inline-flex flex-wrap items-center p-1 rounded-xl border self-start shrink-0 gap-0.5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={() => setTab('flashcards')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: tab === 'flashcards' ? 'var(--accent-soft)' : 'transparent',
              color: tab === 'flashcards' ? 'var(--accent)' : 'var(--muted)',
            }}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Bilgi Kartları ({deck.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('quiz')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: tab === 'quiz' ? 'var(--accent-soft)' : 'transparent',
              color: tab === 'quiz' ? 'var(--accent)' : 'var(--muted)',
            }}
          >
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Kendini Sına ({quizPool.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('deneme')}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: tab === 'deneme' ? 'var(--gold-soft)' : 'transparent',
              color: tab === 'deneme' ? 'var(--gold)' : 'var(--muted)',
            }}
          >
            <ClipboardCheck className="w-3.5 h-3.5" />
            <span>Karma Deneme ({mockExam33.length})</span>
          </button>
        </div>
      </div>

      {/* Scope Filters */}
      {tab !== 'deneme' && (
      <div className="flex flex-wrap gap-3 mb-8">
        <select
          value={domainFilter}
          onChange={(e) => {
            setDomainFilter(e.target.value);
            setUnitFilter('all');
            setCardIdx(0);
            setFlipped(false);
            setQuizStarted(false);
          }}
          className="h-10 px-3 rounded-xl border text-sm outline-none cursor-pointer"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        >
          <option value="all">Tüm Alanlar ({manifest.totals.domains})</option>
          {manifest.domains.map((d) => (
            <option key={d.id} value={d.id}>
              {d.code}. {d.shortTitle}
            </option>
          ))}
        </select>

        <select
          value={unitFilter}
          onChange={(e) => {
            setUnitFilter(e.target.value);
            setCardIdx(0);
            setFlipped(false);
            setQuizStarted(false);
          }}
          className="h-10 px-3 rounded-xl border text-sm outline-none cursor-pointer"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        >
          <option value="all">Tüm Üniteler ({manifest.totals.units})</option>
          {manifest.units
            .filter((u) => domainFilter === 'all' || u.domainId === domainFilter)
            .map((u) => (
              <option key={u.id} value={u.id}>
                Ünite {u.id}: {u.shortTitle}
              </option>
            ))}
        </select>
      </div>
      )}

      {tab === 'deneme' ? (
        !denemeStarted ? (
          <div
            className="rounded-3xl border p-8 sm:p-10 max-w-3xl mx-auto space-y-6"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}
          >
            <div className="text-center space-y-3">
              <span
                className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center"
                style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
              >
                <ClipboardCheck className="w-6 h-6" />
              </span>
              <h2 className="font-editorial text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--ink)' }}>
                33 Soruluk AGS / KPSS Karma Denemesi
              </h2>
              <p className="text-sm leading-relaxed max-w-xl mx-auto" style={{ color: 'var(--muted)' }}>
                11 ana alanın tamamından 3’er soru içeren, 5 şıklı (A–E), çözümlü ve çeldirici analizli bütünleşik tarama denemesi.
              </p>
              {denemeLastAttempt && (
                <div
                  className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold"
                  style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                >
                  Son skorun: {denemeLastAttempt.score} / {denemeLastAttempt.total}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
              {manifest.domains.map((d) => (
                <div
                  key={d.id}
                  className="px-3 py-2 rounded-xl border text-xs flex items-center justify-between gap-2"
                  style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                >
                  <span className="truncate font-medium">
                    {d.code}. {d.shortTitle}
                  </span>
                  <span className="font-mono-code font-semibold shrink-0" style={{ color: 'var(--muted)' }}>
                    3
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => startDeneme(false)}
                className="px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                Sıralı Başlat (1 → 33)
              </button>
              <button
                type="button"
                onClick={() => startDeneme(true)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
              >
                <Shuffle className="w-4 h-4" />
                Karışık Başlat (33 Soru)
              </button>
            </div>
          </div>
        ) : denemeFinished ? (
          <div
            className="rounded-3xl border p-8 sm:p-10 max-w-3xl mx-auto space-y-6"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}
          >
            <div className="text-center space-y-2">
              <div className="font-display text-5xl font-bold" style={{ color: 'var(--accent)' }}>
                {denemeScore} / {activeDenemeItems.length}
              </div>
              <p className="text-xs font-mono-code font-semibold" style={{ color: 'var(--muted)' }}>
                Başarı oranı: %{Math.round((denemeScore / activeDenemeItems.length) * 100)}
              </p>
              <h2 className="font-editorial text-2xl font-semibold pt-1" style={{ color: 'var(--ink)' }}>
                11 Alan Başarı Dökümü
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {manifest.domains.map((d) => {
                const domainQs = activeDenemeItems.filter((q) => q.domainId === d.id);
                const correctCount = domainQs.filter((q) => denemeResults[q.id]).length;
                const firstUnit = domainQs[0]?.unitId ?? d.unitIds[0];
                const isPerfect = correctCount === domainQs.length;
                return (
                  <div
                    key={d.id}
                    className="rounded-xl border px-4 py-3 flex items-center justify-between gap-3"
                    style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold truncate" style={{ color: 'var(--ink)' }}>
                        {d.code}. {d.shortTitle}
                      </div>
                      {!isPerfect && (
                        <button
                          type="button"
                          onClick={() => onOpenUnit(firstUnit)}
                          className="text-[11px] font-medium mt-0.5 cursor-pointer"
                          style={{ color: 'var(--accent)' }}
                        >
                          Ünite {firstUnit}’i tekrar et →
                        </button>
                      )}
                    </div>
                    <span
                      className="font-mono-code text-xs font-bold px-2.5 py-1 rounded-full shrink-0"
                      style={{
                        backgroundColor: isPerfect ? 'var(--success-soft)' : correctCount === 0 ? 'var(--warn-soft)' : 'var(--gold-soft)',
                        color: isPerfect ? 'var(--success)' : correctCount === 0 ? 'var(--warn)' : 'var(--gold)',
                      }}
                    >
                      {correctCount} / {domainQs.length}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => startDeneme(false)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <RotateCcw className="w-4 h-4" />
                Denemeyi Tekrar Başlat
              </button>
              <button
                type="button"
                onClick={() => setDenemeStarted(false)}
                className="px-5 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
              >
                Özet Ekranına Dön
              </button>
            </div>
          </div>
        ) : (
          (() => {
            const q = activeDenemeItems[denemeIdx];
            if (!q) return null;
            return (
              <div
                className="rounded-3xl border p-6 sm:p-9 max-w-2xl mx-auto space-y-6"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code" style={{ color: 'var(--muted)' }}>
                  <span>
                    Soru {denemeIdx + 1} / {activeDenemeItems.length} · Doğru: {denemeScore}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    {q.topicTag && (
                      <span
                        className="px-2 py-0.5 rounded-full text-[11px] font-sans font-semibold"
                        style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                      >
                        {q.topicTag}
                      </span>
                    )}
                    <span style={{ color: 'var(--accent)' }}>{q.examStyle ?? q.sourceLabel}</span>
                  </div>
                </div>

                <h3 className="font-editorial text-lg sm:text-xl font-semibold leading-relaxed whitespace-pre-line" style={{ color: 'var(--ink)' }}>
                  <MathText text={q.question} />
                </h3>

                <div className="space-y-2.5">
                  {q.options.map((opt, idx) => {
                    const answered = denemeSelectedOpt !== null;
                    const isCorrect = idx === q.correctIndex;
                    const isChosen = idx === denemeSelectedOpt;
                    let bg = 'var(--bg-soft)';
                    let bd = 'var(--border)';
                    let col = 'var(--ink)';
                    let badgeBg = 'var(--surface)';
                    let badgeCol = 'var(--ink)';
                    if (answered) {
                      if (isCorrect) {
                        bg = 'var(--success-soft)';
                        bd = 'var(--success)';
                        col = 'var(--success)';
                        badgeBg = 'var(--success)';
                        badgeCol = 'var(--surface)';
                      } else if (isChosen) {
                        bg = 'var(--warn-soft)';
                        bd = 'var(--warn)';
                        col = 'var(--warn)';
                        badgeBg = 'var(--warn)';
                        badgeCol = 'var(--surface)';
                      }
                    }
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={answered}
                        onClick={() => handleSelectDenemeOption(idx)}
                        className="w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-start justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default"
                        style={{ backgroundColor: bg, borderColor: bd, color: col }}
                      >
                        <span className="flex items-start gap-3 flex-1 min-w-0">
                          <span
                            className="w-6 h-6 rounded-md inline-flex items-center justify-center font-mono-code text-[11.5px] font-bold shrink-0 mt-0.5"
                            style={{ backgroundColor: badgeBg, color: badgeCol }}
                          >
                            {OPTION_LETTERS[idx] ?? idx + 1}
                          </span>
                          <span className="pt-0.5">
                            <MathText text={opt} />
                          </span>
                        </span>
                        {answered && isCorrect && <CheckCircle2 className="w-4.5 h-4.5 shrink-0 mt-0.5" />}
                        {answered && isChosen && !isCorrect && <XCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />}
                      </button>
                    );
                  })}
                </div>

                {denemeSelectedOpt !== null && (
                  <div className="space-y-4">
                    <div
                      className="rounded-xl border p-4 text-[13.5px] leading-relaxed space-y-2"
                      style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                    >
                      <div>
                        <strong style={{ color: 'var(--ink)' }}>Açıklama: </strong>
                        <MathText text={q.explanation} className="whitespace-pre-line" />
                      </div>
                      {q.examHint && (
                        <div className="pt-2 border-t text-[12.5px]" style={{ borderColor: 'var(--border)', color: 'var(--gold)' }}>
                          <strong>Sınav İpucu: </strong>
                          <MathText text={q.examHint} />
                        </div>
                      )}
                    </div>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        onClick={() => onOpenUnit(q.unitId)}
                        className="text-xs font-semibold cursor-pointer"
                        style={{ color: 'var(--muted)' }}
                      >
                        Ünite {q.unitId}’e git →
                      </button>
                      <button
                        type="button"
                        onClick={handleNextDenemeQuestion}
                        className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                        style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                      >
                        <span>{denemeIdx + 1 >= activeDenemeItems.length ? 'Sonuç Dökümünü Gör' : 'Sonraki Soru'}</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })()
        )
      ) : tab === 'flashcards' ? (
        currentCard ? (
          <div className="space-y-6">
            {/* Progress & Shuffle */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3 text-xs font-mono-code" style={{ color: 'var(--muted)' }}>
                <span>
                  Kart {(cardIdx % deck.length) + 1} / {deck.length}
                </span>
                <span>·</span>
                <span style={{ color: 'var(--success)' }}>
                  {masteredInDeck} / {deck.length} öğrenildi
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setShuffleSeed((s) => s + 1);
                  setCardIdx(0);
                  setFlipped(false);
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
              >
                <Shuffle className="w-3.5 h-3.5" />
                Karıştır
              </button>
            </div>

            {/* 3D Flip Card */}
            <div
              className="perspective-1000 w-full max-w-2xl mx-auto cursor-pointer"
              onClick={() => setFlipped((f) => !f)}
            >
              <div
                className={`relative w-full min-h-[300px] sm:min-h-[340px] transform-style-3d ${
                  flipped ? 'rotate-y-180' : ''
                }`}
              >
                {/* Front */}
                <div
                  className="absolute inset-0 backface-hidden rounded-3xl border p-8 sm:p-10 flex flex-col items-center justify-center text-center"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: 'var(--border-strong)',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                >
                  <span
                    className="text-[11px] font-mono-code font-bold px-2.5 py-1 rounded-full mb-5"
                    style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                  >
                    Ünite {currentCard.unitId} · Kavram
                  </span>
                  <h2 className="font-editorial text-3xl sm:text-4xl font-semibold leading-tight" style={{ color: 'var(--ink)' }}>
                    {currentCard.tr}
                  </h2>
                  <p className="text-xs mt-8" style={{ color: 'var(--muted)' }}>
                    Tanımı görmek için karta tıkla
                  </p>
                </div>

                {/* Back */}
                <div
                  className="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl border p-7 sm:p-9 flex flex-col justify-between overflow-y-auto"
                  style={{
                    backgroundColor: 'var(--surface-elevated)',
                    borderColor: 'var(--accent)',
                    boxShadow: 'var(--shadow-lg)',
                  }}
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <span className="font-editorial text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                        {currentCard.tr}
                      </span>
                      {currentCard.en && (
                        <span
                          className="text-xs font-medium px-2.5 py-0.5 rounded-full"
                          style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                        >
                          {currentCard.en}
                        </span>
                      )}
                    </div>
                    <p className="font-prose text-[15.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      <RichText runs={currentCard.definitionRuns} />
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
                    <span className="text-xs" style={{ color: 'var(--muted)' }}>
                      Kaynak: Ünite {currentCard.unitId}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onOpenUnit(currentCard.unitId);
                      }}
                      className="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                      style={{ color: 'var(--accent)' }}
                    >
                      Üniteyi Aç
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation controls */}
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setCardIdx((i) => (i - 1 + deck.length) % deck.length);
                  setFlipped(false);
                }}
                className="w-11 h-11 rounded-xl border flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                aria-label="Önceki kart"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => onToggleFlashcardMastered(currentCard.id)}
                className="inline-flex items-center gap-2 px-5 h-11 rounded-xl text-sm font-semibold border cursor-pointer"
                style={{
                  backgroundColor: masteredSet.has(currentCard.id) ? 'var(--success-soft)' : 'var(--surface)',
                  borderColor: masteredSet.has(currentCard.id) ? 'var(--success)' : 'var(--border-strong)',
                  color: masteredSet.has(currentCard.id) ? 'var(--success)' : 'var(--ink)',
                }}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>{masteredSet.has(currentCard.id) ? 'Öğrenildi!' : 'Öğrendim İşaretle'}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setCardIdx((i) => (i + 1) % deck.length);
                  setFlipped(false);
                }}
                className="w-11 h-11 rounded-xl border flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                aria-label="Sonraki kart"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="rounded-2xl border p-10 text-center text-sm" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--muted)' }}>
            Bu filtrede bilgi kartı bulunamadı.
          </div>
        )
      ) : !quizStarted ? (
        <div
          className="rounded-3xl border p-8 sm:p-12 text-center max-w-2xl mx-auto space-y-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}
        >
          <span
            className="w-12 h-12 rounded-2xl mx-auto flex items-center justify-center"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <GraduationCap className="w-6 h-6" />
          </span>
          <h2 className="font-editorial text-2xl sm:text-3xl font-semibold" style={{ color: 'var(--ink)' }}>
            Pekiştirme Testine Hazır mısın?
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
            Seçili kapsamda <strong>{quizPool.length}</strong> soru mevcut (KPSS / MEB-AGS tarzı 5 şıklı vaka, ayrım, mevzuat, işlem ve yorum soruları).
          </p>
          {lastAttempt && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold" style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}>
              Son skorun: {lastAttempt.score} / {lastAttempt.total}
            </div>
          )}
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => startQuiz(Math.min(5, quizPool.length))}
              className="px-5 py-2.5 rounded-xl border text-sm font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border-strong)', color: 'var(--ink)' }}
            >
              Hızlı Test ({Math.min(5, quizPool.length)} soru)
            </button>
            <button
              type="button"
              onClick={() => startQuiz(Math.min(10, quizPool.length))}
              className="px-6 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              Tam Oturum ({Math.min(10, quizPool.length)} soru)
            </button>
          </div>
        </div>
      ) : quizFinished ? (
        <div
          className="rounded-3xl border p-8 sm:p-12 text-center max-w-xl mx-auto space-y-5"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}
        >
          <div className="font-display text-5xl font-bold" style={{ color: 'var(--accent)' }}>
            {quizScore} / {activeQuizItems.length}
          </div>
          <h2 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
            {quizScore / activeQuizItems.length >= 0.8
              ? 'Çok güçlü bir kavrayış!'
              : quizScore / activeQuizItems.length >= 0.5
              ? 'İyi gidiyorsun, kritik ayrımlara göz atabilirsin.'
              : 'İlgili üniteleri tekrar etmek pekiştirmeyi artıracaktır.'}
          </h2>
          <p className="text-xs italic" style={{ color: 'var(--muted)' }}>
            “Unutma: test skoru değil, kaynaklara dönüp yeniden sormak derinleştirir.”
          </p>
          <button
            type="button"
            onClick={() => startQuiz(activeQuizItems.length)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
            style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
          >
            <RotateCcw className="w-4 h-4" />
            Yeni Oturum Başlat
          </button>
        </div>
      ) : (
        (() => {
          const q = activeQuizItems[quizIdx];
          if (!q) return null;
          return (
            <div
              className="rounded-3xl border p-6 sm:p-9 max-w-2xl mx-auto space-y-6"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-md)' }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-code" style={{ color: 'var(--muted)' }}>
                <span>
                  Soru {quizIdx + 1} / {activeQuizItems.length}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {q.topicTag && (
                    <span
                      className="px-2 py-0.5 rounded-full text-[11px] font-sans font-semibold"
                      style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                    >
                      {q.topicTag}
                    </span>
                  )}
                  <span style={{ color: 'var(--accent)' }}>{q.examStyle ?? q.sourceLabel}</span>
                </div>
              </div>

              <h3 className="font-editorial text-lg sm:text-xl font-semibold leading-relaxed whitespace-pre-line" style={{ color: 'var(--ink)' }}>
                <MathText text={q.question} />
              </h3>

              <div className="space-y-2.5">
                {q.options.map((opt, idx) => {
                  const answered = selectedOpt !== null;
                  const isCorrect = idx === q.correctIndex;
                  const isChosen = idx === selectedOpt;
                  let bg = 'var(--bg-soft)';
                  let bd = 'var(--border)';
                  let col = 'var(--ink)';
                  let badgeBg = 'var(--surface)';
                  let badgeCol = 'var(--ink)';
                  if (answered) {
                    if (isCorrect) {
                      bg = 'var(--success-soft)';
                      bd = 'var(--success)';
                      col = 'var(--success)';
                      badgeBg = 'var(--success)';
                      badgeCol = 'var(--surface)';
                    } else if (isChosen) {
                      bg = 'var(--warn-soft)';
                      bd = 'var(--warn)';
                      col = 'var(--warn)';
                      badgeBg = 'var(--warn)';
                      badgeCol = 'var(--surface)';
                    }
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={answered}
                      onClick={() => handleSelectOption(idx)}
                      className="w-full text-left px-4 py-3 rounded-xl border text-sm font-medium flex items-start justify-between gap-3 transition-colors cursor-pointer disabled:cursor-default"
                      style={{ backgroundColor: bg, borderColor: bd, color: col }}
                    >
                      <span className="flex items-start gap-3 flex-1 min-w-0">
                        <span
                          className="w-6 h-6 rounded-md inline-flex items-center justify-center font-mono-code text-[11.5px] font-bold shrink-0 mt-0.5"
                          style={{ backgroundColor: badgeBg, color: badgeCol }}
                        >
                          {OPTION_LETTERS[idx] ?? idx + 1}
                        </span>
                        <span className="pt-0.5">
                          <MathText text={opt} />
                        </span>
                      </span>
                      {answered && isCorrect && <CheckCircle2 className="w-4.5 h-4.5 shrink-0 mt-0.5" />}
                      {answered && isChosen && !isCorrect && <XCircle className="w-4.5 h-4.5 shrink-0 mt-0.5" />}
                    </button>
                  );
                })}
              </div>

              {selectedOpt !== null && (
                <div className="space-y-4">
                  <div
                    className="rounded-xl border p-4 text-[13.5px] leading-relaxed space-y-2"
                    style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                  >
                    <div>
                      <strong style={{ color: 'var(--ink)' }}>Açıklama: </strong>
                      <MathText text={q.explanation} className="whitespace-pre-line" />
                    </div>
                    {q.examHint && (
                      <div className="pt-2 border-t text-[12.5px]" style={{ borderColor: 'var(--border)', color: 'var(--gold)' }}>
                        <strong>Sınav İpucu: </strong>
                        <MathText text={q.examHint} />
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => onOpenUnit(q.unitId)}
                      className="text-xs font-semibold cursor-pointer"
                      style={{ color: 'var(--muted)' }}
                    >
                      Ünite {q.unitId}’e git →
                    </button>
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      <span>{quizIdx + 1 >= activeQuizItems.length ? 'Sonucu Gör' : 'Sonraki Soru'}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          );
        })()
      )}
    </div>
  );
};
