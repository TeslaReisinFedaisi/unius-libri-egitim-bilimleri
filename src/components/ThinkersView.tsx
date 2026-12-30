import React, { useState, useMemo } from 'react';
import { BookOpenCheck, Scale, Search, User2 } from 'lucide-react';
import thinkersRaw from '../data/thinkers.json';
import manifestRaw from '../data/manifest.json';
import portraitsRaw from '../data/thinker-portraits.json';
import type { ManifestData, ThinkerEntry } from '../types/content';
import { trFold } from '../utils/turkish';

const thinkers = thinkersRaw as ThinkerEntry[];
const manifest = manifestRaw as ManifestData;
const portraits = portraitsRaw as Record<string, string>;

const SKIP_TOKENS = new Set(['&', 've', 'vd.', 'vd', 'et', 'al.']);

function getInitials(name: string): string {
  const parts = name
    .split(/\s+/)
    .map((p) => p.replace(/[.,()]/g, '').trim())
    .filter((p) => p.length > 0 && !SKIP_TOKENS.has(p.toLowerCase()));
  if (parts.length === 0) return '?';
  const meaningful = parts.filter((p) => p.length > 1);
  const pool = meaningful.length >= 2 ? meaningful : parts;
  const first = pool[0][0];
  const last = pool.length > 1 ? pool[pool.length - 1][0] : '';
  return `${first}${last}`.toLocaleUpperCase('tr-TR');
}

const TheoristAvatar: React.FC<{ name: string; src?: string }> = ({ name, src }) => {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      <img
        src={src}
        alt={name}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
        className="w-10 h-10 rounded-full object-cover object-top shrink-0 grayscale-[30%] opacity-90"
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className="w-10 h-10 rounded-full shrink-0 flex items-center justify-center text-[11px] font-semibold tracking-wider select-none"
      style={{ backgroundColor: 'var(--bg-soft)', color: 'var(--muted)' }}
    >
      {getInitials(name)}
    </span>
  );
};

type ThinkersViewProps = {
  onOpenUnit: (unitId: string) => void;
};

const CAT_LABELS: Record<ThinkerEntry['category'], { label: string; icon: React.ComponentType<{ className?: string }> }> = {
  kuramci: { label: 'Kuramcı', icon: User2 },
  model: { label: 'Model / Kuram', icon: BookOpenCheck },
  yasa: { label: 'Yasa / Tarihsel Belge', icon: Scale },
};

