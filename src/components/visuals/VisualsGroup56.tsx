import React, { useMemo, useState } from 'react';
import katex from 'katex';
import {
  BarChart3,
  Brain,
  Calculator,
  HeartHandshake,
  Layers,
  Target,
} from 'lucide-react';

function renderKatex(latex: string): string {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      strict: false,
      output: 'htmlAndMathml',
    });
  } catch {
    return latex;
  }
}

/** Standard normal CDF approximation (Abramowitz & Stegun 7.1.26) */
function normalCdf(z: number): number {
  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.SQRT2;
  const t = 1 / (1 + 0.3275911 * x);
  const erf =
    1 -
    (((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) *
      t +
      0.254829592) *
      t) *
      Math.exp(-x * x);
  return 0.5 * (1 + sign * erf);
}

const VisualCard: React.FC<{
  icon: React.ReactNode;
  iconBg: string;
  iconColor: string;
  borderAccent: string;
  title: string;
  subtitle: string;
  rightSlot?: React.ReactNode;
  children: React.ReactNode;
}> = ({
  icon,
  iconBg,
  iconColor,
  borderAccent,
  title,
  subtitle,
  rightSlot,
  children,
}) => (
  <div
    className="my-7 rounded-2xl border p-5 sm:p-6 no-print"
    style={{
      backgroundColor: 'var(--surface)',
      borderColor: `color-mix(in srgb, ${borderAccent} 28%, var(--border))`,
    }}
  >
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
      <div className="flex items-center gap-2.5">
        <span
          className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
          style={{ backgroundColor: iconBg, color: iconColor }}
        >
          {icon}
        </span>
        <div>
          <h3
            className="font-editorial text-lg font-semibold leading-tight m-0"
            style={{ color: 'var(--ink)' }}
          >
            {title}
          </h3>
          <p className="text-[11.5px] m-0 mt-0.5" style={{ color: 'var(--muted)' }}>
            {subtitle}
          </p>
        </div>
      </div>
      {rightSlot}
    </div>
    {children}
  </div>
);

/* ==================== ÜNİTE 5.1: HEDEF TAHTASI + ÖLÇEK MERDİVENİ ==================== */
const TARGET_CASES = [
  {
    cx: 95,
    title: 'Düşük Güv. · Düşük Geç.',
    note: 'Tesadüfi hata (dağınık)',
    color: 'var(--warn)',
    soft: 'var(--warn-soft)',
    impossible: false,
    dots: [
      [-28, -22],
      [25, -18],
      [-18, 26],
      [28, 20],
      [-4, -34],
    ],
  },
  {
    cx: 285,
    title: 'Yüksek Güv. · Düşük Geç.',
    note: 'Sabit/sistematik hata',
    color: 'var(--gold)',
    soft: 'var(--gold-soft)',
    impossible: false,
    dots: [
      [22, -26],
      [28, -20],
      [18, -19],
      [25, -29],
      [20, -24],
    ],
  },
  {
    cx: 475,
    title: 'Düşük Güv. · Yüksek Geç.',
    note: 'Kuramsal olarak imkânsız',
    color: 'var(--muted)',
    soft: 'var(--bg-soft)',
    impossible: true,
    dots: [],
  },
  {
    cx: 665,
    title: 'Yüksek Güv. · Yüksek Geç.',
    note: 'İdeal ölçme aracı',
    color: 'var(--success)',
    soft: 'var(--success-soft)',
    impossible: false,
    dots: [
      [-4, -3],
      [5, -2],
      [-2, 5],
      [4, 4],
      [0, 0],
    ],
  },
];

const SCALE_STEPS = [
  {
    x: 16,
    y: 92,
    h: 58,
    level: '1. Sınıflama',
    en: 'Nominal',
    rule: 'Kategori · 0 yok',
    stat: 'Frekans, mod',
    fill: 'var(--bg-soft)',
    stroke: 'var(--border-strong)',
    badge: 'var(--muted)',
  },
  {
    x: 202,
    y: 68,
    h: 82,
    level: '2. Sıralama',
    en: 'Ordinal',
    rule: 'Sıra · fark belirsiz',
    stat: 'Medyan, yüzdelik',
    fill: 'var(--gold-soft)',
    stroke: 'var(--gold)',
    badge: 'var(--gold)',
  },
  {
    x: 388,
    y: 44,
    h: 106,
    level: '3. Eşit Aralıklı',
    en: 'Interval',
    rule: 'Eşit fark · yapay 0',
    stat: 'Ort., SS, Pearson r',
    fill: 'var(--accent-soft)',
    stroke: 'var(--accent)',
    badge: 'var(--accent)',
  },
  {
    x: 574,
    y: 20,
    h: 130,
    level: '4. Oranlı',
    en: 'Ratio',
    rule: 'Gerçek 0 · oranlama',
    stat: 'Tüm işlemler',
    fill: 'var(--success-soft)',
    stroke: 'var(--success)',
    badge: 'var(--success)',
  },
];

