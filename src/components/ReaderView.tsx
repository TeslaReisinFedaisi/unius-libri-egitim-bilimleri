import React, { useEffect, useState, useMemo, useRef } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Circle,
  ChevronLeft,
  ChevronRight,
  Clock,
  Download,
  GraduationCap,
  Link2,
  Maximize2,
  Minimize2,
  PanelLeft,
  PanelRight,
  Printer,
  Search,
  Sparkles,
  Table2,
  Upload,
  AlertTriangle,
  FlaskConical,
  BookOpen,
  Library,
  Sigma,
  Type,
  Minus,
  Plus,
  FileText,
  BookMarked,
} from 'lucide-react';
import manifestRaw from '../data/manifest.json';
import matrixRaw from '../data/matrix.json';
import type {
  ContentBlock,
  GlossaryTerm,
  LessonBlock,
  ManifestData,
  MatrixData,
  ProseFont,
  UnitData,
  UnitSection,
  ViewName,
} from '../types/content';
import { loadUnit } from '../utils/unitLoader';
import { trFold } from '../utils/turkish';
import { RichText } from './RichText';
import { UnitVisualCompanion, getVisualAnchorBlockIndex } from './UnitVisualCompanion';
import { UnitExamQuestions } from './UnitExamQuestions';

const manifest = manifestRaw as ManifestData;
const matrixData = matrixRaw as MatrixData;

type ReaderTab = 'lesson' | 'overview' | 'tables' | 'glossary' | 'scenarios' | 'links';

type TocItem = {
  id: string;
  label: string;
  level: number;
};

type ReaderViewProps = {
  unitId: string;
  completedUnits: string[];
  bookmarks: string[];
  notes: Record<string, string>;
  fontSize: number;
  proseFont: ProseFont;
  showLeftPanel: boolean;
  showRightPanel: boolean;
  onOpenUnit: (unitId: string) => void;
  onToggleCompleted: (unitId: string) => void;
  onToggleBookmark: (unitId: string) => void;
  onSaveNote: (unitId: string, text: string) => void;
  onSetFontSize: (size: number) => void;
  onSetProseFont: (font: ProseFont) => void;
  onToggleLeftPanel: () => void;
  onToggleRightPanel: () => void;
  onSetPanels: (left: boolean, right: boolean) => void;
  onExportBackup: () => void;
  onImportBackup: (file: File) => Promise<boolean>;
  onSaveQuizScore?: (scopeKey: string, score: number, total: number) => void;
  onNavigate: (view: ViewName) => void;
};

function SectionIcon({ kind }: { kind: UnitSection['kind'] }) {
  switch (kind) {
    case 'summary':
      return <BookOpen className="w-4.5 h-4.5" />;
    case 'glossary':
      return <Sparkles className="w-4.5 h-4.5" />;
    case 'tables':
      return <Table2 className="w-4.5 h-4.5" />;
    case 'distinctions':
      return <AlertTriangle className="w-4.5 h-4.5" />;
    case 'scenarios':
      return <FlaskConical className="w-4.5 h-4.5" />;
    case 'connections':
      return <Link2 className="w-4.5 h-4.5" />;
    case 'references':
      return <Library className="w-4.5 h-4.5" />;
    default:
      return <BookOpen className="w-4.5 h-4.5" />;
  }
}