export const ThinkersView: React.FC<ThinkersViewProps> = ({ onOpenUnit }) => {
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<'all' | ThinkerEntry['category']>('all');
  const [domainFilter, setDomainFilter] = useState('all');

  const counts = useMemo(() => {
    return {
      all: thinkers.length,
      kuramci: thinkers.filter((t) => t.category === 'kuramci').length,
      model: thinkers.filter((t) => t.category === 'model').length,
      yasa: thinkers.filter((t) => t.category === 'yasa').length,
    };
  }, []);

  const filtered = useMemo(() => {
    const q = trFold(query.trim());
    return thinkers.filter((t) => {
      if (cat !== 'all' && t.category !== cat) return false;
      if (domainFilter !== 'all') {
        const hasDomain = t.mentionedUnitIds.some((uid) => uid.startsWith(`${domainFilter}.`));
        if (!hasDomain) return false;
      }
      if (!q) return true;
      return trFold(`${t.displayLabel} ${t.contextNotes.join(' ')} ${t.mentionedUnitIds.join(' ')}`).includes(q);
    });
  }, [query, cat, domainFilter]);

  return (
    <div className="max-w-[1300px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--accent)' }}>
          Çapraz Başvuru Dizini
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold" style={{ color: 'var(--ink)' }}>
          Kuramcılar, Modeller ve Yasalar ({thinkers.length})
        </h1>
        <p className="mt-2 text-sm max-w-2xl" style={{ color: 'var(--muted)' }}>
          Ana Matris’ten derlenen ve {manifest.totals.units} ünite boyunca çapraz taranan tüm kuramcı, yaklaşım, model ve yasal metinlerin hangi ünitelerde işlendiğini görün.
        </p>
      </div>

      {/* Category tabs + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-7">
        <div className="flex flex-wrap gap-1.5">
          {(
            [
              { id: 'all', label: `Tümü (${counts.all})` },
              { id: 'kuramci', label: `Kuramcılar (${counts.kuramci})` },
              { id: 'model', label: `Modeller & Kuramlar (${counts.model})` },
              { id: 'yasa', label: `Yasalar & Belgeler (${counts.yasa})` },
            ] as const
          ).map((item) => {
            const active = cat === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCat(item.id)}
                className="px-3.5 py-2 rounded-xl border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                }}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row gap-2 lg:ml-auto">
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--muted)' }} />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Piaget, Bloom, 1739…"
              className="w-full h-9.5 pl-9 pr-3 rounded-xl border text-sm outline-none"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            />
          </div>
          <select
            value={domainFilter}
            onChange={(e) => setDomainFilter(e.target.value)}
            className="h-9.5 px-3 rounded-xl border text-sm outline-none cursor-pointer"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          >
            <option value="all">Tüm Alanlar</option>
            {manifest.domains.map((d) => (
              <option key={d.id} value={d.id}>
                {d.code}. {d.shortTitle}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((item) => {
          const meta = CAT_LABELS[item.category];
          const Icon = meta.icon;
          return (
            <div
              key={item.id}
              className="rounded-2xl border p-5 flex flex-col justify-between gap-3"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="inline-flex items-center gap-1 text-[10.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                    style={{
                      backgroundColor:
                        item.category === 'kuramci'
                          ? 'var(--accent-soft)'
                          : item.category === 'yasa'
                          ? 'var(--gold-soft)'
                          : 'var(--bg-soft)',
                      color:
                        item.category === 'kuramci'
                          ? 'var(--accent)'
                          : item.category === 'yasa'
                          ? 'var(--gold)'
                          : 'var(--ink-secondary)',
                    }}
                  >
                    <Icon className="w-3 h-3" />
                    {meta.label}
                  </span>
                  <span className="text-[11px] font-mono-code" style={{ color: 'var(--muted)' }}>
                    {item.mentionedUnitIds.length} ünite
                  </span>
                </div>

                {item.category === 'kuramci' ? (
                  <div className="flex items-center gap-3">
                    <TheoristAvatar name={item.name} src={portraits[item.id]} />
                    <h2 className="font-editorial text-[19px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                      {item.name}
                    </h2>
                  </div>
                ) : (
                  <h2 className="font-editorial text-[19px] font-semibold leading-snug" style={{ color: 'var(--ink)' }}>
                    {item.name}
                  </h2>
                )}

                {item.contextNotes.length > 0 && (
                  <p className="text-xs mt-1.5 leading-relaxed" style={{ color: 'var(--muted)' }}>
                    {item.contextNotes.join(' · ')}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-1.5 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
                {item.mentionedUnitIds.map((uid) => {
                  const isPrimary = item.primaryUnitIds.includes(uid);
                  const u = manifest.units.find((x) => x.id === uid);
                  return (
                    <button
                      key={uid}
                      type="button"
                      onClick={() => onOpenUnit(uid)}
                      title={u?.title}
                      className="font-mono-code text-[11px] font-semibold px-2 py-0.5 rounded-md border transition-colors cursor-pointer"
                      style={{
                        backgroundColor: isPrimary ? 'var(--accent-soft)' : 'var(--bg-soft)',
                        borderColor: isPrimary ? 'color-mix(in srgb, var(--accent) 30%, transparent)' : 'var(--border)',
                        color: isPrimary ? 'var(--accent)' : 'var(--ink-secondary)',
                      }}
                    >
                      {uid}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mt-8 text-[11.5px] leading-relaxed" style={{ color: 'var(--muted)' }}>
        Portre görselleri Wikimedia Commons açık kaynak arşivlerinden derlenmiştir; özgür lisanslı görseli bulunmayan kuramcılar için sade baş harf simgesi gösterilir.
      </p>
    </div>
  );
};
