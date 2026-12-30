import React, { useState, useMemo } from 'react';
import { ArrowRight, Search } from 'lucide-react';
import glossaryRaw from '../data/glossary.json';
import manifestRaw from '../data/manifest.json';
import type { GlossaryTerm, ManifestData } from '../types/content';
import { trCompare, trFold } from '../utils/turkish';
import { RichText } from './RichText';

const glossary = glossaryRaw as GlossaryTerm[];
const manifest = manifestRaw as ManifestData;

type GlossaryViewProps = {
  onOpenUnit: (unitId: string) => void;
};

export const GlossaryView: React.FC<GlossaryViewProps> = ({ onOpenUnit }) => {
  const [query, setQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState('all');
  const [unitFilter, setUnitFilter] = useState('all');
  const [letterFilter, setLetterFilter] = useState('all');

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    glossary.forEach((g) => set.add(g.letter));
    return Array.from(set).sort(trCompare);
  }, []);

  const filtered = useMemo(() => {
    const q = trFold(query.trim());
    return glossary.filter((g) => {
      if (domainFilter !== 'all' && g.domainId !== domainFilter) return false;
      if (unitFilter !== 'all' && g.unitId !== unitFilter) return false;
      if (letterFilter !== 'all' && g.letter !== letterFilter) return false;
      if (!q) return true;
      return trFold(`${g.tr} ${g.en} ${g.definitionText} ${g.unitId}`).includes(q);
    });
  }, [query, domainFilter, unitFilter, letterFilter]);

  return (
    <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--accent)' }}>
          Birleşik Çift Dilli Sözlük · TR / EN
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold" style={{ color: 'var(--ink)' }}>
          Kavramlar Sözlüğü ({glossary.length} Kavram)
        </h1>
        <p className="mt-2 text-sm max-w-2xl" style={{ color: 'var(--muted)' }}>
          {manifest.totals.units} ünitenin tamamındaki Türkçe ve İngilizce temel kavramların tek çatı altında aranabilir, alfabetik ve ünite filtreli dizini.
        </p>
      </div>

      {/* Filters */}
      <div className="grid sm:grid-cols-[1fr_auto_auto] gap-3 mb-5">
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Türkçe veya İngilizce kavram / tanım ara…"
            className="w-full h-10 pl-9 pr-3 rounded-xl border text-sm outline-none"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          />
        </div>
        <select
          value={domainFilter}
          onChange={(e) => {
            setDomainFilter(e.target.value);
            setUnitFilter('all');
          }}
          className="h-10 px-3 rounded-xl border text-sm outline-none cursor-pointer"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        >
          <option value="all">Tüm Alanlar</option>
          {manifest.domains.map((d) => (
            <option key={d.id} value={d.id}>
              {d.code}. {d.shortTitle}
            </option>
          ))}
        </select>
        <select
          value={unitFilter}
          onChange={(e) => setUnitFilter(e.target.value)}
          className="h-10 px-3 rounded-xl border text-sm outline-none cursor-pointer"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        >
          <option value="all">Tüm Üniteler</option>
          {manifest.units
            .filter((u) => domainFilter === 'all' || u.domainId === domainFilter)
            .map((u) => (
              <option key={u.id} value={u.id}>
                Ünite {u.id}: {u.shortTitle}
              </option>
            ))}
        </select>
      </div>

      {/* Turkish Alphabet Jump Bar */}
      <div className="flex flex-wrap items-center gap-1.5 mb-7">
        <button
          type="button"
          onClick={() => setLetterFilter('all')}
          className="px-2.5 h-8 rounded-lg border text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: letterFilter === 'all' ? 'var(--ink)' : 'var(--surface)',
            borderColor: letterFilter === 'all' ? 'var(--ink)' : 'var(--border)',
            color: letterFilter === 'all' ? 'var(--bg)' : 'var(--ink-secondary)',
          }}
        >
          Tümü
        </button>
        {availableLetters.map((ltr) => {
          const active = letterFilter === ltr;
          return (
            <button
              key={ltr}
              type="button"
              onClick={() => setLetterFilter(active ? 'all' : ltr)}
              className="w-8 h-8 rounded-lg border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
              }}
            >
              {ltr}
            </button>
          );
        })}
        <span className="ml-auto text-xs font-mono-code" style={{ color: 'var(--muted)' }}>
          {filtered.length} kavram
        </span>
      </div>

      {/* Cards */}
      {filtered.length === 0 ? (
        <div
          className="rounded-2xl border p-12 text-center text-sm"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          Arama kriterine uyan kavram bulunamadı.
        </div>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((g) => {
            const domain = manifest.domains.find((d) => d.id === g.domainId);
            return (
              <article
                key={g.id}
                className="rounded-2xl border p-5 flex flex-col justify-between gap-3"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                    <h2 className="font-editorial text-[19px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                      {g.tr}
                    </h2>
                    {g.en && (
                      <span
                        className="text-[11px] font-medium px-2.5 py-0.5 rounded-full"
                        style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                      >
                        {g.en}
                      </span>
                    )}
                  </div>
                  <p className="text-[13.5px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    <RichText runs={g.definitionRuns} onOpenUnit={onOpenUnit} />
                  </p>
                </div>

                <div className="pt-3 border-t flex items-center justify-between" style={{ borderColor: 'var(--border)' }}>
                  <span className="text-[11px] font-medium" style={{ color: 'var(--muted)' }}>
                    {domain ? `${domain.code}. ${domain.shortTitle}` : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenUnit(g.unitId)}
                    className="inline-flex items-center gap-1 text-xs font-semibold cursor-pointer"
                    style={{ color: 'var(--accent)' }}
                  >
                    <span className="font-mono-code">Ünite {g.unitId}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