function renderTableBlock(
  block: Extract<ContentBlock, { type: 'table' }>,
  key: string,
  unitId: string,
  onOpenUnit: (u: string) => void
) {
  return (
    <div key={key} className="academic-table-wrap my-5">
      <table className="academic-table">
        <thead>
          <tr>
            {block.headers.map((h, hi) => (
              <th key={hi}>
                <RichText runs={h.runs} onOpenUnit={onOpenUnit} currentUnitId={unitId} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {block.rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci}>
                  <RichText
                    runs={cell.runs}
                    onOpenUnit={onOpenUnit}
                    currentUnitId={unitId}
                    linkUnits={ci === row.length - 1}
                  />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function renderLessonBlock(
  block: LessonBlock,
  idx: number,
  unit: UnitData,
  seenTerms: Set<string>,
  onOpenUnit: (u: string) => void
) {
  const key = `lb-${idx}`;
  switch (block.type) {
    case 'heading': {
      if (block.level <= 2) {
        return (
          <h2
            key={key}
            id={block.id}
            className="scroll-mt-28 font-editorial text-2xl sm:text-[1.7rem] font-semibold leading-snug pt-6 pb-2 border-b"
            style={{ color: 'var(--ink)', borderColor: 'var(--border)' }}
          >
            <RichText runs={block.runs} />
          </h2>
        );
      }
      if (block.level === 3) {
        return (
          <h3
            key={key}
            id={block.id}
            className="scroll-mt-28 font-editorial text-xl font-semibold leading-snug pt-4"
            style={{ color: 'var(--ink)' }}
          >
            <RichText runs={block.runs} />
          </h3>
        );
      }
      return (
        <h4
          key={key}
          id={block.id}
          className="scroll-mt-28 font-semibold text-base pt-3"
          style={{ color: 'var(--accent)' }}
        >
          <RichText runs={block.runs} />
        </h4>
      );
    }

    case 'paragraph':
      return (
        <p key={key} className="font-prose m-0" style={{ color: 'var(--ink-secondary)' }}>
          <RichText
            runs={block.runs}
            onOpenUnit={onOpenUnit}
            currentUnitId={unit.id}
            linkUnits
            glossaryTerms={unit.glossaryTerms}
            seenTerms={seenTerms}
          />
        </p>
      );

    case 'quote':
      return (
        <blockquote
          key={key}
          className="my-5 rounded-r-xl border-l-4 px-5 py-4 font-editorial italic text-[17.5px] leading-relaxed"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderLeftColor: 'var(--gold)',
            color: 'var(--ink)',
          }}
        >
          <RichText
            runs={block.runs}
            onOpenUnit={onOpenUnit}
            currentUnitId={unit.id}
            linkUnits
            glossaryTerms={unit.glossaryTerms}
            seenTerms={seenTerms}
          />
        </blockquote>
      );

    case 'list': {
      const ListTag = block.ordered ? 'ol' : 'ul';
      return (
        <ListTag
          key={key}
          className={`font-prose space-y-2 pl-6 ${block.ordered ? 'list-decimal' : 'list-disc'}`}
          style={{ color: 'var(--ink-secondary)' }}
        >
          {block.items.map((it, ii) => (
            <li
              key={ii}
              style={{ marginLeft: it.level > 0 ? `${Math.min(it.level, 3) * 1.15}rem` : undefined }}
            >
              <RichText
                runs={it.runs}
                onOpenUnit={onOpenUnit}
                currentUnitId={unit.id}
                linkUnits
                glossaryTerms={unit.glossaryTerms}
                seenTerms={seenTerms}
              />
            </li>
          ))}
        </ListTag>
      );
    }

    case 'table':
      return renderTableBlock(block, key, unit.id, onOpenUnit);

    case 'image':
      return (
        <figure
          key={key}
          className="my-6 rounded-2xl overflow-hidden border"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <img src={block.src} alt={block.alt} className="w-full h-auto block" />
          {block.alt && (
            <figcaption
              className="px-4 py-2.5 text-xs text-center border-t"
              style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
            >
              {block.alt}
            </figcaption>
          )}
        </figure>
      );
  }
}

export const ReaderView: React.FC<ReaderViewProps> = ({
  unitId,
  completedUnits,
  bookmarks,
  notes,
  fontSize,
  proseFont,
  showLeftPanel,
  showRightPanel,
  onOpenUnit,
  onToggleCompleted,
  onToggleBookmark,
  onSaveNote,
  onSetFontSize,
  onSetProseFont,
  onToggleLeftPanel,
  onToggleRightPanel,
  onSetPanels,
  onExportBackup,
  onImportBackup,
  onSaveQuizScore,
  onNavigate,
}) => {
  const [unit, setUnit] = useState<UnitData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<ReaderTab>('overview');
  const [activeSectionId, setActiveSectionId] = useState<string>('');
  const [glossaryQuery, setGlossaryQuery] = useState('');
  const [importMsg, setImportMsg] = useState<string | null>(null);
  const [scrollPct, setScrollPct] = useState(0);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / total) * 100))));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [unitId, activeTab]);

  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const isCompleted = completedSet.has(unitId);
  const isBookmarked = bookmarks.includes(unitId);
  const currentIdx = manifest.units.findIndex((u) => u.id === unitId);
  const prevUnit = currentIdx > 0 ? manifest.units[currentIdx - 1] : null;
  const nextUnit =
    currentIdx >= 0 && currentIdx < manifest.units.length - 1 ? manifest.units[currentIdx + 1] : null;
  const domain = manifest.domains.find((d) => d.id === manifest.units[currentIdx]?.domainId);
  const matrixRow = matrixData.rows.find((r) => r.unitId === unitId);
  const focusMode = !showLeftPanel && !showRightPanel;

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    setGlossaryQuery('');
    loadUnit(unitId)
      .then((data) => {
        if (cancelled) return;
        setUnit(data);
        const defaultTab: ReaderTab = data.lesson ? 'lesson' : 'overview';
        setActiveTab(defaultTab);
        setActiveSectionId(
          data.lesson ? data.lesson.toc[0]?.id ?? '' : data.sections[0]?.id ?? ''
        );
        setLoading(false);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err instanceof Error ? err.message : 'Ünite yüklenemedi');
        setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [unitId]);

  const tabDefinitions = useMemo(() => {
    if (!unit) return [];
    if (unit.lesson) {
      return [
        { id: 'lesson' as ReaderTab, label: 'Ders Anlatımı', icon: FileText },
        { id: 'tables' as ReaderTab, label: 'Tablolar & Ayrımlar', icon: Table2 },
        { id: 'scenarios' as ReaderTab, label: 'Senaryolar & Kavramlar', icon: FlaskConical },
        { id: 'links' as ReaderTab, label: 'Bağlantılar & Kaynakça', icon: Link2 },
      ];
    }
    return [
      { id: 'overview' as ReaderTab, label: 'Genel Bakış & Senaryolar', icon: BookOpen },
      { id: 'tables' as ReaderTab, label: 'Karşılaştırma Tabloları', icon: Table2 },
      { id: 'glossary' as ReaderTab, label: `Kavramlar (${unit.glossaryCount})`, icon: BookMarked },
      { id: 'links' as ReaderTab, label: 'Bağlantılar & Kaynakça', icon: Link2 },
    ];
  }, [unit]);

  const activeToc = useMemo<TocItem[]>(() => {
    if (!unit) return [];
    const byKind = (k: UnitSection['kind']) => unit.sections.find((s) => s.kind === k);
    if (activeTab === 'lesson' && unit.lesson) {
      return [
        ...unit.lesson.toc.map((t) => ({ id: t.id, label: t.text, level: t.level })),
        { id: 'unite-sinav-sorulari', label: 'Ünite Sonu Sınav Soruları (5)', level: 2 },
      ];
    }
    if (activeTab === 'overview') {
      return [byKind('summary'), byKind('scenarios'), byKind('distinctions')]
        .filter((s): s is UnitSection => Boolean(s))
        .map((s) => ({ id: s.id, label: s.title, level: 2 }));
    }
    if (activeTab === 'tables') {
      const list = unit.lesson ? [byKind('tables'), byKind('distinctions')] : [byKind('tables')];
      return list
        .filter((s): s is UnitSection => Boolean(s))
        .map((s) => ({ id: s.id, label: s.title, level: 2 }));
    }
    if (activeTab === 'scenarios') {
      return [byKind('scenarios'), byKind('glossary')]
        .filter((s): s is UnitSection => Boolean(s))
        .map((s) => ({ id: s.id, label: s.title, level: 2 }));
    }
    if (activeTab === 'glossary') {
      const s = byKind('glossary');
      return s ? [{ id: s.id, label: s.title, level: 2 }] : [];
    }
    if (activeTab === 'links') {
      const list = unit.lesson
        ? [byKind('summary'), byKind('connections'), byKind('references')]
        : [byKind('connections'), byKind('references')];
      return list
        .filter((s): s is UnitSection => Boolean(s))
        .map((s) => ({ id: s.id, label: s.title, level: 2 }));
    }
    return [];
  }, [unit, activeTab]);

  // Reset active TOC item when switching tab
  useEffect(() => {
    if (activeToc[0]?.id) {
      setActiveSectionId(activeToc[0].id);
    } else {
      setActiveSectionId('');
    }
  }, [activeTab, activeToc]);

  // Scroll-spy for live TOC highlight
  useEffect(() => {
    if (!activeToc.length) return;
    const els = activeToc
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null);
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-120px 0px -60% 0px', threshold: 0.01 }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [activeToc]);

  const scrollToSection = (secId: string) => {
    const el = document.getElementById(secId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 120;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setActiveSectionId(secId);
    }
  };

  const handleImportChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const ok = await onImportBackup(file);
    setImportMsg(ok ? 'Yedek başarıyla yüklendi.' : 'Geçersiz yedek dosyası.');
    e.target.value = '';
    setTimeout(() => setImportMsg(null), 3200);
  };

  const filteredGlossaryTerms = useMemo(() => {
    if (!unit) return [];
    const q = trFold(glossaryQuery.trim());
    if (!q) return unit.glossaryTerms;
    return unit.glossaryTerms.filter((g) =>
      trFold(`${g.tr} ${g.en} ${g.definitionText}`).includes(q)
    );
  }, [unit, glossaryQuery]);

  const renderSectionContent = (
    sec: UnitSection,
    u: UnitData,
    seenTerms: Set<string>,
    glossaryList?: GlossaryTerm[]
  ) => {
    if (sec.kind === 'summary') {
      return (
        <div
          className="rounded-2xl border p-6 sm:p-7 space-y-4"
          style={{
            backgroundColor: 'var(--bg-soft)',
            borderColor: 'color-mix(in srgb, var(--accent) 26%, var(--border))',
          }}
        >
          {sec.blocks.map((b, bi) => {
            if (b.type === 'table') return renderTableBlock(b, `${sec.id}-b-${bi}`, u.id, onOpenUnit);
            return (
              <p key={`${sec.id}-b-${bi}`} className="font-prose m-0" style={{ color: 'var(--ink)' }}>
                <RichText
                  runs={b.runs}
                  onOpenUnit={onOpenUnit}
                  currentUnitId={u.id}
                  linkUnits
                  glossaryTerms={glossaryList}
                  seenTerms={seenTerms}
                />
              </p>
            );
          })}
          {glossaryList && glossaryList.length > 0 && (
            <p className="text-[11.5px] pt-2 border-t m-0 no-print" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
              İpucu: Noktalı altı çizili kavramlara tıklayarak tanımını metin içinde görebilirsiniz.
            </p>
          )}
        </div>
      );
    }

    if (sec.kind === 'glossary') {
      const nonParaTables = sec.blocks.filter((b) => b.type === 'table');
      return (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 no-print">
            <p className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
              Bu ünitede <strong>{u.glossaryTerms.length}</strong> temel kavram yer alıyor.
            </p>
            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
              <input
                type="text"
                value={glossaryQuery}
                onChange={(e) => setGlossaryQuery(e.target.value)}
                placeholder="Ünite içi kavram ara…"
                className="w-full h-8.5 pl-8 pr-3 rounded-lg border text-xs outline-none"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  color: 'var(--ink)',
                }}
              />
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-3.5">
            {filteredGlossaryTerms.map((g) => (
              <div
                key={g.id}
                className="rounded-xl border p-4"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-1.5 mb-1.5">
                  <h4 className="font-editorial text-[16.5px] font-semibold" style={{ color: 'var(--ink)' }}>
                    {g.tr}
                  </h4>
                  {g.en && (
                    <span
                      className="text-[11px] font-medium px-2 py-0.5 rounded-full"
                      style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                    >
                      {g.en}
                    </span>
                  )}
                </div>
                <p className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  <RichText runs={g.definitionRuns} onOpenUnit={onOpenUnit} currentUnitId={u.id} />
                </p>
              </div>
            ))}
          </div>
          {filteredGlossaryTerms.length === 0 && (
            <p className="text-sm italic" style={{ color: 'var(--muted)' }}>
              Aramayla eşleşen kavram bulunamadı.
            </p>
          )}
          {nonParaTables.map((tb, ti) =>
            tb.type === 'table' ? renderTableBlock(tb, `${sec.id}-gt-${ti}`, u.id, onOpenUnit) : null
          )}
        </div>
      );
    }

    if (sec.kind === 'tables') {
      return (
        <div className="space-y-4">
          {sec.blocks.map((b, bi) => {
            if (b.type === 'table') return renderTableBlock(b, `${sec.id}-t-${bi}`, u.id, onOpenUnit);
            return (
              <p key={`${sec.id}-p-${bi}`} className="font-prose text-[15px]" style={{ color: 'var(--ink-secondary)' }}>
                <RichText runs={b.runs} onOpenUnit={onOpenUnit} currentUnitId={u.id} linkUnits />
              </p>
            );
          })}
        </div>
      );
    }

    if (sec.kind === 'distinctions') {
      return (
        <div className="space-y-3.5">
          {sec.blocks.map((b, bi) => {
            if (b.type === 'table') return renderTableBlock(b, `${sec.id}-dt-${bi}`, u.id, onOpenUnit);
            const colonIdx = b.text.indexOf(':');
            const hasLabel = colonIdx > 0 && colonIdx < 110;
            if (!hasLabel) {
              return (
                <p key={`${sec.id}-dp-${bi}`} className="font-prose" style={{ color: 'var(--ink-secondary)' }}>
                  <RichText
                    runs={b.runs}
                    onOpenUnit={onOpenUnit}
                    currentUnitId={u.id}
                    linkUnits
                    glossaryTerms={glossaryList}
                    seenTerms={seenTerms}
                  />
                </p>
              );
            }
            const parsed = u.distinctions[bi];
            return (
              <div
                key={`${sec.id}-dc-${bi}`}
                className="rounded-xl border-l-4 border p-4 sm:p-5"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  borderLeftColor: 'var(--warn)',
                }}
              >
                {parsed?.label && (
                  <div className="flex items-center gap-2 mb-1.5">
                    <span
                      className="text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                      style={{ backgroundColor: 'var(--warn-soft)', color: 'var(--warn)' }}
                    >
                      Ayrım
                    </span>
                    <h4 className="font-editorial text-[16.5px] font-semibold" style={{ color: 'var(--ink)' }}>
                      {parsed.label}
                    </h4>
                  </div>
                )}
                <p className="font-prose text-[15px] m-0" style={{ color: 'var(--ink-secondary)' }}>
                  <RichText
                    runs={parsed?.runs ?? b.runs}
                    onOpenUnit={onOpenUnit}
                    currentUnitId={u.id}
                    linkUnits
                    glossaryTerms={glossaryList}
                    seenTerms={seenTerms}
                  />
                </p>
              </div>
            );
          })}
        </div>
      );
    }

    if (sec.kind === 'scenarios') {
      return (
        <div className="space-y-4">
          {sec.blocks.map((b, bi) => {
            if (b.type === 'table') return renderTableBlock(b, `${sec.id}-st-${bi}`, u.id, onOpenUnit);
            const parsed = u.scenarios[bi];
            return (
              <div
                key={`${sec.id}-sc-${bi}`}
                className="rounded-xl border p-5"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'color-mix(in srgb, var(--success) 32%, var(--border))',
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 text-xs font-bold font-mono-code mt-0.5"
                    style={{ backgroundColor: 'var(--success-soft)', color: 'var(--success)' }}
                  >
                    {bi + 1}
                  </span>
                  <div className="min-w-0">
                    {parsed?.label && (
                      <h4 className="font-editorial text-[17px] font-semibold mb-1.5" style={{ color: 'var(--ink)' }}>
                        {parsed.label}
                      </h4>
                    )}
                    <p className="font-prose text-[15px] m-0" style={{ color: 'var(--ink-secondary)' }}>
                      <RichText
                        runs={parsed?.runs ?? b.runs}
                        onOpenUnit={onOpenUnit}
                        currentUnitId={u.id}
                        linkUnits
                        glossaryTerms={glossaryList}
                        seenTerms={seenTerms}
                      />
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      );
    }

    if (sec.kind === 'connections') {
      return (
        <div className="space-y-3">
          {sec.blocks.map((b, bi) => {
            if (b.type === 'table') return renderTableBlock(b, `${sec.id}-ct-${bi}`, u.id, onOpenUnit);
            const parsed = u.connections[bi];
            return (
              <div
                key={`${sec.id}-cn-${bi}`}
                className="rounded-xl border p-4 flex flex-col gap-2"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                {parsed?.label && (
                  <h4 className="font-semibold text-[14.5px]" style={{ color: 'var(--ink)' }}>
                    {parsed.label}
                  </h4>
                )}
                <p className="text-[14px] leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                  <RichText runs={parsed?.runs ?? b.runs} onOpenUnit={onOpenUnit} currentUnitId={u.id} linkUnits />
                </p>
                {parsed?.linkedUnitIds && parsed.linkedUnitIds.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {parsed.linkedUnitIds.map((targetId) => {
                      const target = manifest.units.find((x) => x.id === targetId);
                      return (
                        <button
                          key={targetId}
                          type="button"
                          onClick={() => onOpenUnit(targetId)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11.5px] font-medium border transition-colors cursor-pointer"
                          style={{
                            backgroundColor: 'var(--accent-soft)',
                            borderColor: 'color-mix(in srgb, var(--accent) 25%, transparent)',
                            color: 'var(--accent)',
                          }}
                        >
                          <Link2 className="w-3 h-3" />
                          <span>Ünite {targetId}{target ? `: ${target.shortTitle}` : ''}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      );
    }

    if (sec.kind === 'references') {
      return (
        <div
          className="rounded-2xl border p-5 sm:p-6 space-y-3"
          style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
        >
          {sec.blocks.map((b, bi) => {
            if (b.type === 'table') return renderTableBlock(b, `${sec.id}-rt-${bi}`, u.id, onOpenUnit);
            return (
              <p key={`${sec.id}-rp-${bi}`} className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                <RichText runs={b.runs} onOpenUnit={onOpenUnit} currentUnitId={u.id} linkUnits />
              </p>
            );
          })}
          <p className="text-[12px] italic pt-2 border-t m-0" style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}>
            Unius Libri notu: Bu derleme bir başlangıç kapısıdır; birincil kitap ve makalelerden doğrulama ve derinleşme okura aittir.
          </p>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        {sec.blocks.map((b, bi) => {
          if (b.type === 'table') return renderTableBlock(b, `${sec.id}-g-${bi}`, u.id, onOpenUnit);
          return (
            <p key={`${sec.id}-gp-${bi}`} className="font-prose m-0" style={{ color: 'var(--ink-secondary)' }}>
              <RichText runs={b.runs} onOpenUnit={onOpenUnit} currentUnitId={u.id} linkUnits />
            </p>
          );
        })}
      </div>
    );
  };

  const renderSectionBlock = (sec: UnitSection | undefined, u: UnitData, enableGlossary: boolean) => {
    if (!sec) return null;
    const seen = new Set<string>();
    return (
      <section key={sec.id} id={sec.id} className="scroll-mt-28">
        <div className="flex items-center gap-2.5 mb-4">
          <span
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            <SectionIcon kind={sec.kind} />
          </span>
          <h2 className="font-editorial text-2xl font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
            <RichText runs={sec.titleRuns} />
          </h2>
        </div>
        {renderSectionContent(sec, u, seen, enableGlossary ? u.glossaryTerms : undefined)}
      </section>
    );
  };

  const renderActiveTabBody = (u: UnitData) => {
    const byKind = (k: UnitSection['kind']) => u.sections.find((s) => s.kind === k);

    if (activeTab === 'lesson' && u.lesson) {
      const seen = new Set<string>();
      const visualAnchorIdx = getVisualAnchorBlockIndex(u.id, u.lesson.blocks);
      return (
        <div className="space-y-6">
          {u.glossaryTerms.length > 0 && (
            <p className="text-xs italic m-0 no-print" style={{ color: 'var(--muted)' }}>
              Metin içindeki noktalı altı çizili kavramlara tıklayarak tanımını görebilirsiniz.
            </p>
          )}
          {u.lesson.blocks.map((blk, idx) => (
            <React.Fragment key={`lf-${idx}`}>
              {renderLessonBlock(blk, idx, u, seen, onOpenUnit)}
              {idx === visualAnchorIdx && (
                <UnitVisualCompanion unitId={u.id} />
              )}
            </React.Fragment>
          ))}
        </div>
      );
    }

    if (activeTab === 'overview') {
      return (
        <div className="space-y-11">
          {renderSectionBlock(byKind('summary'), u, true)}
          {renderSectionBlock(byKind('scenarios'), u, true)}
          {renderSectionBlock(byKind('distinctions'), u, true)}
        </div>
      );
    }

    if (activeTab === 'tables') {
      return (
        <div className="space-y-11">
          {renderSectionBlock(byKind('tables'), u, false)}
          {u.lesson && renderSectionBlock(byKind('distinctions'), u, true)}
        </div>
      );
    }

    if (activeTab === 'scenarios') {
      return (
        <div className="space-y-11">
          {renderSectionBlock(byKind('scenarios'), u, true)}
          {renderSectionBlock(byKind('glossary'), u, false)}
        </div>
      );
    }

    if (activeTab === 'glossary') {
      return <div className="space-y-11">{renderSectionBlock(byKind('glossary'), u, false)}</div>;
    }

    return (
      <div className="space-y-11">
        {u.lesson && renderSectionBlock(byKind('summary'), u, true)}
        {renderSectionBlock(byKind('connections'), u, false)}
        {renderSectionBlock(byKind('references'), u, false)}
      </div>
    );
  };

  return (
    <div className="max-w-[1480px] mx-auto flex min-h-[calc(100vh-4rem)]">
      {/* ========== LEFT SIDEBAR: Domains / Units ========== */}
      {showLeftPanel && (
        <aside
          className="hidden lg:block w-[280px] xl:w-[295px] shrink-0 border-r sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4 no-print"
          style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
        >
          <div className="flex items-center justify-between mb-3 px-1">
            <span className="text-[11px] font-bold uppercase tracking-[0.14em]" style={{ color: 'var(--muted)' }}>
              İçindekiler · {manifest.totals.units} Ünite
            </span>
            <span className="text-[11px] font-mono-code font-semibold" style={{ color: 'var(--accent)' }}>
              {completedUnits.length}/{manifest.totals.units}
            </span>
          </div>

          <div className="space-y-4">
            {manifest.domains.map((d) => (
              <div key={d.id}>
                <div className="flex items-center gap-2 px-1.5 mb-1.5">
                  <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                  <span className="text-[11.5px] font-bold leading-snug" style={{ color: 'var(--ink)' }}>
                    {d.code}. {d.shortTitle}
                  </span>
                </div>
                <div className="space-y-0.5">
                  {d.unitIds.map((uid) => {
                    const uSum = manifest.units.find((x) => x.id === uid)!;
                    const active = uid === unitId;
                    const done = completedSet.has(uid);
                    return (
                      <button
                        key={uid}
                        type="button"
                        onClick={() => onOpenUnit(uid)}
                        className="w-full text-left flex items-start gap-2 px-2.5 py-2 rounded-lg text-[12.5px] leading-snug transition-colors cursor-pointer"
                        style={{
                          backgroundColor: active ? 'var(--surface)' : 'transparent',
                          color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                          fontWeight: active ? 600 : 400,
                          boxShadow: active ? 'var(--shadow-sm)' : 'none',
                        }}
                      >
                        <span className="mt-0.5 shrink-0">
                          {done ? (
                            <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} />
                          ) : (
                            <Circle className="w-3.5 h-3.5 opacity-40" />
                          )}
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="font-mono-code text-[11px] opacity-75 mr-1">{uid}</span>
                          {uSum.shortTitle}
                        </span>
                        {uSum.hasLesson && (
                          <span
                            className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                            style={{ backgroundColor: 'var(--gold)' }}
                            title="Genişletilmiş ders anlatımı mevcut"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </aside>
      )}

      {/* ========== CENTER: ACADEMIC ARTICLE READER ========== */}
      <main className="flex-1 min-w-0 print-full">
        {/* Reader Toolbar */}
        <div
          className="sticky top-16 z-20 border-b px-4 sm:px-8 h-12 flex items-center justify-between gap-2 backdrop-blur-md no-print"
          style={{
            backgroundColor: 'color-mix(in srgb, var(--bg) 92%, transparent)',
            borderColor: 'var(--border)',
          }}
        >
          {/* Reading progress bar */}
          <div
            className="absolute bottom-0 left-0 h-[2px] transition-all duration-150 pointer-events-none"
            style={{ width: `${scrollPct}%`, backgroundColor: 'var(--accent)' }}
          />
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={onToggleLeftPanel}
              className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-md border cursor-pointer"
              style={{
                backgroundColor: showLeftPanel ? 'var(--accent-soft)' : 'var(--surface)',
                borderColor: 'var(--border)',
                color: showLeftPanel ? 'var(--accent)' : 'var(--muted)',
              }}
              title="Sol paneli aç/kapat"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => (focusMode ? onSetPanels(true, true) : onSetPanels(false, false))}
              className="hidden lg:inline-flex items-center gap-1.5 h-8 px-2.5 rounded-md border text-xs font-medium cursor-pointer"
              style={{
                backgroundColor: focusMode ? 'var(--accent-soft)' : 'var(--surface)',
                borderColor: 'var(--border)',
                color: focusMode ? 'var(--accent)' : 'var(--ink-secondary)',
              }}
              title="Odak modu"
            >
              {focusMode ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
              <span>{focusMode ? 'Panelleri Göster' : 'Odak'}</span>
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <div className="hidden sm:flex items-center border rounded-md overflow-hidden" style={{ borderColor: 'var(--border)' }}>
              <button
                type="button"
                onClick={() => onSetFontSize(fontSize - 1)}
                className="w-7 h-7 flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-secondary)' }}
                title="Yazıyı küçült"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-2 text-[11px] font-mono-code" style={{ backgroundColor: 'var(--bg-soft)', color: 'var(--muted)' }}>
                {fontSize}
              </span>
              <button
                type="button"
                onClick={() => onSetFontSize(fontSize + 1)}
                className="w-7 h-7 flex items-center justify-center cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', color: 'var(--ink-secondary)' }}
                title="Yazıyı büyüt"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => onSetProseFont(proseFont === 'serif' ? 'sans' : 'serif')}
              className="hidden sm:inline-flex items-center gap-1 h-8 px-2.5 rounded-md border text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
              title="Yazı tipi değiştir"
            >
              <Type className="w-3.5 h-3.5" />
              <span>{proseFont === 'serif' ? 'Serif' : 'Sans'}</span>
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1 h-8 px-2.5 rounded-md border text-xs font-medium cursor-pointer"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
              title="Yazdır / PDF olarak kaydet"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden md:inline">PDF</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleBookmark(unitId)}
              className="inline-flex items-center justify-center w-8 h-8 rounded-md border cursor-pointer"
              style={{
                backgroundColor: isBookmarked ? 'var(--gold-soft)' : 'var(--surface)',
                borderColor: isBookmarked ? 'var(--gold)' : 'var(--border)',
                color: isBookmarked ? 'var(--gold)' : 'var(--muted)',
              }}
              title="Yer imine ekle"
            >
              {isBookmarked ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            </button>

            <button
              type="button"
              onClick={() => onToggleCompleted(unitId)}
              className="inline-flex items-center gap-1.5 h-8 px-3 rounded-md text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: isCompleted ? 'var(--success-soft)' : 'var(--accent)',
                color: isCompleted ? 'var(--success)' : 'var(--accent-ink)',
              }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isCompleted ? 'Okundu' : 'Okundu İşaretle'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleRightPanel}
              className="hidden lg:inline-flex items-center justify-center w-8 h-8 rounded-md border cursor-pointer"
              style={{
                backgroundColor: showRightPanel ? 'var(--accent-soft)' : 'var(--surface)',
                borderColor: 'var(--border)',
                color: showRightPanel ? 'var(--accent)' : 'var(--muted)',
              }}
              title="Sağ paneli aç/kapat"
            >
              <PanelRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Reader Body */}
        <div className="max-w-[860px] mx-auto px-4 sm:px-8 py-8 sm:py-11 print-full">
          {loading && (
            <div className="py-20 text-center text-sm" style={{ color: 'var(--muted)' }}>
              Ünite yükleniyor…
            </div>
          )}

          {error && (
            <div
              className="rounded-xl border p-6 text-sm"
              style={{ backgroundColor: 'var(--warn-soft)', borderColor: 'var(--warn)', color: 'var(--warn)' }}
            >
              {error}
            </div>
          )}

          {!loading && unit && (
            <article>
              {/* Unit Header */}
              <header className="mb-7 pb-6 border-b" style={{ borderColor: 'var(--border)' }}>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {domain && (
                    <span
                      className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${domain.color} 14%, transparent)`,
                        color: domain.color,
                      }}
                    >
                      {domain.code}. {domain.title}
                    </span>
                  )}
                  <span
                    className="text-[11px] font-mono-code font-semibold px-2.5 py-1 rounded-full border"
                    style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-secondary)' }}
                  >
                    Ünite {unit.id}
                  </span>
                  {unit.lesson && (
                    <span
                      className="text-[11px] font-semibold px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                    >
                      Ders Anlatımı
                    </span>
                  )}
                </div>

                <h1 className="font-editorial text-3xl sm:text-[2.3rem] font-bold leading-[1.2] tracking-tight" style={{ color: 'var(--ink)' }}>
                  <RichText runs={unit.titleRuns} />
                </h1>

                {unit.coreQuestion && (
                  <p className="font-editorial italic text-lg sm:text-xl mt-3" style={{ color: 'var(--accent)' }}>
                    {unit.coreQuestion}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-medium" style={{ color: 'var(--muted)' }}>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    Tahmini {unit.lesson ? unit.lesson.readingMinutes : unit.readingMinutes} dk okuma (
                    {(unit.lesson ? unit.lesson.wordCount : unit.wordCount).toLocaleString('tr-TR')} kelime)
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Table2 className="w-3.5 h-3.5" />
                    {unit.tableCount + (unit.lesson?.tableCount ?? 0)} tablo
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {unit.glossaryCount} kavram
                  </span>
                  {unit.mathCount + (unit.lesson?.mathCount ?? 0) > 0 && (
                    <span className="inline-flex items-center gap-1" style={{ color: 'var(--accent)' }}>
                      <Sigma className="w-3.5 h-3.5" />
                      {unit.mathCount + (unit.lesson?.mathCount ?? 0)} formül
                    </span>
                  )}
                </div>
              </header>

              {/* Pedagogical Tabs */}
              <div
                className="flex items-center gap-1.5 overflow-x-auto pb-2 mb-8 border-b no-print"
                style={{ borderColor: 'var(--border)' }}
                role="tablist"
                aria-label="Ünite bölümleri"
              >
                {tabDefinitions.map(({ id, label, icon: Icon }) => {
                  const active = activeTab === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => {
                        setActiveTab(id);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[13px] font-semibold whitespace-nowrap transition-colors cursor-pointer shrink-0"
                      style={{
                        backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                        color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      <span>{label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Content */}
              {renderActiveTabBody(unit)}

              {/* Unit-End Original Exam Questions */}
              {((activeTab === 'lesson' && unit.lesson) ||
                (activeTab === 'overview' && !unit.lesson)) && (
                <UnitExamQuestions unitId={unit.id} onSaveQuizScore={onSaveQuizScore} />
              )}

              {/* Unit Bottom Actions & Prev/Next */}
              <div className="mt-14 pt-8 border-t space-y-6 no-print" style={{ borderColor: 'var(--border)' }}>
                <div
                  className="rounded-2xl border p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  style={{ backgroundColor: 'var(--gold-soft)', borderColor: 'color-mix(in srgb, var(--gold) 40%, var(--border))' }}
                >
                  <div>
                    <h3 className="font-editorial text-lg font-semibold" style={{ color: 'var(--ink)' }}>
                      Ünite {unit.id} bilgisini pekiştir
                    </h3>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
                      Bu ünitenin bilgi kartları ve pekiştirme soruları Çalışma alanında hazır.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate('study')}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold shrink-0 cursor-pointer"
                    style={{ backgroundColor: 'var(--ink)', color: 'var(--bg)' }}
                  >
                    <GraduationCap className="w-4 h-4" />
                    <span>Çalışma Alanına Git</span>
                  </button>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  {prevUnit ? (
                    <button
                      type="button"
                      onClick={() => onOpenUnit(prevUnit.id)}
                      className="text-left rounded-xl border p-4 flex items-center gap-3 transition-colors cursor-pointer"
                      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                    >
                      <ChevronLeft className="w-5 h-5 shrink-0" style={{ color: 'var(--muted)' }} />
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase" style={{ color: 'var(--muted)' }}>
                          Önceki Ünite · {prevUnit.id}
                        </div>
                        <div className="text-sm font-semibold truncate" style={{ color: 'var(--ink)' }}>
                          {prevUnit.shortTitle}
                        </div>
                      </div>
                    </button>
                  ) : (
                    <div />
                  )}

                  {nextUnit && (
                    <button
                      type="button"
                      onClick={() => onOpenUnit(nextUnit.id)}
                      className="text-right rounded-xl border p-4 flex items-center justify-end gap-3 transition-colors cursor-pointer"
                      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                    >
                      <div className="min-w-0">
                        <div className="text-[11px] font-semibold uppercase" style={{ color: 'var(--muted)' }}>
                          Sonraki Ünite · {nextUnit.id}
                        </div>
                        <div className="text-sm font-semibold truncate" style={{ color: 'var(--ink)' }}>
                          {nextUnit.shortTitle}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
                    </button>
                  )}
                </div>
              </div>
            </article>
          )}
        </div>
      </main>

      {/* ========== RIGHT SIDEBAR: Dynamic TOC, Linked Units, Notes, Backup ========== */}
      {showRightPanel && (
        <aside
          className="hidden lg:block w-[275px] xl:w-[295px] shrink-0 border-l sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4 space-y-6 no-print"
          style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
        >
          {activeToc.length > 0 && (
            <div>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2.5 px-1" style={{ color: 'var(--muted)' }}>
                Bu Sekmede
              </h3>
              <nav className="space-y-0.5">
                {activeToc.map((item) => {
                  const active = activeSectionId === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToSection(item.id)}
                      className="w-full text-left py-1.5 rounded-lg text-[12.5px] leading-snug border-l-2 transition-colors cursor-pointer"
                      style={{
                        paddingLeft: item.level >= 3 ? '1.35rem' : '0.625rem',
                        paddingRight: '0.5rem',
                        borderLeftColor: active ? 'var(--accent)' : 'transparent',
                        backgroundColor: active ? 'var(--surface)' : 'transparent',
                        color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                        fontWeight: active ? 600 : 400,
                      }}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </nav>
            </div>
          )}

          {matrixRow && matrixRow.linkedUnitIds.length > 0 && (
            <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
              <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2.5 px-1" style={{ color: 'var(--muted)' }}>
                Doğrudan Bağlantılı Üniteler
              </h3>
              <div className="flex flex-wrap gap-1.5">
                {matrixRow.linkedUnitIds.map((lid) => {
                  const lu = manifest.units.find((x) => x.id === lid);
                  return (
                    <button
                      key={lid}
                      type="button"
                      onClick={() => onOpenUnit(lid)}
                      className="text-[11.5px] font-medium px-2.5 py-1 rounded-md border transition-colors cursor-pointer"
                      style={{
                        backgroundColor: 'var(--surface)',
                        borderColor: 'var(--border)',
                        color: 'var(--ink-secondary)',
                      }}
                      title={lu?.title}
                    >
                      <span className="font-mono-code font-semibold" style={{ color: 'var(--accent)' }}>
                        {lid}
                      </span>{' '}
                      {lu?.shortTitle.slice(0, 18)}
                      {lu && lu.shortTitle.length > 18 ? '…' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] mb-2 px-1" style={{ color: 'var(--muted)' }}>
              Kişisel Notlarım ({unitId})
            </h3>
            <textarea
              value={notes[unitId] ?? ''}
              onChange={(e) => onSaveNote(unitId, e.target.value)}
              rows={6}
              placeholder="Bu üniteye dair kendi sorularını, eleştirilerini ve başka kaynaklardan bulduklarını buraya not et…"
              className="w-full rounded-xl border p-3 text-[12.5px] leading-relaxed outline-none resize-y"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border)',
                color: 'var(--ink)',
              }}
            />
            <p className="text-[10.5px] mt-1 px-1" style={{ color: 'var(--muted)' }}>
              Tarayıcında (localStorage) otomatik kaydedilir.
            </p>
          </div>

          <div className="pt-4 border-t space-y-2" style={{ borderColor: 'var(--border)' }}>
            <h3 className="text-[11px] font-bold uppercase tracking-[0.14em] px-1" style={{ color: 'var(--muted)' }}>
              Veri Yedekleme
            </h3>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={onExportBackup}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg border text-xs font-medium cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
              >
                <Download className="w-3.5 h-3.5" />
                Dışa Aktar
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-1.5 py-2 rounded-lg border text-xs font-medium cursor-pointer"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
              >
                <Upload className="w-3.5 h-3.5" />
                İçe Aktar
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json"
                className="hidden"
                onChange={handleImportChange}
              />
            </div>
            {importMsg && (
              <p className="text-[11px] font-medium px-1" style={{ color: 'var(--success)' }}>
                {importMsg}
              </p>
            )}
          </div>
        </aside>
      )}
    </div>
  );
};
