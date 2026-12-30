import React, { useState, useMemo } from 'react';
import { ArrowRight, CheckCircle2, GitBranch, LayoutGrid, Search } from 'lucide-react';
import manifestRaw from '../data/manifest.json';
import matrixRaw from '../data/matrix.json';
import type { ManifestData, MatrixData } from '../types/content';
import { trFold } from '../utils/turkish';
import { RichText } from './RichText';

const manifest = manifestRaw as ManifestData;
const matrixData = matrixRaw as MatrixData;

type MatrixViewProps = {
  completedUnits: string[];
  onOpenUnit: (unitId: string) => void;
};

export const MatrixView: React.FC<MatrixViewProps> = ({ completedUnits, onOpenUnit }) => {
  const [tab, setTab] = useState<'matrix' | 'bridges'>('matrix');
  const [query, setQuery] = useState('');
  const [domainFilter, setDomainFilter] = useState<string>('all');

  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  const filteredRows = useMemo(() => {
    const q = trFold(query.trim());
    return matrixData.rows.filter((r) => {
      if (domainFilter !== 'all' && r.domainId !== domainFilter) return false;
      if (!q) return true;
      return trFold(
        `${r.unitId} ${r.shortTitle} ${r.coreQuestion.text} ${r.theorists.text} ${r.criticalConcepts.text} ${r.connections.text}`
      ).includes(q);
    });
  }, [query, domainFilter]);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--accent)' }}>
            Bütüncül Mimari · [MODÜL-ANA-MATRİS]
          </p>
          <h1 className="font-editorial text-3xl sm:text-4xl font-bold" style={{ color: 'var(--ink)' }}>
            {matrixData.title}
          </h1>
          <p className="mt-2 text-sm sm:text-[15px] max-w-3xl leading-relaxed" style={{ color: 'var(--muted)' }}>
            <RichText runs={matrixData.introRuns} />
          </p>
        </div>

        <div
          className="inline-flex items-center p-1 rounded-xl border self-start shrink-0"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
        >
          <button
            type="button"
            onClick={() => setTab('matrix')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: tab === 'matrix' ? 'var(--accent-soft)' : 'transparent',
              color: tab === 'matrix' ? 'var(--accent)' : 'var(--muted)',
            }}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>{matrixData.rows.length} Ünite Matrisi</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('bridges')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer"
            style={{
              backgroundColor: tab === 'bridges' ? 'var(--accent-soft)' : 'transparent',
              color: tab === 'bridges' ? 'var(--accent)' : 'var(--muted)',
            }}
          >
            <GitBranch className="w-3.5 h-3.5" />
            <span>{matrixData.bridges.length} Ana Çapraz Köprü</span>
          </button>
        </div>
      </div>

      {tab === 'matrix' ? (
        <>
          {/* Filters */}
          <div className="flex flex-col md:flex-row md:items-center gap-3 mb-5">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ünite, soru, kuramcı, yasa veya kavram ara…"
                className="w-full h-10 pl-9 pr-3 rounded-xl border text-sm outline-none"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
              />
            </div>

            <select
              value={domainFilter}
              onChange={(e) => setDomainFilter(e.target.value)}
              className="h-10 px-3 rounded-xl border text-sm outline-none cursor-pointer"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            >
              <option value="all">Tüm Alanlar ({matrixData.rows.length} ünite)</option>
              {manifest.domains.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.code}. {d.shortTitle}
                </option>
              ))}
            </select>

            <span className="text-xs font-mono-code md:ml-auto" style={{ color: 'var(--muted)' }}>
              {filteredRows.length} / {matrixData.rows.length} satır
            </span>
          </div>

          <div className="academic-table-wrap">
            <table className="academic-table">
              <thead>
                <tr>
                  {matrixData.headers.map((h, i) => (
                    <th key={i}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => {
                  const domain = manifest.domains.find((d) => d.id === row.domainId);
                  const isDone = completedSet.has(row.unitId);
                  return (
                    <tr key={row.unitId}>
                      <td className="min-w-[190px]">
                        <button
                          type="button"
                          onClick={() => onOpenUnit(row.unitId)}
                          className="text-left group cursor-pointer"
                        >
                          <div className="flex items-center gap-1.5 mb-1">
                            <span
                              className="text-[11px] font-mono-code font-bold px-1.5 py-0.5 rounded"
                              style={{
                                backgroundColor: domain
                                  ? `color-mix(in srgb, ${domain.color} 15%, transparent)`
                                  : 'var(--accent-soft)',
                                color: domain?.color ?? 'var(--accent)',
                              }}
                            >
                              {row.unitId}
                            </span>
                            {isDone && (
                              <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} />
                            )}
                          </div>
                          <div className="font-semibold text-[13.5px] group-hover:underline" style={{ color: 'var(--ink)' }}>
                            {row.shortTitle}
                          </div>
                        </button>
                      </td>
                      <td className="min-w-[190px] italic">
                        <RichText runs={row.coreQuestion.runs} />
                      </td>
                      <td className="min-w-[230px]">
                        <RichText runs={row.theorists.runs} />
                      </td>
                      <td className="min-w-[230px]">
                        <RichText runs={row.criticalConcepts.runs} />
                      </td>
                      <td className="min-w-[200px]">
                        <RichText
                          runs={row.connections.runs}
                          onOpenUnit={onOpenUnit}
                          currentUnitId={row.unitId}
                          linkUnits
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </>
      ) : (
        <div className="space-y-5">
          {matrixData.bridges.map((br) => {
            const doneCount = br.unitIds.filter((uid) => completedSet.has(uid)).length;
            const pct = br.unitIds.length ? Math.round((doneCount / br.unitIds.length) * 100) : 0;
            return (
              <div
                key={br.id}
                className="rounded-2xl border p-6 sm:p-7"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border)',
                  boxShadow: 'var(--shadow-sm)',
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <span
                      className="w-8 h-8 rounded-lg flex items-center justify-center font-display font-bold text-sm shrink-0"
                      style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
                    >
                      {br.number}
                    </span>
                    <h2 className="font-editorial text-xl sm:text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                      {br.title}
                    </h2>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0">
                    <span className="text-xs font-mono-code font-semibold" style={{ color: 'var(--muted)' }}>
                      {doneCount}/{br.unitIds.length} tamamlandı
                    </span>
                    <div className="w-24 h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-soft)' }}>
                      <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: 'var(--accent)' }} />
                    </div>
                  </div>
                </div>

                <p className="text-[14.5px] leading-relaxed mb-5" style={{ color: 'var(--ink-secondary)' }}>
                  <RichText runs={br.descriptionRuns} onOpenUnit={onOpenUnit} linkUnits />
                </p>

                {/* Visual clickable chain */}
                <div className="flex flex-wrap items-center gap-2">
                  {br.unitIds.map((uid, idx) => {
                    const u = manifest.units.find((x) => x.id === uid);
                    const d = u ? manifest.domains.find((x) => x.id === u.domainId) : undefined;
                    const isDone = completedSet.has(uid);
                    return (
                      <React.Fragment key={uid}>
                        <button
                          type="button"
                          onClick={() => onOpenUnit(uid)}
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border text-left transition-transform hover:-translate-y-0.5 cursor-pointer"
                          style={{
                            backgroundColor: isDone ? 'var(--success-soft)' : 'var(--bg-soft)',
                            borderColor: isDone ? 'var(--success)' : 'var(--border-strong)',
                          }}
                        >
                          <span
                            className="text-[11px] font-mono-code font-bold"
                            style={{ color: isDone ? 'var(--success)' : d?.color ?? 'var(--accent)' }}
                          >
                            {uid}
                          </span>
                          <span className="text-xs font-semibold" style={{ color: 'var(--ink)' }}>
                            {u?.shortTitle ?? uid}
                          </span>
                          {isDone && <CheckCircle2 className="w-3.5 h-3.5" style={{ color: 'var(--success)' }} />}
                        </button>
                        {idx < br.unitIds.length - 1 && (
                          <ArrowRight className="w-4 h-4 shrink-0" style={{ color: 'var(--gold)' }} />
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
