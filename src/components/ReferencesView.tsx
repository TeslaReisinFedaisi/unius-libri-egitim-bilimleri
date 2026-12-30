import React from 'react';
import { ArrowRight, Library } from 'lucide-react';
import referencesRaw from '../data/references.json';
import manifestRaw from '../data/manifest.json';
import type { ManifestData, ReferenceGroup } from '../types/content';
import { RichText } from './RichText';

const references = referencesRaw as ReferenceGroup[];
const manifest = manifestRaw as ManifestData;

type ReferencesViewProps = {
  onOpenUnit: (unitId: string) => void;
};

export const ReferencesView: React.FC<ReferencesViewProps> = ({ onOpenUnit }) => {
  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--accent)' }}>
          Birincil Kaynaklara Açılan Kapı
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold" style={{ color: 'var(--ink)' }}>
          Birleşik Kaynakça & Kapsam Notları
        </h1>
      </div>

      {/* Unius Libri Philosophy Reminder */}
      <div
        className="rounded-2xl border p-5 sm:p-6 mb-10 flex items-start gap-4"
        style={{ backgroundColor: 'var(--gold-soft)', borderColor: 'color-mix(in srgb, var(--gold) 40%, var(--border))' }}
      >
        <span
          className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
          style={{ backgroundColor: 'var(--surface)', color: 'var(--gold)' }}
        >
          <Library className="w-5 h-5" />
        </span>
        <div>
          <p className="font-editorial italic text-lg leading-snug" style={{ color: 'var(--ink)' }}>
            “Unius Libri sizi tek bir kaynağa hapsetmek için değil, çok sayıda birincil kaynağa göndermek için var.”
          </p>
          <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
            Aşağıda 22 ünitenin tamamının 7. bölüm (“Kaynak Dayanağı ve Kapsam Notu”) içerikleri alanlara göre derlenmiştir.
          </p>
        </div>
      </div>

      <div className="space-y-10">
        {manifest.domains.map((domain) => {
          const groups = references.filter((r) => r.domainId === domain.id);
          return (
            <section key={domain.id}>
              <div className="flex items-center gap-2.5 mb-4 pb-2 border-b" style={{ borderColor: 'var(--border)' }}>
                <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: domain.color }} />
                <h2 className="font-editorial text-2xl font-semibold" style={{ color: 'var(--ink)' }}>
                  {domain.code}. {domain.title}
                </h2>
              </div>

              <div className="space-y-4">
                {groups.map((grp) => (
                  <article
                    key={grp.unitId}
                    className="rounded-2xl border p-5"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                  >
                    <div className="flex items-center justify-between gap-3 mb-2.5">
                      <h3 className="font-semibold text-[15px]" style={{ color: 'var(--ink)' }}>
                        <span className="font-mono-code mr-1.5" style={{ color: domain.color }}>
                          {grp.unitId}
                        </span>
                        {grp.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onOpenUnit(grp.unitId)}
                        className="inline-flex items-center gap-1 text-xs font-semibold shrink-0 cursor-pointer"
                        style={{ color: 'var(--accent)' }}
                      >
                        Oku <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="space-y-2">
                      {grp.items.map((p, pi) => (
                        <p key={pi} className="text-[13.5px] leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
                          <RichText runs={p.runs} onOpenUnit={onOpenUnit} linkUnits />
                        </p>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