const Visual51: React.FC = () => (
  <VisualCard
    icon={<Target className="w-4 h-4" />}
    iconBg="var(--accent-soft)"
    iconColor="var(--accent)"
    borderAccent="var(--accent)"
    title="Geçerlik–Güvenirlik Hedef Tahtası ve Ölçek Düzeyleri Merdiveni"
    subtitle="Güvenirlik tutarlılığı, geçerlik doğru hedefi vurmayı; ölçek düzeyi ise izin verilen istatistikleri belirler."
  >
    <div className="space-y-4">
      <div
        className="rounded-xl border p-3"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div
          className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1"
          style={{ color: 'var(--muted)' }}
        >
          A. Geçerlik vs. Güvenirlik İlişkisi (4 Durum)
        </div>
        <svg viewBox="0 0 760 176" className="w-full h-auto block" role="img" aria-label="Geçerlik ve güvenirlik dört hedef tahtası diyagramı">
          {TARGET_CASES.map((tc) => (
            <g key={tc.title}>
              <rect
                x={tc.cx - 82}
                y={8}
                width={164}
                height={158}
                rx={12}
                fill="var(--surface)"
                stroke={tc.impossible ? 'var(--border-strong)' : 'var(--border)'}
                strokeDasharray={tc.impossible ? '5 4' : undefined}
                strokeWidth={1.2}
              />
              {/* Concentric rings */}
              <circle cx={tc.cx} cy={66} r={44} fill={tc.soft} stroke={tc.color} strokeWidth={1.3} opacity={tc.impossible ? 0.55 : 1} />
              <circle cx={tc.cx} cy={66} r={29} fill="var(--surface)" stroke={tc.color} strokeWidth={1.1} opacity={tc.impossible ? 0.55 : 1} />
              <circle cx={tc.cx} cy={66} r={14} fill={tc.soft} stroke={tc.color} strokeWidth={1.3} opacity={tc.impossible ? 0.55 : 1} />
              {tc.impossible ? (
                <text
                  x={tc.cx}
                  y={73}
                  textAnchor="middle"
                  fontSize="24"
                  fontWeight="700"
                  fill="var(--muted)"
                >
                  ×
                </text>
              ) : (
                tc.dots.map(([dx, dy], idx) => (
                  <circle
                    key={idx}
                    cx={tc.cx + dx}
                    cy={66 + dy}
                    r={4.2}
                    fill={tc.color}
                    stroke="var(--surface)"
                    strokeWidth={1.2}
                  />
                ))
              )}
              <text
                x={tc.cx}
                y={134}
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill="var(--ink)"
              >
                {tc.title}
              </text>
              <text
                x={tc.cx}
                y={152}
                textAnchor="middle"
                fontSize="10.2"
                fill="var(--muted)"
              >
                {tc.note}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div
        className="rounded-xl border p-3"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div
          className="text-[11px] font-semibold uppercase tracking-wide mb-1.5 px-1"
          style={{ color: 'var(--muted)' }}
        >
          B. Ölçek Düzeyleri Merdiveni (Bilgi ve İşlem Gücü Artışı)
        </div>
        <svg viewBox="0 0 760 162" className="w-full h-auto block" role="img" aria-label="Dört ölçek düzeyi merdiveni">
          <defs>
            <marker id="arrow-scale-51" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--accent)" />
            </marker>
          </defs>
          <line
            x1="28"
            y1="72"
            x2="554"
            y2="14"
            stroke="var(--accent)"
            strokeWidth={1.5}
            strokeDasharray="4 4"
            markerEnd="url(#arrow-scale-51)"
          />
          <text x="150" y="34" fontSize="10.5" fontWeight="600" fill="var(--accent)">
            Her üst basamak alttakinin özelliklerini içerir
          </text>
          {SCALE_STEPS.map((s) => (
            <g key={s.level}>
              <rect
                x={s.x}
                y={s.y}
                width={170}
                height={s.h}
                rx={10}
                fill={s.fill}
                stroke={s.stroke}
                strokeWidth={1.4}
              />
              <text x={s.x + 12} y={s.y + 20} fontSize="12" fontWeight="700" fill="var(--ink)">
                {s.level}
              </text>
              <text x={s.x + 12} y={s.y + 34} fontSize="9.8" fontWeight="600" fill={s.badge}>
                {s.en}
              </text>
              <text x={s.x + 12} y={128} fontSize="10" fill="var(--ink-secondary)">
                {s.rule}
              </text>
              <text x={s.x + 12} y={142} fontSize="9.8" fontWeight="600" fill="var(--muted)">
                {s.stat}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div
        className="flex flex-wrap items-center justify-between gap-2 rounded-lg border px-3.5 py-2 text-[11.5px]"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
      >
        <span>
          <strong style={{ color: 'var(--ink)' }}>Temel İlke:</strong> Güvenirlik, geçerlik için{' '}
          <strong style={{ color: 'var(--accent)' }}>gerekli ama yetersiz</strong> koşuldur.
        </span>
        <span className="font-mono-code font-semibold" style={{ color: 'var(--ink)' }}>
          KR-21 ≤ KR-20 · ρ<sub>XT</sub> = √ρ<sub>xx′</sub>
        </span>
      </div>
    </div>
  </VisualCard>
);

/* ==================== ÜNİTE 5.2: z/T HESAPLAYICI + ÇAN EĞRİSİ + MADDE ANALİZİ ==================== */
const Visual52: React.FC = () => {
  const [rawX, setRawX] = useState(70);
  const [mean, setMean] = useState(55);
  const [sd, setSd] = useState(10);

  const safeSd = sd > 0 ? sd : 1;
  const z = useMemo(() => (rawX - mean) / safeSd, [rawX, mean, safeSd]);
  const T = useMemo(() => 50 + 10 * z, [z]);
  const pctRank = useMemo(() => normalCdf(z) * 100, [z]);

  const zClamped = Math.max(-3.2, Math.min(3.2, z));
  const zStr = (z >= 0 ? '+' : '') + z.toFixed(2).replace('.', ',');
  const tStr = T.toFixed(1).replace('.', ',');
  const pctStr = pctRank.toFixed(1).replace('.', ',');

  const formulaLatex = `z = \\frac{${rawX} - ${mean}}{${safeSd}} = ${z >= 0 ? '+' : ''}${z.toFixed(2).replace('.', '{,}')} \\qquad T = 50 + 10 \\times (${z.toFixed(2).replace('.', '{,}')}) = ${T.toFixed(1).replace('.', '{,}')}`;

  // Bell curve geometry
  const xToSvg = (val: number) => 360 + (val / 3.4) * 310;
  const pdf = (val: number) => Math.exp(-0.5 * val * val);
  const yBase = 164;
  const yAmp = 112;

  const { curvePath, shadedPath } = useMemo(() => {
    const pts: string[] = [];
    const shaded: string[] = [`M ${xToSvg(-3.4).toFixed(1)} ${yBase}`];
    const steps = 120;
    for (let i = 0; i <= steps; i++) {
      const zv = -3.4 + (6.8 * i) / steps;
      const sx = xToSvg(zv);
      const sy = yBase - pdf(zv) * yAmp;
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      if (zv <= zClamped) {
        shaded.push(`L ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      }
    }
    const markerX = xToSvg(zClamped);
    const markerY = yBase - pdf(zClamped) * yAmp;
    shaded.push(`L ${markerX.toFixed(1)} ${markerY.toFixed(1)}`);
    shaded.push(`L ${markerX.toFixed(1)} ${yBase} Z`);
    return { curvePath: pts.join(' '), shadedPath: shaded.join(' ') };
  }, [zClamped]);

  const mx = xToSvg(zClamped);
  const my = yBase - pdf(zClamped) * yAmp;
  const sigmaTicks = [-3, -2, -1, 0, 1, 2, 3];

  return (
    <VisualCard
      icon={<Calculator className="w-4 h-4" />}
      iconBg="var(--accent-soft)"
      iconColor="var(--accent)"
      borderAccent="var(--accent)"
      title="Etkileşimli z / T Hesaplayıcı, Normal Dağılım ve Madde Analizi Bandı"
      subtitle="Deniz'in Matematik/Tarih puanlarını veya kendi değerlerinizi girip çan eğrisindeki bağıl konumu izleyin."
      rightSlot={
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => {
              setRawX(70);
              setMean(55);
              setSd(10);
            }}
            className="px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer"
            style={{
              backgroundColor: rawX === 70 && mean === 55 && sd === 10 ? 'var(--accent)' : 'var(--bg-soft)',
              borderColor: rawX === 70 && mean === 55 && sd === 10 ? 'var(--accent)' : 'var(--border)',
              color: rawX === 70 && mean === 55 && sd === 10 ? 'var(--accent-ink)' : 'var(--ink-secondary)',
            }}
          >
            Deniz · Matematik
          </button>
          <button
            type="button"
            onClick={() => {
              setRawX(80);
              setMean(85);
              setSd(10);
            }}
            className="px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer"
            style={{
              backgroundColor: rawX === 80 && mean === 85 && sd === 10 ? 'var(--accent)' : 'var(--bg-soft)',
              borderColor: rawX === 80 && mean === 85 && sd === 10 ? 'var(--accent)' : 'var(--border)',
              color: rawX === 80 && mean === 85 && sd === 10 ? 'var(--accent-ink)' : 'var(--ink-secondary)',
            }}
          >
            Deniz · Tarih
          </button>
        </div>
      }
    >
      {/* Inputs */}
      <div className="grid sm:grid-cols-3 gap-3 mb-3.5">
        <label className="block">
          <span className="text-[11px] font-semibold block mb-1" style={{ color: 'var(--muted)' }}>
            Ham Puan (X)
          </span>
          <input
            type="number"
            value={rawX}
            onChange={(e) => setRawX(Number(e.target.value))}
            className="w-full h-9 px-3 rounded-lg border text-sm font-mono-code outline-none"
            style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold block mb-1" style={{ color: 'var(--muted)' }}>
            Sınıf Ortalaması (X̄)
          </span>
          <input
            type="number"
            value={mean}
            onChange={(e) => setMean(Number(e.target.value))}
            className="w-full h-9 px-3 rounded-lg border text-sm font-mono-code outline-none"
            style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          />
        </label>
        <label className="block">
          <span className="text-[11px] font-semibold block mb-1" style={{ color: 'var(--muted)' }}>
            Standart Sapma (S)
          </span>
          <input
            type="number"
            min={0.1}
            step={0.5}
            value={sd}
            onChange={(e) => setSd(Math.max(0.1, Number(e.target.value)))}
            className="w-full h-9 px-3 rounded-lg border text-sm font-mono-code outline-none"
            style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
          />
        </label>
      </div>

      {/* Live KaTeX formula */}
      <div
        className="rounded-xl border px-4 py-2.5 text-center overflow-x-auto mb-3.5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        dangerouslySetInnerHTML={{ __html: renderKatex(formulaLatex) }}
      />

      {/* Normal Distribution Bell Curve SVG */}
      <div
        className="rounded-xl border p-3 mb-3.5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-1 text-[11px]" style={{ color: 'var(--muted)' }}>
          <span className="font-semibold uppercase tracking-wide">Normal Dağılım Çan Eğrisi (−3σ … +3σ)</span>
          <span className="font-mono-code">
            z = <strong style={{ color: 'var(--accent)' }}>{zStr}</strong> · T ={' '}
            <strong style={{ color: 'var(--ink)' }}>{tStr}</strong> · ~%{pctStr} altında
          </span>
        </div>
        <svg viewBox="0 0 720 206" className="w-full h-auto block" role="img" aria-label="Normal dağılım çan eğrisi ve canlı z T işaretçisi">
          {/* Shaded cumulative area */}
          <path d={shadedPath} fill="var(--accent-soft)" opacity={0.9} />
          {/* 68% subtle band */}
          <line x1={xToSvg(-1)} y1={yBase - 24} x2={xToSvg(1)} y2={yBase - 24} stroke="var(--border-strong)" strokeWidth={1} strokeDasharray="3 3" />
          <text x={xToSvg(0)} y={yBase - 29} textAnchor="middle" fontSize="9.8" fill="var(--muted)">
            ≈ %68 (−1σ … +1σ)
          </text>
          {/* Bell curve stroke */}
          <path d={curvePath} fill="none" stroke="var(--ink-secondary)" strokeWidth={2} />
          {/* Baseline */}
          <line x1={42} y1={yBase} x2={678} y2={yBase} stroke="var(--border-strong)" strokeWidth={1.3} />
          {/* Sigma ticks & labels */}
          {sigmaTicks.map((st) => {
            const tx = xToSvg(st);
            return (
              <g key={st}>
                <line x1={tx} y1={yBase} x2={tx} y2={yBase + 6} stroke="var(--border-strong)" strokeWidth={1.2} />
                {st !== 0 && (
                  <line x1={tx} y1={yBase} x2={tx} y2={yBase - pdf(st) * yAmp} stroke="var(--border)" strokeWidth={1} strokeDasharray="2 3" />
                )}
                <text x={tx} y={yBase + 20} textAnchor="middle" fontSize="10.5" fontWeight={st === 0 ? '700' : '500'} fill="var(--ink)">
                  {st > 0 ? `+${st}σ` : st === 0 ? '0 (X̄)' : `${st}σ`}
                </text>
                <text x={tx} y={yBase + 34} textAnchor="middle" fontSize="9.5" fill="var(--muted)">
                  T={50 + st * 10}
                </text>
              </g>
            );
          })}
          {/* Live marker */}
          <line x1={mx} y1={32} x2={mx} y2={yBase} stroke="var(--accent)" strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={mx} cy={my} r={5.5} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
          <rect
            x={Math.max(46, Math.min(568, mx - 54))}
            y={8}
            width={108}
            height={22}
            rx={11}
            fill="var(--accent)"
          />
          <text
            x={Math.max(100, Math.min(622, mx))}
            y={23}
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="700"
            fill="var(--accent-ink)"
          >
            z={zStr} · T={tStr}
          </text>
        </svg>
      </div>

      {/* Item analysis reference band */}
      <div
        className="rounded-xl border p-3"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div
          className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide mb-1.5 px-1"
          style={{ color: 'var(--muted)' }}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>
            Madde Güçlüğü (p<sub>j</sub>) ve Ayırt Edicilik (r<sub>jx</sub>) Referans Bandı
          </span>
        </div>
        <svg viewBox="0 0 720 116" className="w-full h-auto block" role="img" aria-label="Madde güçlüğü ve ayırt edicilik referans bandı">
          {/* p_j bar */}
          <text x={14} y={18} fontSize="10.8" fontWeight="700" fill="var(--ink)">
            p<tspan dy="2.5" fontSize="8.2">j</tspan><tspan dy="-2.5"> (Güçlük)</tspan>
          </text>
          {[
            { x: 108, w: 118, fill: 'var(--warn-soft)', stroke: 'var(--warn)', label: '0,00–0,20', sub: 'Çok zor' },
            { x: 226, w: 118, fill: 'var(--gold-soft)', stroke: 'var(--gold)', label: '0,21–0,40', sub: 'Zor' },
            { x: 344, w: 118, fill: 'var(--success-soft)', stroke: 'var(--success)', label: '0,41–0,60', sub: 'İdeal orta' },
            { x: 462, w: 118, fill: 'var(--gold-soft)', stroke: 'var(--gold)', label: '0,61–0,80', sub: 'Kolay' },
            { x: 580, w: 124, fill: 'var(--warn-soft)', stroke: 'var(--warn)', label: '0,81–1,00', sub: 'Çok kolay' },
          ].map((seg) => (
            <g key={seg.label}>
              <rect x={seg.x} y={6} width={seg.w} height={34} fill={seg.fill} stroke={seg.stroke} strokeWidth={1} />
              <text x={seg.x + seg.w / 2} y={20} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)">
                {seg.label}
              </text>
              <text x={seg.x + seg.w / 2} y={33} textAnchor="middle" fontSize="9.2" fill="var(--muted)">
                {seg.sub}
              </text>
            </g>
          ))}
          <text x={403} y={53} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--success)">
            ▲ p<tspan dy="2" fontSize="7.4">j</tspan><tspan dy="-2"> = 0,50 (maks. varyans: 0,25)</tspan>
          </text>

          {/* r_jx bar */}
          <text x={14} y={82} fontSize="10.8" fontWeight="700" fill="var(--ink)">
            r<tspan dy="2.5" fontSize="8.2">jx</tspan><tspan dy="-2.5"> (Ayırt)</tspan>
          </text>
          {[
            { x: 108, w: 148, fill: 'var(--warn-soft)', stroke: 'var(--warn)', label: '−1,00 … 0,00', sub: 'Ters · Çıkar' },
            { x: 256, w: 120, fill: 'var(--warn-soft)', stroke: 'var(--warn)', label: '0,00–0,19', sub: 'Zayıf · Çıkar' },
            { x: 376, w: 112, fill: 'var(--gold-soft)', stroke: 'var(--gold)', label: '0,20–0,29', sub: 'Düzeltmeli' },
            { x: 488, w: 104, fill: 'var(--accent-soft)', stroke: 'var(--accent)', label: '0,30–0,39', sub: 'İyi' },
            { x: 592, w: 112, fill: 'var(--success-soft)', stroke: 'var(--success)', label: '≥ 0,40', sub: 'Mükemmel' },
          ].map((seg) => (
            <g key={seg.label}>
              <rect x={seg.x} y={66} width={seg.w} height={36} fill={seg.fill} stroke={seg.stroke} strokeWidth={1} />
              <text x={seg.x + seg.w / 2} y={81} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)">
                {seg.label}
              </text>
              <text x={seg.x + seg.w / 2} y={95} textAnchor="middle" fontSize="9.2" fill="var(--muted)">
                {seg.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </VisualCard>
  );
};

/* ==================== ÜNİTE 6.1: PDR HİZMETLERİ + 4 SINIF YÖNETİMİ MODELİ ==================== */
const Visual61: React.FC = () => (
  <VisualCard
    icon={<HeartHandshake className="w-4 h-4" />}
    iconBg="var(--accent-soft)"
    iconColor="var(--accent)"
    borderAccent="var(--accent)"
    title="PDR Hizmetleri (Doğrudan & Dolaylı) ve Sınıf Yönetimi Modelleri"
    subtitle="Öğrenci odaklı rehberlik hizmet ağı ile Başar'ın (2005) dört çağdaş sınıf yönetimi modeli."
  >
    <div className="space-y-4">
      {/* Direct & Indirect PDR */}
      <div
        className="rounded-xl border p-3"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div
          className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1"
          style={{ color: 'var(--muted)' }}
        >
          A. Doğrudan ve Dolaylı PDR Hizmetleri
        </div>
        <svg viewBox="0 0 760 202" className="w-full h-auto block" role="img" aria-label="Doğrudan ve dolaylı PDR hizmetleri şeması">
          <defs>
            <marker id="arr-pdr-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--accent)" />
            </marker>
            <marker id="arr-pdr-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--gold)" />
            </marker>
          </defs>

          {/* Left: Direct Services */}
          <rect x={12} y={10} width={286} height={182} rx={12} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.3} />
          <rect x={18} y={16} width={274} height={26} rx={7} fill="var(--accent-soft)" />
          <text x={155} y={33} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
            Doğrudan Hizmetler (Yüz Yüze)
          </text>
          {[
            'Oryantasyon (Duruma alıştırma)',
            'Bireyi Tanıma ★ (Ön koşul)',
            'Bilgi Toplama ve Yayma',
            'Yöneltme ve Yerleştirme',
            'İzleme ve Değerlendirme',
            'Sevk (Refere) · RAM',
            'Psikolojik Danışma (Gizli · Gönüllü)',
          ].map((item, i) => (
            <g key={item}>
              <circle cx={28} cy={58 + i * 19} r={3} fill="var(--accent)" />
              <text x={38} y={62 + i * 19} fontSize="10.8" fontWeight={i === 1 ? '700' : '500'} fill="var(--ink-secondary)">
                {item}
              </text>
            </g>
          ))}

          {/* Center: Student */}
          <line x1={298} y1={101} x2={331} y2={101} stroke="var(--accent)" strokeWidth={1.8} markerEnd="url(#arr-pdr-l)" />
          <circle cx={380} cy={101} r={44} fill="var(--success-soft)" stroke="var(--success)" strokeWidth={2} />
          <text x={380} y={98} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">
            Öğrenci
          </text>
          <text x={380} y={114} textAnchor="middle" fontSize="9.8" fill="var(--muted)">
            Özerklik · Bütüncül
          </text>
          <line x1={462} y1={101} x2={429} y2={101} stroke="var(--gold)" strokeWidth={1.8} markerEnd="url(#arr-pdr-r)" />

          {/* Right: Indirect Services */}
          <rect x={462} y={10} width={286} height={182} rx={12} fill="var(--surface)" stroke="var(--gold)" strokeWidth={1.3} />
          <rect x={468} y={16} width={274} height={26} rx={7} fill="var(--gold-soft)" />
          <text x={605} y={33} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--gold)">
            Dolaylı Hizmetler (Sistem & Paydaş)
          </text>
          {[
            'Konsültasyon (Müşavirlik)',
            'Program Hazırlama & Geliştirme',
            'Çevre ve Veli İlişkileri',
            'Araştırma ve Geliştirme (Ar-Ge)',
            'Akran Temelli Uygulamalar',
          ].map((item, i) => (
            <g key={item}>
              <circle cx={480} cy={66 + i * 24} r={3} fill="var(--gold)" />
              <text x={490} y={70 + i * 24} fontSize="10.8" fontWeight={i === 0 ? '700' : '500'} fill="var(--ink-secondary)">
                {item}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* Classroom management models */}
      <div
        className="rounded-xl border p-3"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div
          className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1"
          style={{ color: 'var(--muted)' }}
        >
          B. 4 Sınıf Yönetimi Modeli (Başar, 2005)
        </div>
        <svg viewBox="0 0 760 132" className="w-full h-auto block" role="img" aria-label="Dört sınıf yönetimi modeli infografik şeması">
          {[
            {
              x: 12,
              title: '1. Tepkisel',
              en: 'Reactive',
              focus: 'Sonuç & Birey',
              timing: 'Davranış sonrası tepki',
              tip: 'Sık kullanım = zayıf yönetim',
              fill: 'var(--warn-soft)',
              stroke: 'var(--warn)',
            },
            {
              x: 200,
              title: '2. Önlemsel',
              en: 'Preventive',
              focus: 'Neden & Olay',
              timing: 'Davranış öncesi düzen',
              tip: 'Bütünselde öncelikli ★',
              fill: 'var(--success-soft)',
              stroke: 'var(--success)',
            },
            {
              x: 388,
              title: '3. Gelişimsel',
              en: 'Developmental',
              focus: 'Hazırbulunuşluk',
              timing: 'Yaş & evreye uygun kural',
              tip: 'PDR müfredatıyla uyumlu',
              fill: 'var(--gold-soft)',
              stroke: 'var(--gold)',
            },
            {
              x: 576,
              title: '4. Bütünsel',
              en: 'Integrated / Sistem',
              focus: 'Durumsal Sentez',
              timing: 'Önlemsel + gelişimsel ağırlık',
              tip: 'Okul–aile çevresi dâhil',
              fill: 'var(--accent-soft)',
              stroke: 'var(--accent)',
            },
          ].map((m) => (
            <g key={m.title}>
              <rect x={m.x} y={6} width={172} height={96} rx={10} fill={m.fill} stroke={m.stroke} strokeWidth={1.4} />
              <text x={m.x + 12} y={26} fontSize="12" fontWeight="700" fill="var(--ink)">
                {m.title}
              </text>
              <text x={m.x + 12} y={40} fontSize="9.6" fontWeight="600" fill={m.stroke}>
                {m.en}
              </text>
              <text x={m.x + 12} y={60} fontSize="10.4" fontWeight="600" fill="var(--ink-secondary)">
                Odak: {m.focus}
              </text>
              <text x={m.x + 12} y={76} fontSize="10" fill="var(--muted)">
                {m.timing}
              </text>
              <text x={m.x + 12} y={92} fontSize="9.6" fontWeight="600" fill={m.stroke}>
                {m.tip}
              </text>
            </g>
          ))}
          <text x={380} y={122} textAnchor="middle" fontSize="10" fill="var(--muted)">
            Not: Katı otoriteye dayalı Geleneksel model çağdaş öğrenci merkezli yaklaşımla çelişir; yöneltme (özerklik) esastır, yönlendirme değil.
          </text>
        </svg>
      </div>
    </div>
  </VisualCard>
);

/* ==================== ÜNİTE 6.2: PSİKOLOJİK DANIŞMA KURAMLARI 4 ANA EKOL ==================== */
const Visual62: React.FC = () => (
  <VisualCard
    icon={<Brain className="w-4 h-4" />}
    iconBg="var(--gold-soft)"
    iconColor="var(--gold)"
    borderAccent="var(--gold)"
    title="Psikolojik Danışma Kuramları: 4 Ana Ekol Haritası"
    subtitle="İnsan doğası, temel odak ve değişim mekanizmasına göre karşılaştırmalı kuram haritası."
  >
    <div
      className="rounded-xl border p-3"
      style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
    >
      <svg viewBox="0 0 760 302" className="w-full h-auto block" role="img" aria-label="Psikolojik danışma kuramları dört ana ekol haritası">
        {/* Axis labels */}
        <text x={380} y={16} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--muted)">
          ▲ DETERMINİST (Geçmiş / Çevre Etkisi Baskın)
        </text>
        <text x={380} y={294} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--muted)">
          ▼ ÖZGÜRLÜKÇÜ · BİLİŞSEL · İNSANCIL (Seçim & Anlam Baskın)
        </text>

        {/* Crosshair */}
        <line x1={380} y1={24} x2={380} y2={244} stroke="var(--border-strong)" strokeWidth={1.2} strokeDasharray="4 4" />
        <line x1={18} y1={134} x2={742} y2={134} stroke="var(--border-strong)" strokeWidth={1.2} strokeDasharray="4 4" />

        {/* Q1: Psikanalitik */}
        <g>
          <rect x={16} y={26} width={352} height={98} rx={12} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.4} />
          <rect x={16} y={26} width={6} height={98} rx={3} fill="var(--accent)" />
          <text x={32} y={48} fontSize="13" fontWeight="700" fill="var(--ink)">
            1. Psikanalitik Ekol
          </text>
          <text x={356} y={48} textAnchor="end" fontSize="10" fontWeight="600" fill="var(--accent)">
            Freud · Erikson · Jung
          </text>
          <text x={32} y={69} fontSize="10.6" fill="var(--ink-secondary)">
            <tspan fontWeight="700">Odak:</tspan> Bilinçdışı, ilk 6 yıl, id–ego–süperego
          </text>
          <text x={32} y={88} fontSize="10.6" fill="var(--ink-secondary)">
            <tspan fontWeight="700">Değişim:</tspan> Bilinçdışını bilince çıkarma · katarsis
          </text>
          <text x={32} y={108} fontSize="10" fill="var(--muted)">
            Teknik: Serbest çağrışım, rüya ve aktarım analizi
          </text>
        </g>

        {/* Q2: Davranışçı */}
        <g>
          <rect x={392} y={26} width={352} height={98} rx={12} fill="var(--surface)" stroke="var(--gold)" strokeWidth={1.4} />
          <rect x={392} y={26} width={6} height={98} rx={3} fill="var(--gold)" />
          <text x={408} y={48} fontSize="13" fontWeight="700" fill="var(--ink)">
            2. Davranışçı Ekol
          </text>
          <text x={732} y={48} textAnchor="end" fontSize="10" fontWeight="600" fill="var(--gold)">
            Skinner · Wolpe · Bandura
          </text>
          <text x={408} y={69} fontSize="10.6" fill="var(--ink-secondary)">
            <tspan fontWeight="700">Odak:</tspan> Gözlenebilir davranış ve koşullanma
          </text>
          <text x={408} y={88} fontSize="10.6" fill="var(--ink-secondary)">
            <tspan fontWeight="700">Değişim:</tspan> Pekiştirme, sönme, karşılıklı engelleme
          </text>
          <text x={408} y={108} fontSize="10" fill="var(--muted)">
            Teknik: Sistematik duyarsızlaştırma, sözleşme, atılganlık
          </text>
        </g>

        {/* Q3: Bilişsel */}
        <g>
          <rect x={16} y={144} width={352} height={98} rx={12} fill="var(--surface)" stroke="var(--success)" strokeWidth={1.4} />
          <rect x={16} y={144} width={6} height={98} rx={3} fill="var(--success)" />
          <text x={32} y={166} fontSize="13" fontWeight="700" fill="var(--ink)">
            3. Bilişsel Ekol (BDT / ADDT)
          </text>
          <text x={356} y={166} textAnchor="end" fontSize="10" fontWeight="600" fill="var(--success)">
            Beck · Ellis
          </text>
          <text x={32} y={187} fontSize="10.6" fill="var(--ink-secondary)">
            <tspan fontWeight="700">Odak:</tspan> Otomatik düşünceler · ABCDEF inançlar
          </text>
          <text x={32} y={206} fontSize="10.6" fill="var(--ink-secondary)">
            <tspan fontWeight="700">Değişim:</tspan> Kanıt testi (Beck) · Akılcı tartışma (Ellis)
          </text>
          <text x={32} y={226} fontSize="10" fill="var(--muted)">
            Teknik: Sokratik sorgulama, düşünce kaydı, ev ödevi
          </text>
        </g>

        {/* Q4: Hümanist / Varoluşçu & Gestalt */}
        <g>
          <rect x={392} y={144} width={352} height={98} rx={12} fill="var(--surface)" stroke="var(--warn)" strokeWidth={1.4} />
          <rect x={392} y={144} width={6} height={98} rx={3} fill="var(--warn)" />
          <text x={408} y={166} fontSize="13" fontWeight="700" fill="var(--ink)">
            4. Hümanist · Varoluşçu · Gestalt
          </text>
          <text x={732} y={166} textAnchor="end" fontSize="10" fontWeight="600" fill="var(--warn)">
            Rogers · Frankl · Perls
          </text>
          <text x={408} y={187} fontSize="10.6" fill="var(--ink-secondary)">
            <tspan fontWeight="700">Odak:</tspan> İlişki, anlam, şimdi-ve-burada farkındalık
          </text>
          <text x={408} y={206} fontSize="10.6" fill="var(--ink-secondary)">
            <tspan fontWeight="700">Değişim:</tspan> Koşulsuz kabul · empati · saydamlık
          </text>
          <text x={408} y={226} fontSize="10" fill="var(--muted)">
            Teknik: Duygu yansıtma, logoterapi, boş sandalye
          </text>
        </g>

        {/* Glasser bridge bar */}
        <rect x={16} y={252} width={728} height={27} rx={8} fill="var(--accent-soft)" stroke="var(--border)" strokeWidth={1} />
        <text x={380} y={270} textAnchor="middle" fontSize="10.4" fontWeight="600" fill="var(--ink)">
          Çağdaş Köprü — William Glasser (Gerçeklik Terapisi / Seçim Teorisi): 5 temel ihtiyaç + sorumluluk + WDEP döngüsü
        </text>
      </svg>
    </div>
  </VisualCard>
);

/* ==================== ÜNİTE 6.3: 4 DAİRE DİYAGRAMI + 6 ADIMLI BEP AKIŞI ==================== */
const FOUR_CIRCLES = [
  {
    cx: 95,
    title: 'Dışlama',
    en: 'Exclusion',
    note: 'Sistem dışında',
    stroke: 'var(--warn)',
    soft: 'var(--warn-soft)',
    innerRing: false,
    outside: true,
    mixed: false,
  },
  {
    cx: 285,
    title: 'Ayrıştırma',
    en: 'Segregation',
    note: 'Ayrı okul/sınıf',
    stroke: 'var(--gold)',
    soft: 'var(--gold-soft)',
    innerRing: false,
    outside: false,
    separateCircle: true,
    mixed: false,
  },
  {
    cx: 475,
    title: 'Kaynaştırma',
    en: 'Integration',
    note: 'Öğrenci ortama uyar',
    stroke: 'var(--accent)',
    soft: 'var(--accent-soft)',
    innerRing: true,
    outside: false,
    mixed: false,
  },
  {
    cx: 665,
    title: 'Kapsayıcı Eğitim',
    en: 'Inclusion',
    note: 'Ortam öğrenciye uyar',
    stroke: 'var(--success)',
    soft: 'var(--success-soft)',
    innerRing: false,
    outside: false,
    mixed: true,
  },
];

const BEP_STEPS = [
  { num: 1, title: 'RAM Raporu', sub: 'Kayıt & kontrol', ref: 'm. 7' },
  { num: 2, title: 'BEP Birimi', sub: 'Ekip kurulumu', ref: 'm. 22/4, 47' },
  { num: 3, title: 'Performans', sub: 'Güçlü & öncelik', ref: 'Gözlem' },
  { num: 4, title: 'Amaç Yazımı', sub: 'Yıllık & kısa', ref: 'm. 20' },
  { num: 5, title: 'Uyarlama', sub: 'Destek ≤%40', ref: 'm. 18, 23–25' },
  { num: 6, title: 'İzleme', sub: 'Güncelleme', ref: 'm. 22/5, 48' },
];

const Visual63: React.FC = () => (
  <VisualCard
    icon={<Layers className="w-4 h-4" />}
    iconBg="var(--success-soft)"
    iconColor="var(--success)"
    borderAccent="var(--success)"
    title="Kapsayıcı Eğitim 4 Daire Diyagramı ve 6 Adımlı BEP Süreci"
    subtitle="Dışlamadan kapsayıcılığa paradigma dönüşümü ve Özel Eğitim Hizmetleri Yönetmeliği (2018) akışı."
  >
    <div className="space-y-4">
      {/* 4 circles */}
      <div
        className="rounded-xl border p-3"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div
          className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1"
          style={{ color: 'var(--muted)' }}
        >
          A. Eğitimde 4 Paradigma (Dışlama → Kapsayıcılık)
        </div>
        <svg viewBox="0 0 760 184" className="w-full h-auto block" role="img" aria-label="Dışlama, ayrıştırma, kaynaştırma ve kapsayıcı eğitim dört daire diyagramı">
          <defs>
            <marker id="arr-63" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--muted)" />
            </marker>
          </defs>
          {FOUR_CIRCLES.map((c, idx) => (
            <g key={c.title}>
              <rect x={c.cx - 82} y={8} width={164} height={166} rx={12} fill="var(--surface)" stroke="var(--border)" strokeWidth={1.1} />
              {/* Main circle */}
              <circle
                cx={c.cx - (c.outside || c.separateCircle ? 12 : 0)}
                cy={72}
                r={c.outside || c.separateCircle ? 42 : 48}
                fill={c.soft}
                stroke={c.stroke}
                strokeWidth={1.6}
              />

              {/* Standard dots inside main circle */}
              {!c.mixed && (
                <>
                  <circle cx={c.cx - (c.outside || c.separateCircle ? 26 : 22)} cy={56} r={4.5} fill="var(--ink-secondary)" />
                  <circle cx={c.cx - (c.outside || c.separateCircle ? 4 : 2)} cy={46} r={4.5} fill="var(--ink-secondary)" />
                  <circle cx={c.cx - (c.outside || c.separateCircle ? 10 : -18)} cy={c.innerRing ? 58 : 68} r={4.5} fill="var(--ink-secondary)" />
                  <circle cx={c.cx - (c.outside || c.separateCircle ? 28 : 26)} cy={84} r={4.5} fill="var(--ink-secondary)" />
                  <circle cx={c.cx - (c.outside || c.separateCircle ? 2 : c.innerRing ? 14 : 0)} cy={c.innerRing ? 100 : 96} r={4.5} fill="var(--ink-secondary)" />
                </>
              )}

              {/* Exclusion: different dots outside */}
              {c.outside && (
                <>
                  <rect x={c.cx + 42} y={44} width={9} height={9} rx={2} fill="var(--warn)" />
                  <rect x={c.cx + 46} y={70} width={9} height={9} rx={2} fill="var(--warn)" />
                  <polygon points={`${c.cx + 44},96 ${c.cx + 49},106 ${c.cx + 39},106`} fill="var(--warn)" />
                </>
              )}

              {/* Segregation: separate small circle */}
              {c.separateCircle && (
                <>
                  <circle cx={c.cx + 48} cy={72} r={20} fill="var(--surface)" stroke="var(--gold)" strokeWidth={1.4} strokeDasharray="3 2" />
                  <rect x={c.cx + 39} y={62} width={8} height={8} rx={2} fill="var(--gold)" />
                  <rect x={c.cx + 50} y={74} width={8} height={8} rx={2} fill="var(--gold)" />
                  <polygon points={`${c.cx + 43},78 ${c.cx + 47},86 ${c.cx + 39},86`} fill="var(--gold)" />
                </>
              )}

              {/* Integration: inner ring inside main circle */}
              {c.innerRing && (
                <>
                  <circle cx={c.cx + 18} cy={88} r={19} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.3} strokeDasharray="3 2" />
                  <rect x={c.cx + 10} y={78} width={8} height={8} rx={2} fill="var(--accent)" />
                  <rect x={c.cx + 21} y={88} width={8} height={8} rx={2} fill="var(--accent)" />
                  <polygon points={`${c.cx + 14},93 ${c.cx + 18},101 ${c.cx + 10},101`} fill="var(--accent)" />
                </>
              )}

              {/* Inclusion: all mixed equally */}
              {c.mixed && (
                <>
                  <circle cx={c.cx - 22} cy={52} r={4.8} fill="var(--ink-secondary)" />
                  <rect x={c.cx + 2} y={40} width={9.5} height={9.5} rx={2} fill="var(--success)" />
                  <polygon points={`${c.cx + 24},62 ${c.cx + 29},72 ${c.cx + 19},72`} fill="var(--gold)" />
                  <circle cx={c.cx - 6} cy={70} r={4.8} fill="var(--ink-secondary)" />
                  <rect x={c.cx - 32} y={78} width={9.5} height={9.5} rx={2} fill="var(--accent)" />
                  <circle cx={c.cx + 12} cy={92} r={4.8} fill="var(--ink-secondary)" />
                  <polygon points={`${c.cx - 10},96 ${c.cx - 5},106 ${c.cx - 15},106`} fill="var(--warn)" />
                  <circle cx={c.cx + 28} cy={48} r={4.8} fill="var(--ink-secondary)" />
                </>
              )}

              <text x={c.cx} y={138} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">
                {c.title}
              </text>
              <text x={c.cx} y={152} textAnchor="middle" fontSize="9.5" fontWeight="600" fill={c.stroke}>
                {c.en}
              </text>
              <text x={c.cx} y={166} textAnchor="middle" fontSize="9.6" fill="var(--muted)">
                {c.note}
              </text>

              {idx < 3 && (
                <line
                  x1={c.cx + 83}
                  y1={72}
                  x2={c.cx + 106}
                  y2={72}
                  stroke="var(--muted)"
                  strokeWidth={1.6}
                  markerEnd="url(#arr-63)"
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {/* 6-step BEP flow */}
      <div
        className="rounded-xl border p-3"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div
          className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1"
          style={{ color: 'var(--muted)' }}
        >
          B. 6 Adımlı BEP Hazırlama ve Uygulama Akışı (R.G. 07/07/2018 – 30471)
        </div>
        <svg viewBox="0 0 760 112" className="w-full h-auto block" role="img" aria-label="Altı adımlı BEP hazırlama ve uygulama süreci">
          <defs>
            <marker id="arr-bep" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--success)" />
            </marker>
          </defs>
          {BEP_STEPS.map((st, idx) => {
            const bx = 10 + idx * 125;
            return (
              <g key={st.num}>
                <rect
                  x={bx}
                  y={10}
                  width={112}
                  height={92}
                  rx={10}
                  fill="var(--surface)"
                  stroke={idx === 4 ? 'var(--accent)' : 'var(--border-strong)'}
                  strokeWidth={1.3}
                />
                <circle
                  cx={bx + 22}
                  cy={29}
                  r={11}
                  fill={idx === 4 ? 'var(--accent)' : 'var(--success)'}
                />
                <text
                  x={bx + 22}
                  y={33}
                  textAnchor="middle"
                  fontSize="10.5"
                  fontWeight="700"
                  fill="var(--accent-ink)"
                >
                  {st.num}
                </text>
                <text x={bx + 12} y={56} fontSize="10.8" fontWeight="700" fill="var(--ink)">
                  {st.title}
                </text>
                <text x={bx + 12} y={72} fontSize="9.8" fill="var(--muted)">
                  {st.sub}
                </text>
                <text
                  x={bx + 12}
                  y={90}
                  fontSize="9.2"
                  fontWeight="700"
                  fill={idx === 4 ? 'var(--accent)' : 'var(--success)'}
                >
                  {st.ref}
                </text>
                {idx < 5 && (
                  <line
                    x1={bx + 112}
                    y1={56}
                    x2={bx + 124}
                    y2={56}
                    stroke="var(--success)"
                    strokeWidth={1.6}
                    markerEnd="url(#arr-bep)"
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  </VisualCard>
);

export function renderGroup56Visual(unitId: string): React.ReactNode | null {
  if (unitId === '5.1') return <Visual51 />;
  if (unitId === '5.2') return <Visual52 />;
  if (unitId === '6.1') return <Visual61 />;
  if (unitId === '6.2') return <Visual62 />;
  if (unitId === '6.3') return <Visual63 />;
  return null;
}
