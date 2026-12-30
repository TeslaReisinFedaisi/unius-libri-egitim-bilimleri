import { useState, useEffect, useCallback } from 'react';
import manifestRaw from './data/manifest.json';
import type { ManifestData, ViewName } from './types/content';
import { useStudyProgress } from './hooks/useStudyProgress';
import { TopNav } from './components/TopNav';
import { HomeView } from './components/HomeView';
import { ReaderView } from './components/ReaderView';
import { MatrixView } from './components/MatrixView';
import { KnowledgeGraphView } from './components/KnowledgeGraphView';
import { GlossaryView } from './components/GlossaryView';
import { ThinkersView } from './components/ThinkersView';
import { StudyView } from './components/StudyView';
import { ReferencesView } from './components/ReferencesView';
import { SearchModal } from './components/SearchModal';

const manifest = manifestRaw as ManifestData;
const VALID_UNIT_IDS = new Set(manifest.units.map((u) => u.id));

function parseHash(): { view: ViewName; unitId: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '');
  if (!raw) return { view: 'home', unitId: null };
  const [section, param] = raw.split('/');
  if (section === 'unite' && param && VALID_UNIT_IDS.has(param)) {
    return { view: 'reader', unitId: param };
  }
  const map: Record<string, ViewName> = {
    home: 'home',
    okuyucu: 'reader',
    matris: 'matrix',
    ag: 'graph',
    sozluk: 'glossary',
    kuramcilar: 'thinkers',
    calisma: 'study',
    kaynakca: 'references',
  };
  if (map[section]) return { view: map[section], unitId: null };
  return { view: 'home', unitId: null };
}

export default function App() {
  const progress = useStudyProgress();
  const initial = parseHash();
  const [activeView, setActiveView] = useState<ViewName>(initial.view);
  const [currentUnitId, setCurrentUnitId] = useState<string>(
    initial.unitId ?? progress.lastUnitId ?? '1.1'
  );
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHash();
      setActiveView(parsed.view);
      if (parsed.unitId) setCurrentUnitId(parsed.unitId);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [activeView, currentUnitId]);

  const handleOpenUnit = useCallback(
    (unitId: string) => {
      if (!VALID_UNIT_IDS.has(unitId)) return;
      setCurrentUnitId(unitId);
      progress.setLastUnitId(unitId);
      setActiveView('reader');
      window.location.hash = `#/unite/${unitId}`;
    },
    [progress]
  );

  const handleNavigate = useCallback(
    (view: ViewName) => {
      setActiveView(view);
      if (view === 'reader') {
        window.location.hash = `#/unite/${currentUnitId}`;
      } else {
        const hashMap: Record<ViewName, string> = {
          home: 'home',
          reader: 'okuyucu',
          matrix: 'matris',
          graph: 'ag',
          glossary: 'sozluk',
          thinkers: 'kuramcilar',
          study: 'calisma',
          references: 'kaynakca',
        };
        window.location.hash = `#/${hashMap[view]}`;
      }
    },
    [currentUnitId]
  );

  return (
    <div className="min-h-screen flex flex-col">
      <TopNav
        activeView={activeView}
        onNavigate={handleNavigate}
        onOpenSearch={() => setSearchOpen(true)}
        completedCount={progress.completedUnits.length}
        totalUnits={manifest.units.length}
        theme={progress.theme}
        onSetTheme={progress.setTheme}
      />

      <div className="flex-1">
        {activeView === 'home' && (
          <HomeView
            completedUnits={progress.completedUnits}
            lastUnitId={currentUnitId}
            onOpenUnit={handleOpenUnit}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'reader' && (
          <ReaderView
            unitId={currentUnitId}
            completedUnits={progress.completedUnits}
            bookmarks={progress.bookmarks}
            notes={progress.notes}
            fontSize={progress.fontSize}
            proseFont={progress.proseFont}
            showLeftPanel={progress.showLeftPanel}
            showRightPanel={progress.showRightPanel}
            onOpenUnit={handleOpenUnit}
            onToggleCompleted={progress.toggleCompleted}
            onToggleBookmark={progress.toggleBookmark}
            onSaveNote={progress.saveNote}
            onSetFontSize={progress.setFontSize}
            onSetProseFont={progress.setProseFont}
            onToggleLeftPanel={progress.toggleLeftPanel}
            onToggleRightPanel={progress.toggleRightPanel}
            onSetPanels={progress.setPanels}
            onExportBackup={progress.exportBackup}
            onImportBackup={progress.importBackup}
            onSaveQuizScore={progress.saveQuizScore}
            onNavigate={handleNavigate}
          />
        )}

        {activeView === 'matrix' && (
          <MatrixView completedUnits={progress.completedUnits} onOpenUnit={handleOpenUnit} />
        )}

        {activeView === 'graph' && (
          <KnowledgeGraphView completedUnits={progress.completedUnits} onOpenUnit={handleOpenUnit} />
        )}

        {activeView === 'glossary' && <GlossaryView onOpenUnit={handleOpenUnit} />}

        {activeView === 'thinkers' && <ThinkersView onOpenUnit={handleOpenUnit} />}

        {activeView === 'study' && (
          <StudyView
            flashcardMastered={progress.flashcardMastered}
            quizScores={progress.quizScores}
            onToggleFlashcardMastered={progress.toggleFlashcardMastered}
            onSaveQuizScore={progress.saveQuizScore}
            onOpenUnit={handleOpenUnit}
          />
        )}

        {activeView === 'references' && <ReferencesView onOpenUnit={handleOpenUnit} />}
      </div>

      <footer
        className="border-t py-10 px-4 sm:px-6 no-print"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="max-w-[1260px] mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="font-display text-sm font-bold tracking-[0.14em]" style={{ color: 'var(--ink)' }}>
              UNIUS LIBRI · EĞİTİM BİLİMLERİ AKADEMİSİ
            </div>
            <p className="font-editorial italic text-sm mt-1" style={{ color: 'var(--accent)' }}>
              “Timeo hominem unius libri” — Tek kitaplı insandan korkarım.
            </p>
          </div>
          <p className="text-xs max-w-xl leading-relaxed md:text-right" style={{ color: 'var(--muted)' }}>
            Hacettepe Üniversitesi Beytepe’deki İnsanın Yükselişi heykelinin kaidesinde bir zamanlar yer alan sözün anısına. {manifest.totals.domains} alan, {manifest.totals.units} ünite ve {manifest.totals.tables} tablo bir arada —
            bir son durak değil, birincil kaynaklara açılan bir başlangıç noktası.
          </p>
        </div>
      </footer>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onOpenUnit={handleOpenUnit}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
