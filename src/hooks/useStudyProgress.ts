import { useState, useEffect, useCallback } from 'react';
import type { ProseFont, ThemeMode } from '../types/content';

const STORAGE_KEY = 'unius-libri-progress-v1';

export type QuizAttempt = {
  score: number;
  total: number;
  date: string;
};

type PersistedState = {
  completedUnits: string[];
  bookmarks: string[];
  notes: Record<string, string>;
  quizScores: Record<string, QuizAttempt>;
  flashcardMastered: string[];
  lastUnitId: string;
  theme: ThemeMode;
  fontSize: number;
  proseFont: ProseFont;
  showLeftPanel: boolean;
  showRightPanel: boolean;
};

const DEFAULT_STATE: PersistedState = {
  completedUnits: [],
  bookmarks: [],
  notes: {},
  quizScores: {},
  flashcardMastered: [],
  lastUnitId: '1.1',
  theme: 'light',
  fontSize: 17,
  proseFont: 'serif',
  showLeftPanel: true,
  showRightPanel: true,
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_STATE,
      ...parsed,
      completedUnits: Array.isArray(parsed.completedUnits) ? parsed.completedUnits : [],
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      flashcardMastered: Array.isArray(parsed.flashcardMastered) ? parsed.flashcardMastered : [],
      notes: parsed.notes && typeof parsed.notes === 'object' ? parsed.notes : {},
      quizScores: parsed.quizScores && typeof parsed.quizScores === 'object' ? parsed.quizScores : {},
    };
  } catch {
    return DEFAULT_STATE;
  }
}

export function useStudyProgress() {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore quota errors
    }
  }, [state]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', state.theme);
  }, [state.theme]);

  useEffect(() => {
    document.documentElement.style.setProperty('--reader-font-size', `${state.fontSize}px`);
  }, [state.fontSize]);

  useEffect(() => {
    const family =
      state.proseFont === 'serif'
        ? "'Source Serif 4', 'Newsreader', Georgia, serif"
        : "'Plus Jakarta Sans', system-ui, sans-serif";
    document.documentElement.style.setProperty('--reader-font-family', family);
  }, [state.proseFont]);

  const setTheme = useCallback((theme: ThemeMode) => {
    setState((s) => ({ ...s, theme }));
  }, []);

  const setFontSize = useCallback((fontSize: number) => {
    setState((s) => ({ ...s, fontSize: Math.min(22, Math.max(14, fontSize)) }));
  }, []);

  const setProseFont = useCallback((proseFont: ProseFont) => {
    setState((s) => ({ ...s, proseFont }));
  }, []);

  const setLastUnitId = useCallback((unitId: string) => {
    setState((s) => ({ ...s, lastUnitId: unitId }));
  }, []);

  const toggleCompleted = useCallback((unitId: string) => {
    setState((s) => {
      const exists = s.completedUnits.includes(unitId);
      return {
        ...s,
        completedUnits: exists
          ? s.completedUnits.filter((id) => id !== unitId)
          : [...s.completedUnits, unitId],
      };
    });
  }, []);

  const toggleBookmark = useCallback((unitId: string) => {
    setState((s) => {
      const exists = s.bookmarks.includes(unitId);
      return {
        ...s,
        bookmarks: exists
          ? s.bookmarks.filter((id) => id !== unitId)
          : [...s.bookmarks, unitId],
      };
    });
  }, []);

  const saveNote = useCallback((unitId: string, text: string) => {
    setState((s) => ({
      ...s,
      notes: { ...s.notes, [unitId]: text },
    }));
  }, []);

  const saveQuizScore = useCallback((scopeKey: string, score: number, total: number) => {
    setState((s) => ({
      ...s,
      quizScores: {
        ...s.quizScores,
        [scopeKey]: { score, total, date: new Date().toISOString() },
      },
    }));
  }, []);

  const toggleFlashcardMastered = useCallback((cardId: string) => {
    setState((s) => {
      const exists = s.flashcardMastered.includes(cardId);
      return {
        ...s,
        flashcardMastered: exists
          ? s.flashcardMastered.filter((id) => id !== cardId)
          : [...s.flashcardMastered, cardId],
      };
    });
  }, []);

  const toggleLeftPanel = useCallback(() => {
    setState((s) => ({ ...s, showLeftPanel: !s.showLeftPanel }));
  }, []);

  const toggleRightPanel = useCallback(() => {
    setState((s) => ({ ...s, showRightPanel: !s.showRightPanel }));
  }, []);

  const setPanels = useCallback((left: boolean, right: boolean) => {
    setState((s) => ({ ...s, showLeftPanel: left, showRightPanel: right }));
  }, []);

  const exportBackup = useCallback(() => {
    const payload = JSON.stringify(
      { app: 'unius-libri-egitim-bilimleri', version: 1, exportedAt: new Date().toISOString(), data: state },
      null,
      2
    );
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `unius-libri-yedek-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }, [state]);

  const importBackup = useCallback(async (file: File): Promise<boolean> => {
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const data = parsed?.data ?? parsed;
      if (!data || typeof data !== 'object') return false;
      setState((prev) => ({
        ...prev,
        completedUnits: Array.isArray(data.completedUnits) ? data.completedUnits : prev.completedUnits,
        bookmarks: Array.isArray(data.bookmarks) ? data.bookmarks : prev.bookmarks,
        notes: data.notes && typeof data.notes === 'object' ? data.notes : prev.notes,
        quizScores: data.quizScores && typeof data.quizScores === 'object' ? data.quizScores : prev.quizScores,
        flashcardMastered: Array.isArray(data.flashcardMastered) ? data.flashcardMastered : prev.flashcardMastered,
        lastUnitId: typeof data.lastUnitId === 'string' ? data.lastUnitId : prev.lastUnitId,
      }));
      return true;
    } catch {
      return false;
    }
  }, []);

  return {
    ...state,
    setTheme,
    setFontSize,
    setProseFont,
    setLastUnitId,
    toggleCompleted,
    toggleBookmark,
    saveNote,
    saveQuizScore,
    toggleFlashcardMastered,
    toggleLeftPanel,
    toggleRightPanel,
    setPanels,
    exportBackup,
    importBackup,
  };
}
