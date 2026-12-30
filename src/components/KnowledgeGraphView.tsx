import React, { useMemo, useState } from 'react';
import { ArrowRight, CheckCircle2, GitBranch } from 'lucide-react';
import manifestRaw from '../data/manifest.json';
import matrixRaw from '../data/matrix.json';
import type { ManifestData, MatrixData } from '../types/content';

const manifest = manifestRaw as ManifestData;
const matrixData = matrixRaw as MatrixData;

type KnowledgeGraphViewProps = {
  completedUnits: string[];
  onOpenUnit: (unitId: string) => void;
};

type NodePos = {
  id: string;
  x: number;
  y: number;
  domainId: string;
  color: string;
  shortTitle: string;
};

export const KnowledgeGraphView: React.FC<KnowledgeGraphViewProps> = ({
  completedUnits,
  onOpenUnit,
}) => {
  const [selectedId, setSelectedId] = useState<string>('1.1');
  const [activeBridgeId, setActiveBridgeId] = useState<string | null>(null);
  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);

  const { nodes, edges, posMap } = useMemo(() => {
    const cx = 480;
    const cy = 350;
    const rx = 360;
    const ry = 262;
    const nList: NodePos[] = [];
    const total = manifest.units.length;

    manifest.units.forEach((u, idx) => {
      const angle = (idx / total) * Math.PI * 2 - Math.PI / 2;
      const d = manifest.domains.find((x) => x.id === u.domainId)!;
      nList.push({
        id: u.id,
        x: cx + Math.cos(angle) * rx,
        y: cy + Math.sin(angle) * ry,
        domainId: u.domainId,
        color: d.color,
        shortTitle: u.shortTitle,
      });
    });

    const pMap = new Map(nList.map((n) => [n.id, n]));
    const edgeSet = new Set<string>();
    const eList: { from: string; to: string }[] = [];

    manifest.units.forEach((u) => {
      u.relatedUnitIds.forEach((target) => {
        if (!pMap.has(target)) return;
        const key = [u.id, target].sort().join('--');
        if (!edgeSet.has(key)) {
          edgeSet.add(key);
          eList.push({ from: u.id, to: target });
        }
      });
    });

    return { nodes: nList, edges: eList, posMap: pMap };
  }, []);

  const activeBridge = useMemo(
    () => matrixData.bridges.find((b) => b.id === activeBridgeId) ?? null,
    [activeBridgeId]
  );

  const selectedUnit = manifest.units.find((u) => u.id === selectedId) ?? manifest.units[0];
  const selectedDomain = manifest.domains.find((d) => d.id === selectedUnit.domainId)!;
  const connectedSet = useMemo(() => {
    if (activeBridge) return new Set(activeBridge.unitIds);
    const s = new Set<string>([selectedId]);
    edges.forEach((e) => {
      if (e.from === selectedId) s.add(e.to);
      if (e.to === selectedId) s.add(e.from);
    });
    return s;
  }, [selectedId, activeBridge, edges]);

  const bridgeEdgeKeys = useMemo(() => {
    const s = new Set<string>();
    if (!activeBridge) return s;
    for (let i = 0; i < activeBridge.unitIds.length - 1; i++) {
      s.add([activeBridge.unitIds[i], activeBridge.unitIds[i + 1]].sort().join('--'));
    }
    return s;
  }, [activeBridge]);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 py-10 sm:py-14">
      <div className="mb-7">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--accent)' }}>
          Etkileşimli İlişki Haritası · {edges.length} Bağlantı
        </p>
        <h1 className="font-editorial text-3xl sm:text-4xl font-bold" style={{ color: 'var(--ink)' }}>
          Bilgi Ağı: {manifest.totals.units} Ünite Birbirine Nasıl Bağlanır?
        </h1>
        <p className="mt-2 text-sm max-w-3xl" style={{ color: 'var(--muted)' }}>
          Bir üniteye tıklayarak Ana Matris ve ünite içi “Alanlar Arası Bağlantılar” bölümünden çıkarılan tüm gerçek ilişkileri vurgulayın ya da {matrixData.bridges.length} Çapraz Köprü’den birini ağ üzerinde aydınlatın.
        </p>
      </div>

      {/* Bridge highlight pills */}
      <div className="flex flex-wrap gap-2 mb-6">
        <button
          type="button"
          onClick={() => setActiveBridgeId(null)}
          className="px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer"
          style={{
            backgroundColor: !activeBridgeId ? 'var(--ink)' : 'var(--surface)',
            borderColor: !activeBridgeId ? 'var(--ink)' : 'var(--border)',
            color: !activeBridgeId ? 'var(--bg)' : 'var(--ink-secondary)',
          }}
        >
          Seçili Ünite Modu
        </button>
        {matrixData.bridges.map((br) => {
          const active = activeBridgeId === br.id;
          return (
            <button
              key={br.id}
              type="button"
              onClick={() => setActiveBridgeId(active ? null : br.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-semibold cursor-pointer"
              style={{
                backgroundColor: active ? 'var(--accent)' : 'var(--surface)',
                borderColor: active ? 'var(--accent)' : 'var(--border)',
                color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
              }}
            >
              <GitBranch className="w-3.5 h-3.5" />
              <span>Köprü {br.number}: {br.title.split(' ').slice(0, 3).join(' ')}…</span>
            </button>
          );
        })}
      </div>

      <div className="grid lg:grid-cols-[1fr_340px] gap-6 items-start">
        {/* SVG Graph */}
        <div
          className="rounded-2xl border overflow-hidden p-3 sm:p-4"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}
        >
          <svg viewBox="0 0 960 700" className="w-full h-auto block" role="img" aria-label={`Eğitim Bilimleri ${manifest.totals.units} ünite ilişki ağı`}>
            {/* Subtle concentric rings */}
            <ellipse cx="480" cy="350" rx="360" ry="262" fill="none" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 6" />
            <ellipse cx="480" cy="350" rx="200" ry="145" fill="none" stroke="var(--border)" strokeWidth="0.7" opacity="0.55" />

            {/* Edges */}
            {edges.map((e) => {
              const a = posMap.get(e.from);
              const b = posMap.get(e.to);
              if (!a || !b) return null;
              const edgeKey = [e.from, e.to].sort().join('--');
              const isHighlighted = activeBridge
                ? bridgeEdgeKeys.has(edgeKey)
                : e.from === selectedId || e.to === selectedId;
              return (
                <path
                  key={edgeKey}
                  d={`M ${a.x} ${a.y} Q ${(a.x + b.x) / 2 * 0.72 + 480 * 0.28} ${(a.y + b.y) / 2 * 0.72 + 350 * 0.28} ${b.x} ${b.y}`}
                  fill="none"
                  stroke={isHighlighted ? (activeBridge ? 'var(--gold)' : 'var(--accent)') : 'var(--border-strong)'}
                  strokeWidth={isHighlighted ? 2.6 : 0.9}
                  opacity={isHighlighted ? 0.92 : 0.24}
                />
              );
            })}

            {/* Bridge direct sequential arrows */}
            {activeBridge &&
              activeBridge.unitIds.slice(0, -1).map((uid, i) => {
                const a = posMap.get(uid);
                const b = posMap.get(activeBridge.unitIds[i + 1]);
                if (!a || !b) return null;
                return (
                  <line
                    key={`br-${uid}-${i}`}
                    x1={a.x}
                    y1={a.y}
                    x2={b.x}
                    y2={b.y}
                    stroke="var(--accent)"
                    strokeWidth="2.4"
                    strokeDasharray="6 4"
                    opacity="0.9"
                  />
                );
              })}

            {/* Nodes */}
            {nodes.map((n) => {
              const isSelected = !activeBridge && n.id === selectedId;
              const isConnected = connectedSet.has(n.id);
              const isDone = completedSet.has(n.id);
              return (
                <g
                  key={n.id}
                  onClick={() => {
                    setActiveBridgeId(null);
                    setSelectedId(n.id);
                  }}
                  style={{ cursor: 'pointer' }}
                >
                  {isSelected && (
                    <circle cx={n.x} cy={n.y} r="31" fill={n.color} opacity="0.18" />
                  )}
                  <circle
                    cx={n.x}
                    cy={n.y}
                    r={isSelected ? 24 : isConnected ? 21 : 17}
                    fill={isSelected ? n.color : isConnected ? 'var(--surface)' : 'var(--bg-soft)'}
                    stroke={isDone ? 'var(--success)' : n.color}
                    strokeWidth={isSelected ? 3 : isConnected ? 2.4 : 1.4}
                    opacity={isConnected ? 1 : 0.48}
                  />
                  <text
                    x={n.x}
                    y={n.y + 4}
                    textAnchor="middle"
                    fontFamily="'JetBrains Mono', monospace"
                    fontSize={isSelected ? '11.5' : '10.5'}
                    fontWeight="700"
                    fill={isSelected ? '#ffffff' : 'var(--ink)'}
                    opacity={isConnected ? 1 : 0.55}
                  >
                    {n.id}
                  </text>
                  <text
                    x={n.x}
                    y={n.y + (n.y < 350 ? -28 : 34)}
                    textAnchor="middle"
                    fontFamily="'Plus Jakarta Sans', sans-serif"
                    fontSize="9.5"
                    fontWeight={isConnected ? '600' : '400'}
                    fill="var(--ink-secondary)"
                    opacity={isConnected ? 1 : 0.35}
                  >
                    {n.shortTitle.length > 19 ? `${n.shortTitle.slice(0, 18)}…` : n.shortTitle}
                  </text>
                </g>
              );
            })}

            {/* Center emblem */}
            <text
              x="480"
              y="344"
              textAnchor="middle"
              fontFamily="'Cinzel', Georgia, serif"
              fontSize="14"
              fontWeight="700"
              letterSpacing="2.4"
              fill="var(--ink)"
              opacity="0.72"
            >
              UNIUS LIBRI
            </text>
            <text
              x="480"
              y="364"
              textAnchor="middle"
              fontFamily="'Newsreader', Georgia, serif"
              fontSize="11.5"
              fontStyle="italic"
              fill="var(--muted)"
            >
              {manifest.totals.domains} Alan · {manifest.totals.units} Ünite · {edges.length} Köprü
            </text>
          </svg>
        </div>

        {/* Details Panel */}
        <aside
          className="rounded-2xl border p-6 space-y-5 lg:sticky lg:top-20"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: 'var(--shadow-sm)' }}
        >
          {activeBridge ? (
            <>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider px-2 py-0.5 rounded" style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}>
                  Çapraz Köprü #{activeBridge.number}
                </span>
                <h2 className="font-editorial text-2xl font-semibold mt-2" style={{ color: 'var(--ink)' }}>
                  {activeBridge.title}
                </h2>
                <p className="text-sm leading-relaxed mt-2" style={{ color: 'var(--ink-secondary)' }}>
                  {activeBridge.descriptionText}
                </p>
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
                  Köprü Üniteleri
                </div>
                {activeBridge.unitIds.map((uid) => {
                  const u = manifest.units.find((x) => x.id === uid);
                  return (
                    <button
                      key={uid}
                      type="button"
                      onClick={() => onOpenUnit(uid)}
                      className="w-full text-left flex items-center justify-between gap-2 px-3 py-2 rounded-lg border text-xs font-semibold cursor-pointer"
                      style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
                    >
                      <span>
                        <span className="font-mono-code mr-1.5" style={{ color: 'var(--accent)' }}>{uid}</span>
                        {u?.shortTitle}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent)' }} />
                    </button>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${selectedDomain.color} 15%, transparent)`,
                      color: selectedDomain.color,
                    }}
                  >
                    Ünite {selectedUnit.id} · {selectedDomain.shortTitle}
                  </span>
                  {completedSet.has(selectedUnit.id) && (
                    <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--success)' }} />
                  )}
                </div>
                <h2 className="font-editorial text-2xl font-semibold mt-3 leading-snug" style={{ color: 'var(--ink)' }}>
                  {selectedUnit.title}
                </h2>
                <p className="text-sm italic mt-2 leading-relaxed" style={{ color: 'var(--accent)' }}>
                  {selectedUnit.coreQuestion}
                </p>
              </div>

              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>
                  Bağlantılı Üniteler ({selectedUnit.relatedUnitIds.length})
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedUnit.relatedUnitIds.map((rid) => {
                    const ru = manifest.units.find((x) => x.id === rid);
                    return (
                      <button
                        key={rid}
                        type="button"
                        onClick={() => setSelectedId(rid)}
                        className="px-2.5 py-1 rounded-md border text-[11.5px] font-medium cursor-pointer"
                        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
                      >
                        <span className="font-mono-code font-semibold mr-1" style={{ color: 'var(--accent)' }}>
                          {rid}
                        </span>
                        {ru?.shortTitle.slice(0, 14)}
                        {ru && ru.shortTitle.length > 14 ? '…' : ''}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenUnit(selectedUnit.id)}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
              >
                <span>Ünite {selectedUnit.id}’i Aç</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </>
          )}

          {/* Domain legend */}
          <div className="pt-4 border-t grid grid-cols-2 gap-1.5" style={{ borderColor: 'var(--border)' }}>
            {manifest.domains.map((d) => (
              <div key={d.id} className="flex items-center gap-1.5 text-[11px]" style={{ color: 'var(--muted)' }}>
                <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: d.color }} />
                <span className="truncate">{d.code}. {d.shortTitle}</span>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  );
};
