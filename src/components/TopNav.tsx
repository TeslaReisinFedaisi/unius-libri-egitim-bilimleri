import React, { useState } from 'react';
import {
  Search,
  Sun,
  Moon,
  BookOpenText,
  Menu,
  X,
  Home,
  LayoutGrid,
  Network,
  BookMarked,
  Users,
  GraduationCap,
  Library,
  FileText,
} from 'lucide-react';
import type { ThemeMode, ViewName } from '../types/content';

type TopNavProps = {
  activeView: ViewName;
  onNavigate: (view: ViewName) => void;
  onOpenSearch: () => void;
  completedCount: number;
  totalUnits: number;
  theme: ThemeMode;
  onSetTheme: (theme: ThemeMode) => void;
};

const NAV_ITEMS: { id: ViewName; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'home', label: 'Ana Sayfa', icon: Home },
  { id: 'reader', label: 'Okuyucu', icon: FileText },
  { id: 'matrix', label: 'Ana Matris', icon: LayoutGrid },
  { id: 'graph', label: 'Bilgi Ağı', icon: Network },
  { id: 'glossary', label: 'Sözlük', icon: BookMarked },
  { id: 'thinkers', label: 'Çapraz Başvuru Dizini', icon: Users },
  { id: 'study', label: 'Çalışma', icon: GraduationCap },
  { id: 'references', label: 'Kaynakça', icon: Library },
];

export const TopNav: React.FC<TopNavProps> = ({
  activeView,
  onNavigate,
  onOpenSearch,
  completedCount,
  totalUnits,
  theme,
  onSetTheme,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id: ViewName) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className="sticky top-0 z-40 border-b backdrop-blur-md no-print"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg) 90%, transparent)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 text-left shrink-0 group cursor-pointer"
        >
          <span
            className="w-9 h-9 rounded-lg flex items-center justify-center border transition-colors"
            style={{
              backgroundColor: 'var(--accent-soft)',
              borderColor: 'color-mix(in srgb, var(--accent) 28%, transparent)',
              color: 'var(--accent)',
            }}
          >
            <BookOpenText className="w-5 h-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[15px] font-bold tracking-[0.08em]" style={{ color: 'var(--ink)' }}>
              UNIUS LIBRI
            </span>
            <span className="text-[10.5px] font-medium tracking-wide" style={{ color: 'var(--muted)' }}>
              Eğitim Bilimleri Akademisi
            </span>
          </span>
        </button>

        {/* Desktop navigation */}
        <nav className="hidden xl:flex items-center gap-0.5" aria-label="Ana menü">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const active = activeView === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => handleNav(id)}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[12.5px] font-medium whitespace-nowrap transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                <Icon className="w-3.5 h-3.5 opacity-80" />
                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-2">
          {/* Search button */}
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex items-center gap-2 h-9 px-3 rounded-lg border text-[13px] transition-colors cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--muted)',
            }}
            aria-label="Küresel arama"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">Ara…</span>
            <kbd
              className="hidden md:inline-block font-mono-code text-[10px] px-1.5 py-0.5 rounded border"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--bg-soft)' }}
            >
              Ctrl+K
            </kbd>
          </button>

          {/* Progress pill */}
          <button
            type="button"
            onClick={() => handleNav('matrix')}
            className="hidden sm:flex items-center gap-1.5 h-9 px-2.5 rounded-lg border text-[12px] font-semibold font-mono-code cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: completedCount === totalUnits ? 'var(--success)' : 'var(--ink-secondary)',
            }}
            title="Tamamlanan ünite sayısı"
          >
            <span
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: completedCount > 0 ? 'var(--accent)' : 'var(--border-strong)' }}
            />
            {completedCount}/{totalUnits}
          </button>

          {/* 3-way Theme switcher */}
          <div
            className="hidden sm:flex items-center p-0.5 rounded-lg border"
            style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
            role="group"
            aria-label="Tema seçimi"
          >
            {(
              [
                { id: 'light', title: 'Açık (Kağıt)', icon: Sun },
                { id: 'sepia', title: 'Sepya (Kitap)', icon: BookOpenText },
                { id: 'dark', title: 'Koyu (Kütüphane)', icon: Moon },
              ] as const
            ).map(({ id, title, icon: Icon }) => {
              const active = theme === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => onSetTheme(id)}
                  title={title}
                  aria-label={title}
                  className="w-7 h-7 rounded-md flex items-center justify-center transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--surface)' : 'transparent',
                    color: active ? 'var(--accent)' : 'var(--muted)',
                    boxShadow: active ? 'var(--shadow-sm)' : 'none',
                  }}
                >
                  <Icon className="w-3.5 h-3.5" />
                </button>
              );
            })}
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="xl:hidden w-9 h-9 rounded-lg border flex items-center justify-center cursor-pointer"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
              color: 'var(--ink)',
            }}
            aria-label="Menüyü aç/kapat"
          >
            {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
          </button>
        </div>
      </div>

      {/* Tablet / Mobile Drawer */}
      {mobileOpen && (
        <div
          className="xl:hidden border-t px-4 py-3 space-y-3"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
            {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
              const active = activeView === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => handleNav(id)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-[13px] font-medium cursor-pointer"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft)' : 'var(--bg-soft)',
                    color: active ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>

          <div className="flex sm:hidden items-center justify-between pt-2 border-t" style={{ borderColor: 'var(--border)' }}>
            <span className="text-xs font-medium" style={{ color: 'var(--muted)' }}>
              Tema · İlerleme: {completedCount}/{totalUnits}
            </span>
            <div className="flex items-center gap-1">
              {(['light', 'sepia', 'dark'] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => onSetTheme(t)}
                  className="px-2.5 py-1 rounded text-xs font-medium border cursor-pointer"
                  style={{
                    backgroundColor: theme === t ? 'var(--accent-soft)' : 'var(--bg-soft)',
                    borderColor: theme === t ? 'var(--accent)' : 'var(--border)',
                    color: theme === t ? 'var(--accent)' : 'var(--ink-secondary)',
                  }}
                >
                  {t === 'light' ? 'Açık' : t === 'sepia' ? 'Sepya' : 'Koyu'}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
