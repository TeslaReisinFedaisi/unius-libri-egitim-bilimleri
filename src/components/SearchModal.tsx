import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  AlertTriangle,
  BookMarked,
  BookOpen,
  FileText,
  GitBranch,
  Search,
  Table2,
  User2,
  X,
} from 'lucide-react';
import searchIndexRaw from '../data/search-index.json';
import type { SearchRecord, ViewName } from '../types/content';
import { trFold } from '../utils/turkish';

const searchIndex = searchIndexRaw as SearchRecord[];

type SearchModalProps = {
  open: boolean;
  onClose: () => void;
  onOpenUnit: (unitId: string) => void;
  onNavigate: (view: ViewName) => void;
};

const KIND_META: Record<SearchRecord['kind'], { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  unit: { label: 'Ünite', icon: BookOpen },
  lesson: { label: 'Ders Bölümü', icon: FileText },
  glossary: { label: 'Kavram', icon: BookMarked },
  distinction: { label: 'Ayrım', icon: AlertTriangle },
  table: { label: 'Tablo', icon: Table2 },
  thinker: { label: 'Kuramcı / Model / Yasa', icon: User2 },
  bridge: { label: 'Çapraz Köprü', icon: GitBranch },
};

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  onOpenUnit,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIdx(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  const results = useMemo(() => {
    const q = trFold(query.trim());
    if (!q) {
      return searchIndex.filter((r) => r.kind === 'unit').slice(0, 10);
    }
    const tokens = q.split(/\s+/).filter(Boolean);
    const scored: { rec: SearchRecord; score: number }[] = [];
    for (const rec of searchIndex) {
      const hay = rec.folded;
      if (!tokens.every((t) => hay.includes(t))) continue;
      const titleFold = trFold(rec.title);
      let score = 0;
      if (rec.kind === 'unit') score += 30;
      if (rec.kind === 'glossary') score += 20;
      if (rec.kind === 'thinker') score += 18;
      if (titleFold.startsWith(q)) score += 50;
      else if (titleFold.includes(q)) score += 25;
      scored.push({ rec, score });
    }
    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, 24).map((s) => s.rec);
  }, [query]);

  useEffect(() => {
    setActiveIdx(0);
  }, [query]);

  const selectRecord = (rec: SearchRecord) => {
    if (rec.kind === 'bridge') {
      onNavigate('matrix');
    } else {
      onOpenUnit(rec.unitId);
    }
    onClose();
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 backdrop-blur-sm no-print"
      style={{ backgroundColor: 'rgba(12, 12, 14, 0.56)' }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Küresel Arama"
    >
      <div
        className="w-full max-w-2xl rounded-2xl border overflow-hidden"
        style={{
          backgroundColor: 'var(--surface)',
          borderColor: 'var(--border-strong)',
          boxShadow: 'var(--shadow-lg)',
        }}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onClose();
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            setActiveIdx((i) => Math.min(results.length - 1, i + 1));
          }
          if (e.key === 'ArrowUp') {
            e.preventDefault();
            setActiveIdx((i) => Math.max(0, i - 1));
          }
          if (e.key === 'Enter' && results[activeIdx]) {
            e.preventDefault();
            selectRecord(results[activeIdx]);
          }
        }}
      >
        <div className="flex items-center gap-3 px-4 h-14 border-b" style={{ borderColor: 'var(--border)' }}>
          <Search className="w-5 h-5 shrink-0" style={{ color: 'var(--accent)' }} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Türkçe karakter toleranslı ara… (ör. yakinsal, kr-20, vygotsky, 1739)"
            className="flex-1 bg-transparent text-[15px] outline-none"
            style={{ color: 'var(--ink)' }}
          />
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer"
            style={{ color: 'var(--muted)' }}
            aria-label="Aramayı kapat"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm" style={{ color: 'var(--muted)' }}>
              “{query}” için sonuç bulunamadı.
            </div>
          ) : (
            results.map((rec, idx) => {
              const meta = KIND_META[rec.kind];
              const Icon = meta.icon;
              const active = idx === activeIdx;
              return (
                <button
                  key={rec.id}
                  type="button"
                  onMouseEnter={() => setActiveIdx(idx)}
                  onClick={() => selectRecord(rec)}
                  className="w-full text-left flex items-start gap-3 px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  }}
                >
                  <span
                    className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
                    style={{
                      backgroundColor: active ? 'var(--surface)' : 'var(--bg-soft)',
                      color: active ? 'var(--accent)' : 'var(--muted)',
                    }}
                  >
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold truncate" style={{ color: 'var(--ink)' }}>
                        {rec.title}
                      </span>
                      <span className="text-[10.5px] font-mono-code shrink-0" style={{ color: 'var(--muted)' }}>
                        {meta.label} · {rec.unitId}
                      </span>
                    </div>
                    <p className="text-xs line-clamp-1 mt-0.5" style={{ color: 'var(--muted)' }}>
                      {rec.subtitle}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>

        <div
          className="px-4 py-2.5 border-t flex items-center justify-between text-[11px]"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-soft)', color: 'var(--muted)' }}
        >
          <span>{searchIndex.length} kayıt taranıyor (ı/i, ş/s, ğ/g, ö/o, ü/u, ç/c toleranslı)</span>
          <span className="hidden sm:inline font-mono-code">↑↓ gezin · Enter aç · Esc kapat</span>
        </div>
      </div>
    </div>
  );
};
