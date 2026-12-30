import React, { useMemo, useState } from 'react';
import katex from 'katex';
import {
  BarChart3,
  Calculator,
  Clock,
  Compass,
  Grid2x2,
  HeartHandshake,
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
          <h3 className="font-editorial text-lg font-semibold leading-tight m-0" style={{ color: 'var(--ink)' }}>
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

/* ==================== ÜNİTE 6.1: DOYLE 6 ÖZELLİK + 3 YÖNETİM ANLAYIŞI ==================== */
const DOYLE_ITEMS = [
  { x: 16, y: 12, title: '1. Çok Boyutluluk', sub: 'Akademik + sosyal görev çeşitliliği', c: 'var(--accent)', bg: 'var(--accent-soft)' },
  { x: 264, y: 12, title: '2. Eş Zamanlılık', sub: 'Birçok olayın aynı anda akması', c: 'var(--gold)', bg: 'var(--gold-soft)' },
  { x: 512, y: 12, title: '3. Anındalık', sub: 'Saniyeler içinde karar gereksinimi', c: 'var(--warn)', bg: 'var(--warn-soft)' },
  { x: 16, y: 94, title: '4. Tahmin Edilemezlik', sub: 'Plan dışı kesintiler ve esneklik', c: 'var(--success)', bg: 'var(--success-soft)' },
  { x: 264, y: 94, title: '5. Açıklık (Aleni)', sub: 'Her tepkinin sınıfça gözlenmesi', c: 'var(--accent)', bg: 'var(--accent-soft)' },
  { x: 512, y: 94, title: '6. Ortak Geçmiş', sub: 'Biriken normların yılı etkilemesi', c: 'var(--gold)', bg: 'var(--gold-soft)' },
];

const Visual61: React.FC = () => (
  <VisualCard
    icon={<Grid2x2 className="w-4 h-4" />}
    iconBg="var(--accent-soft)"
    iconColor="var(--accent)"
    borderAccent="var(--accent)"
    title="Doyle'un Sınıfın 6 Yapısal Özelliği ve 3 Yönetim Anlayışı"
    subtitle="Sınıf ortamının çok katmanlı doğası ile dışsal kontrolden özerkliğe uzanan anlayış ekseni."
  >
    <div className="space-y-4">
      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: 'var(--muted)' }}>
          A. Walter Doyle (1986) — Sınıfın 6 Yapısal Özelliği
        </div>
        <svg viewBox="0 0 760 176" className="w-full h-auto block" role="img" aria-label="Walter Doyle sınıfın altı yapısal özelliği">
          {DOYLE_ITEMS.map((d) => (
            <g key={d.title}>
              <rect x={d.x} y={d.y} width={232} height={68} rx={10} fill="var(--surface)" stroke={d.c} strokeWidth={1.3} />
              <rect x={d.x} y={d.y} width={6} height={68} rx={3} fill={d.c} />
              <text x={d.x + 18} y={d.y + 27} fontSize="12" fontWeight="700" fill="var(--ink)">
                {d.title}
              </text>
              <text x={d.x + 18} y={d.y + 47} fontSize="10.4" fill="var(--muted)">
                {d.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: 'var(--muted)' }}>
          B. Sınıf Yönetimi Anlayışları Ekseni (Wolfgang & Glickman)
        </div>
        <svg viewBox="0 0 760 88" className="w-full h-auto block" role="img" aria-label="Müdahaleci, etkileşimci ve müdahalesiz sınıf yönetimi anlayışları">
          <defs>
            <marker id="arr-61-l" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--border-strong)" />
            </marker>
          </defs>
          {[
            { x: 16, title: 'Müdahaleci', sub: 'Yüksek dışsal kontrol · Canter / Skinner', bg: 'var(--warn-soft)', st: 'var(--warn)' },
            { x: 264, title: 'Etkileşimci', sub: 'Ortak sorumluluk · Dreikurs / Glasser', bg: 'var(--success-soft)', st: 'var(--success)' },
            { x: 512, title: 'Müdahalesiz', sub: 'Yüksek öğrenci özerkliği · Gordon / Rogers', bg: 'var(--gold-soft)', st: 'var(--gold)' },
          ].map((k) => (
            <g key={k.title}>
              <rect x={k.x} y={8} width={232} height={54} rx={10} fill={k.bg} stroke={k.st} strokeWidth={1.3} />
              <text x={k.x + 116} y={30} textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">
                {k.title}
              </text>
              <text x={k.x + 116} y={48} textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">
                {k.sub}
              </text>
            </g>
          ))}
          <line x1={32} y1={74} x2={728} y2={74} stroke="var(--border-strong)" strokeWidth={1.5} markerStart="url(#arr-61-l)" markerEnd="url(#arr-61-l)" />
          <text x={112} y={85} fontSize="9.4" fontWeight="600" fill="var(--muted)">Öğretmen kontrolü baskın</text>
          <text x={548} y={85} fontSize="9.4" fontWeight="600" fill="var(--muted)">Öğrenci özerkliği baskın</text>
        </svg>
      </div>
    </div>
  </VisualCard>
);

/* ==================== ÜNİTE 6.2: ZAMAN KATMANLARI + DİSİPLİN SPEKTRUMU ==================== */
const Visual62: React.FC = () => (
  <VisualCard
    icon={<Clock className="w-4 h-4" />}
    iconBg="var(--gold-soft)"
    iconColor="var(--gold)"
    borderAccent="var(--gold)"
    title="Sınıfta Zaman Katmanları ve Disiplin Modelleri Spektrumu"
    subtitle="Ders süresinden akademik öğrenme süresine daralan huni ile 10 disiplin modelinin kontrol dengesi."
  >
    <div className="space-y-4">
      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: 'var(--muted)' }}>
          A. 4 İç İçe Sınıf Zamanı Katmanı (Kayıp ve Ölü Zamanın Azaltılması Hedeflenir)
        </div>
        <svg viewBox="0 0 760 156" className="w-full h-auto block" role="img" aria-label="Sınıfta dört zaman katmanı">
          {[
            { x: 16, w: 728, h: 138, y: 8, label: '1. Ayrılan (Tahsis Edilen) Süre — Resmî programdaki toplam ders süresi (ör. 40 dk)', bg: 'var(--surface)', st: 'var(--border-strong)', ly: 28 },
            { x: 46, w: 668, h: 102, y: 38, label: '2. Öğretim Süresi — Yoklama, tören ve ölü zaman dışındaki net süre', bg: 'var(--gold-soft)', st: 'var(--gold)', ly: 58 },
            { x: 76, w: 608, h: 68, y: 66, label: '3. Etkin (Bağlı) Süre — Öğrencinin göreve aktif odaklandığı süre', bg: 'var(--accent-soft)', st: 'var(--accent)', ly: 86 },
            { x: 112, w: 536, h: 36, y: 92, label: '4. Akademik Öğrenme Süresi — Uygun güçlükte başarılı öğrenme', bg: 'var(--success-soft)', st: 'var(--success)', ly: 114 },
          ].map((b, i) => (
            <g key={b.label}>
              <rect x={b.x} y={b.y} width={b.w} height={b.h} rx={10} fill={b.bg} stroke={b.st} strokeWidth={1.3} />
              <text x={380} y={b.ly} textAnchor="middle" fontSize={i === 3 ? '11.2' : '10.6'} fontWeight={i === 3 ? '700' : '600'} fill="var(--ink)">
                {b.label}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: 'var(--muted)' }}>
          B. Disiplin Modelleri Haritası (Müdahaleci → Etkileşimci → İletişimsel)
        </div>
        <svg viewBox="0 0 760 98" className="w-full h-auto block" role="img" aria-label="On disiplin modelinin dağılım şeması">
          {[
            { x: 14, w: 214, title: 'Müdahaleci (Dış Kontrol)', items: 'Canter · Skinner · Jones', bg: 'var(--warn-soft)', st: 'var(--warn)' },
            { x: 244, w: 272, title: 'Etkileşimci (Ortak Sorumluluk)', items: 'Kounin · Dreikurs · Glasser · Curwin–Mendler · Redl', bg: 'var(--accent-soft)', st: 'var(--accent)' },
            { x: 532, w: 214, title: 'İletişimsel / Müdahalesiz', items: 'Gordon (EÖE) · Ginott', bg: 'var(--success-soft)', st: 'var(--success)' },
          ].map((g) => (
            <g key={g.title}>
              <rect x={g.x} y={10} width={g.w} height={74} rx={10} fill={g.bg} stroke={g.st} strokeWidth={1.3} />
              <text x={g.x + g.w / 2} y={35} textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ink)">
                {g.title}
              </text>
              <text x={g.x + g.w / 2} y={58} textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">
                {g.items}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  </VisualCard>
);

/* ==================== ÜNİTE 9.1: PDR HİZMET AĞI + HOLLAND RIASEC ==================== */
const Visual91: React.FC = () => (
  <VisualCard
    icon={<Compass className="w-4 h-4" />}
    iconBg="var(--accent-soft)"
    iconColor="var(--accent)"
    borderAccent="var(--accent)"
    title="Doğrudan & Dolaylı PDR Hizmet Ağı ve Holland (RIASEC) Tipolojisi"
    subtitle="Okul PDR hizmetlerinin öğrenci merkezli örgütlenmesi ve altıgen kariyer eşleştirme modeli."
  >
    <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
      <svg viewBox="0 0 760 220" className="w-full h-auto block" role="img" aria-label="PDR hizmet ağı ve Holland RIASEC altıgeni">
        {/* Left: Direct & Indirect PDR */}
        <rect x={12} y={12} width={220} height={196} rx={12} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.3} />
        <rect x={18} y={18} width={208} height={26} rx={7} fill="var(--accent-soft)" />
        <text x={122} y={35} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
          Doğrudan (7 Hizmet)
        </text>
        {[
          'Oryantasyon',
          'Bireyi Tanıma ★ Ön koşul',
          'Bilgi Toplama ve Yayma',
          'Yöneltme ve Yerleştirme',
          'İzleme ve Değerlendirme',
          'Sevk (Refere) · RAM',
          'Psikolojik Danışma',
        ].map((item, i) => (
          <text key={item} x={26} y={64 + i * 21} fontSize="10.4" fontWeight={i === 1 ? '700' : '500'} fill="var(--ink-secondary)">
            • {item}
          </text>
        ))}

        <rect x={246} y={12} width={212} height={196} rx={12} fill="var(--surface)" stroke="var(--gold)" strokeWidth={1.3} />
        <rect x={252} y={18} width={200} height={26} rx={7} fill="var(--gold-soft)" />
        <text x={352} y={35} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--gold)">
          Dolaylı (5 Hizmet)
        </text>
        {[
          'Müşavirlik (Konsültasyon)',
          'Program Hazırlama',
          'Çevre ve Veli İlişkileri',
          'Ar-Ge Çalışmaları',
          'Akran Temelli Destek',
        ].map((item, i) => (
          <text key={item} x={260} y={70 + i * 26} fontSize="10.4" fontWeight={i === 0 ? '700' : '500'} fill="var(--ink-secondary)">
            • {item}
          </text>
        ))}

        {/* Right: Holland RIASEC Hexagon */}
        <rect x={474} y={12} width={274} height={196} rx={12} fill="var(--surface)" stroke="var(--success)" strokeWidth={1.3} />
        <rect x={480} y={18} width={262} height={26} rx={7} fill="var(--success-soft)" />
        <text x={611} y={35} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--success)">
          Holland RIASEC Altıgeni
        </text>
        <polygon
          points="611,64 676,98 676,156 611,188 546,156 546,98"
          fill="var(--success-soft)"
          stroke="var(--success)"
          strokeWidth={1.6}
        />
        {[
          { x: 611, y: 58, code: 'R', name: 'Gerçekçi' },
          { x: 706, y: 98, code: 'I', name: 'Araştırmacı' },
          { x: 706, y: 158, code: 'A', name: 'Sanatçı' },
          { x: 611, y: 202, code: 'S', name: 'Sosyal' },
          { x: 514, y: 158, code: 'E', name: 'Girişimci' },
          { x: 514, y: 98, code: 'C', name: 'Geleneksel' },
        ].map((n) => (
          <g key={n.code}>
            <text x={n.x} y={n.y - 3} textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ink)">
              {n.code}
            </text>
            <text x={n.x} y={n.y + 8} textAnchor="middle" fontSize="8.8" fill="var(--muted)">
              {n.name}
            </text>
          </g>
        ))}
        <text x={611} y={129} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)">
          Birey–Çevre
        </text>
        <text x={611} y={142} textAnchor="middle" fontSize="9.2" fill="var(--muted)">
          Uyumu
        </text>
      </svg>
    </div>
  </VisualCard>
);

/* ==================== ÜNİTE 9.2: DÖKMEN EMPATİ + KAPSAYICI 4 DAİRE + 6 ADIM BEP ==================== */
const FOUR_CIRCLES = [
  { cx: 95, title: 'Dışlama', en: 'Exclusion', note: 'Sistem dışında', stroke: 'var(--warn)', soft: 'var(--warn-soft)', mode: 'out' },
  { cx: 285, title: 'Ayrıştırma', en: 'Segregation', note: 'Ayrı okul/sınıf', stroke: 'var(--gold)', soft: 'var(--gold-soft)', mode: 'sep' },
  { cx: 475, title: 'Kaynaştırma', en: 'Integration', note: 'Öğrenci ortama uyar', stroke: 'var(--accent)', soft: 'var(--accent-soft)', mode: 'int' },
  { cx: 665, title: 'Kapsayıcı Eğitim', en: 'Inclusion', note: 'Ortam öğrenciye uyar', stroke: 'var(--success)', soft: 'var(--success-soft)', mode: 'inc' },
] as const;

const BEP_STEPS = [
  { num: 1, title: 'Gözlem & Ö.U.', sub: 'Ön uyarlama', ref: 'Öğretmen' },
  { num: 2, title: 'RAM Tanılama', sub: 'Rapor/kayıt', ref: 'm. 7' },
  { num: 3, title: 'BEP Birimi', sub: 'Ekip kurulumu', ref: 'm. 22/4, 47' },
  { num: 4, title: 'Amaç Yazımı', sub: 'Yıllık & kısa', ref: 'm. 20' },
  { num: 5, title: 'Destek & Ölçme', sub: '≤%40 · ≤3 kişi', ref: 'm. 18, 23–25' },
  { num: 6, title: 'İzleme', sub: 'Disiplin & rev.', ref: 'm. 22/5, 48' },
];

const Visual92: React.FC = () => (
  <VisualCard
    icon={<HeartHandshake className="w-4 h-4" />}
    iconBg="var(--success-soft)"
    iconColor="var(--success)"
    borderAccent="var(--success)"
    title="Dökmen Empati Basamakları, Kapsayıcı 4 Daire ve 6 Adımlı BEP Akışı"
    subtitle="Sağlıklı iletişim düzeyinden kapsayıcı eğitim paradigmasına ve 2018 Özel Eğitim Yönetmeliği sürecine."
  >
    <div className="space-y-4">
      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: 'var(--muted)' }}>
          A. Üstün Dökmen Empati Basamakları (Düşükten Yükseğe)
        </div>
        <svg viewBox="0 0 760 66" className="w-full h-auto block" role="img" aria-label="Dökmen üç empati basamağı">
          {[
            { x: 16, title: '1. Onlar Basamağı', sub: 'Toplumsal kalıp / atasözü', bg: 'var(--warn-soft)', st: 'var(--warn)' },
            { x: 264, title: '2. Ben Basamağı', sub: 'Kendi yaşantısına çekme / öğüt', bg: 'var(--gold-soft)', st: 'var(--gold)' },
            { x: 512, title: '3. Sen Basamağı ★', sub: 'Karşısındakinin dünyasını yansıtma', bg: 'var(--success-soft)', st: 'var(--success)' },
          ].map((e) => (
            <g key={e.title}>
              <rect x={e.x} y={6} width={232} height={52} rx={10} fill={e.bg} stroke={e.st} strokeWidth={1.3} />
              <text x={e.x + 116} y={27} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">
                {e.title}
              </text>
              <text x={e.x + 116} y={45} textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">
                {e.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: 'var(--muted)' }}>
          B. Kapsayıcı Eğitim 4 Daire Diyagramı
        </div>
        <svg viewBox="0 0 760 176" className="w-full h-auto block" role="img" aria-label="Dışlama, ayrıştırma, kaynaştırma ve kapsayıcı eğitim dört daire diyagramı">
          <defs>
            <marker id="arr-92" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--muted)" />
            </marker>
          </defs>
          {FOUR_CIRCLES.map((c, idx) => (
            <g key={c.title}>
              <rect x={c.cx - 82} y={6} width={164} height={162} rx={12} fill="var(--surface)" stroke="var(--border)" strokeWidth={1.1} />
              <circle
                cx={c.cx - (c.mode === 'out' || c.mode === 'sep' ? 12 : 0)}
                cy={68}
                r={c.mode === 'out' || c.mode === 'sep' ? 40 : 46}
                fill={c.soft}
                stroke={c.stroke}
                strokeWidth={1.5}
              />
              {c.mode !== 'inc' && (
                <>
                  <circle cx={c.cx - 24} cy={52} r={4.2} fill="var(--ink-secondary)" />
                  <circle cx={c.cx - 4} cy={44} r={4.2} fill="var(--ink-secondary)" />
                  <circle cx={c.cx - 18} cy={68} r={4.2} fill="var(--ink-secondary)" />
                  <circle cx={c.cx - 26} cy={84} r={4.2} fill="var(--ink-secondary)" />
                  <circle cx={c.cx - (c.mode === 'int' ? 14 : 4)} cy={96} r={4.2} fill="var(--ink-secondary)" />
                </>
              )}
              {c.mode === 'out' && (
                <>
                  <rect x={c.cx + 42} y={42} width={9} height={9} rx={2} fill="var(--warn)" />
                  <rect x={c.cx + 46} y={68} width={9} height={9} rx={2} fill="var(--warn)" />
                  <polygon points={`${c.cx + 44},92 ${c.cx + 49},102 ${c.cx + 39},102`} fill="var(--warn)" />
                </>
              )}
              {c.mode === 'sep' && (
                <>
                  <circle cx={c.cx + 46} cy={68} r={19} fill="var(--surface)" stroke="var(--gold)" strokeWidth={1.3} strokeDasharray="3 2" />
                  <rect x={c.cx + 37} y={58} width={8} height={8} rx={2} fill="var(--gold)" />
                  <rect x={c.cx + 48} y={70} width={8} height={8} rx={2} fill="var(--gold)" />
                  <polygon points={`${c.cx + 41},74 ${c.cx + 45},82 ${c.cx + 37},82`} fill="var(--gold)" />
                </>
              )}
              {c.mode === 'int' && (
                <>
                  <circle cx={c.cx + 18} cy={82} r={18} fill="var(--surface)" stroke="var(--accent)" strokeWidth={1.3} strokeDasharray="3 2" />
                  <rect x={c.cx + 10} y={72} width={8} height={8} rx={2} fill="var(--accent)" />
                  <rect x={c.cx + 21} y={82} width={8} height={8} rx={2} fill="var(--accent)" />
                  <polygon points={`${c.cx + 14},86 ${c.cx + 18},94 ${c.cx + 10},94`} fill="var(--accent)" />
                </>
              )}
              {c.mode === 'inc' && (
                <>
                  <circle cx={c.cx - 20} cy={48} r={4.5} fill="var(--ink-secondary)" />
                  <rect x={c.cx + 2} y={38} width={9} height={9} rx={2} fill="var(--success)" />
                  <polygon points={`${c.cx + 24},58 ${c.cx + 29},68 ${c.cx + 19},68`} fill="var(--gold)" />
                  <circle cx={c.cx - 6} cy={68} r={4.5} fill="var(--ink-secondary)" />
                  <rect x={c.cx - 30} y={76} width={9} height={9} rx={2} fill="var(--accent)" />
                  <circle cx={c.cx + 12} cy={88} r={4.5} fill="var(--ink-secondary)" />
                  <polygon points={`${c.cx - 10},92 ${c.cx - 5},102 ${c.cx - 15},102`} fill="var(--warn)" />
                </>
              )}
              <text x={c.cx} y={134} textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ink)">{c.title}</text>
              <text x={c.cx} y={148} textAnchor="middle" fontSize="9.2" fontWeight="600" fill={c.stroke}>{c.en}</text>
              <text x={c.cx} y={161} textAnchor="middle" fontSize="9.3" fill="var(--muted)">{c.note}</text>
              {idx < 3 && (
                <line x1={c.cx + 83} y1={68} x2={c.cx + 106} y2={68} stroke="var(--muted)" strokeWidth={1.5} markerEnd="url(#arr-92)" />
              )}
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: 'var(--muted)' }}>
          C. 6 Adımlı BEP Süreci Akışı (2018 Özel Eğitim Hizmetleri Yönetmeliği)
        </div>
        <svg viewBox="0 0 760 100" className="w-full h-auto block" role="img" aria-label="Altı adımlı BEP süreci">
          <defs>
            <marker id="arr-bep92" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--success)" />
            </marker>
          </defs>
          {BEP_STEPS.map((st, idx) => {
            const bx = 10 + idx * 125;
            return (
              <g key={st.num}>
                <rect x={bx} y={8} width={112} height={84} rx={10} fill="var(--surface)" stroke={idx === 4 ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth={1.2} />
                <circle cx={bx + 21} cy={26} r={10.5} fill={idx === 4 ? 'var(--accent)' : 'var(--success)'} />
                <text x={bx + 21} y={30} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent-ink)">{st.num}</text>
                <text x={bx + 11} y={51} fontSize="10.4" fontWeight="700" fill="var(--ink)">{st.title}</text>
                <text x={bx + 11} y={66} fontSize="9.4" fill="var(--muted)">{st.sub}</text>
                <text x={bx + 11} y={82} fontSize="9" fontWeight="700" fill={idx === 4 ? 'var(--accent)' : 'var(--success)'}>{st.ref}</text>
                {idx < 5 && (
                  <line x1={bx + 112} y1={50} x2={bx + 124} y2={50} stroke="var(--success)" strokeWidth={1.5} markerEnd="url(#arr-bep92)" />
                )}
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  </VisualCard>
);

/* ==================== ÜNİTE 10.1: HEDEF TAHTASI + ÖLÇEK MERDİVENİ ==================== */
const TARGET_CASES = [
  { cx: 95, title: 'Düşük Güv. · Düşük Geç.', note: 'Tesadüfi hata', color: 'var(--warn)', soft: 'var(--warn-soft)', impossible: false, dots: [[-26, -20], [24, -18], [-16, 24], [26, 20], [-2, -32]] },
  { cx: 285, title: 'Yüksek Güv. · Düşük Geç.', note: 'Sabit/sistematik hata', color: 'var(--gold)', soft: 'var(--gold-soft)', impossible: false, dots: [[22, -26], [28, -20], [18, -19], [25, -29], [20, -24]] },
  { cx: 475, title: 'Düşük Güv. · Yüksek Geç.', note: 'Kuramsal olarak imkânsız', color: 'var(--muted)', soft: 'var(--bg-soft)', impossible: true, dots: [] },
  { cx: 665, title: 'Yüksek Güv. · Yüksek Geç.', note: 'İdeal ölçme aracı', color: 'var(--success)', soft: 'var(--success-soft)', impossible: false, dots: [[-4, -3], [5, -2], [-2, 5], [4, 4], [0, 0]] },
];

const SCALE_STEPS = [
  { x: 16, y: 92, h: 58, level: '1. Sınıflama', en: 'Nominal', rule: 'Kategori · 0 yok', stat: 'Frekans, mod', fill: 'var(--bg-soft)', stroke: 'var(--border-strong)', badge: 'var(--muted)' },
  { x: 202, y: 68, h: 82, level: '2. Sıralama', en: 'Ordinal', rule: 'Sıra · fark belirsiz', stat: 'Medyan, yüzdelik', fill: 'var(--gold-soft)', stroke: 'var(--gold)', badge: 'var(--gold)' },
  { x: 388, y: 44, h: 106, level: '3. Eşit Aralıklı', en: 'Interval', rule: 'Eşit fark · yapay 0', stat: 'Ort., SS, Pearson r', fill: 'var(--accent-soft)', stroke: 'var(--accent)', badge: 'var(--accent)' },
  { x: 574, y: 20, h: 130, level: '4. Oranlı', en: 'Ratio', rule: 'Gerçek 0 · oranlama', stat: 'Tüm işlemler', fill: 'var(--success-soft)', stroke: 'var(--success)', badge: 'var(--success)' },
];

const Visual101: React.FC = () => (
  <VisualCard
    icon={<Target className="w-4 h-4" />}
    iconBg="var(--accent-soft)"
    iconColor="var(--accent)"
    borderAccent="var(--accent)"
    title="Geçerlik–Güvenirlik Hedef Tahtası ve Ölçek Düzeyleri Merdiveni"
    subtitle="Güvenirlik tutarlılığı, geçerlik doğru hedefi vurmayı; ölçek düzeyi ise izin verilen istatistikleri belirler."
  >
    <div className="space-y-4">
      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-2 px-1" style={{ color: 'var(--muted)' }}>
          A. Geçerlik vs. Güvenirlik (4 Hedef Tahtası)
        </div>
        <svg viewBox="0 0 760 176" className="w-full h-auto block" role="img" aria-label="Geçerlik ve güvenirlik dört hedef tahtası">
          {TARGET_CASES.map((tc) => (
            <g key={tc.title}>
              <rect x={tc.cx - 82} y={8} width={164} height={158} rx={12} fill="var(--surface)" stroke={tc.impossible ? 'var(--border-strong)' : 'var(--border)'} strokeDasharray={tc.impossible ? '5 4' : undefined} strokeWidth={1.2} />
              <circle cx={tc.cx} cy={66} r={44} fill={tc.soft} stroke={tc.color} strokeWidth={1.3} opacity={tc.impossible ? 0.55 : 1} />
              <circle cx={tc.cx} cy={66} r={29} fill="var(--surface)" stroke={tc.color} strokeWidth={1.1} opacity={tc.impossible ? 0.55 : 1} />
              <circle cx={tc.cx} cy={66} r={14} fill={tc.soft} stroke={tc.color} strokeWidth={1.3} opacity={tc.impossible ? 0.55 : 1} />
              {tc.impossible ? (
                <text x={tc.cx} y={73} textAnchor="middle" fontSize="24" fontWeight="700" fill="var(--muted)">×</text>
              ) : (
                tc.dots.map(([dx, dy], idx) => (
                  <circle key={idx} cx={tc.cx + dx} cy={66 + dy} r={4.2} fill={tc.color} stroke="var(--surface)" strokeWidth={1.2} />
                ))
              )}
              <text x={tc.cx} y={134} textAnchor="middle" fontSize="11.4" fontWeight="700" fill="var(--ink)">{tc.title}</text>
              <text x={tc.cx} y={152} textAnchor="middle" fontSize="10" fill="var(--muted)">{tc.note}</text>
            </g>
          ))}
        </svg>
      </div>

      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wide mb-1.5 px-1" style={{ color: 'var(--muted)' }}>
          B. Ölçek Düzeyleri Merdiveni (Stevens)
        </div>
        <svg viewBox="0 0 760 162" className="w-full h-auto block" role="img" aria-label="Dört ölçek düzeyi merdiveni">
          <defs>
            <marker id="arr-scale101" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M0,1 L9,5 L0,9 Z" fill="var(--accent)" />
            </marker>
          </defs>
          <line x1="28" y1="72" x2="554" y2="14" stroke="var(--accent)" strokeWidth={1.5} strokeDasharray="4 4" markerEnd="url(#arr-scale101)" />
          <text x="148" y="34" fontSize="10.4" fontWeight="600" fill="var(--accent)">Her üst basamak alttakinin özelliklerini içerir</text>
          {SCALE_STEPS.map((s) => (
            <g key={s.level}>
              <rect x={s.x} y={s.y} width={170} height={s.h} rx={10} fill={s.fill} stroke={s.stroke} strokeWidth={1.4} />
              <text x={s.x + 12} y={s.y + 20} fontSize="12" fontWeight="700" fill="var(--ink)">{s.level}</text>
              <text x={s.x + 12} y={s.y + 34} fontSize="9.8" fontWeight="600" fill={s.badge}>{s.en}</text>
              <text x={s.x + 12} y={128} fontSize="10" fill="var(--ink-secondary)">{s.rule}</text>
              <text x={s.x + 12} y={142} fontSize="9.8" fontWeight="600" fill="var(--muted)">{s.stat}</text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  </VisualCard>
);

/* ==================== ÜNİTE 10.2: ETKİLEŞİMLİ z/T + ÇAN EĞRİSİ + MADDE BANDI ==================== */
const Visual102: React.FC = () => {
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

  const xToSvg = (val: number) => 360 + (val / 3.4) * 310;
  const pdf = (val: number) => Math.exp(-0.5 * val * val);
  const yBase = 164;
  const yAmp = 112;

  const { curvePath, shadedPath } = useMemo(() => {
    const pts: string[] = [];
    const shaded: string[] = [`M ${xToSvg(-3.4).toFixed(1)} ${yBase}`];
    for (let i = 0; i <= 120; i++) {
      const zv = -3.4 + (6.8 * i) / 120;
      const sx = xToSvg(zv);
      const sy = yBase - pdf(zv) * yAmp;
      pts.push(`${i === 0 ? 'M' : 'L'} ${sx.toFixed(1)} ${sy.toFixed(1)}`);
      if (zv <= zClamped) shaded.push(`L ${sx.toFixed(1)} ${sy.toFixed(1)}`);
    }
    const markerX = xToSvg(zClamped);
    const markerY = yBase - pdf(zClamped) * yAmp;
    shaded.push(`L ${markerX.toFixed(1)} ${markerY.toFixed(1)} L ${markerX.toFixed(1)} ${yBase} Z`);
    return { curvePath: pts.join(' '), shadedPath: shaded.join(' ') };
  }, [zClamped]);

  const mx = xToSvg(zClamped);
  const my = yBase - pdf(zClamped) * yAmp;

  return (
    <VisualCard
      icon={<Calculator className="w-4 h-4" />}
      iconBg="var(--accent-soft)"
      iconColor="var(--accent)"
      borderAccent="var(--accent)"
      title="Etkileşimli z / T Hesaplayıcı, Normal Dağılım ve Madde Analizi Bandı"
      subtitle="Hazır ders profillerini seçin veya kendi puanlarınızı girip çan eğrisindeki bağıl konumu görün."
      rightSlot={
        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'Deniz · Matematik', x: 70, m: 55, s: 10 },
            { label: 'Deniz · Tarih', x: 80, m: 85, s: 10 },
          ].map((pr) => {
            const active = rawX === pr.x && mean === pr.m && sd === pr.s;
            return (
              <button
                key={pr.label}
                type="button"
                onClick={() => {
                  setRawX(pr.x);
                  setMean(pr.m);
                  setSd(pr.s);
                }}
                className="px-2.5 py-1 rounded-lg border text-[11px] font-semibold cursor-pointer"
                style={{
                  backgroundColor: active ? 'var(--accent)' : 'var(--bg-soft)',
                  borderColor: active ? 'var(--accent)' : 'var(--border)',
                  color: active ? 'var(--accent-ink)' : 'var(--ink-secondary)',
                }}
              >
                {pr.label}
              </button>
            );
          })}
        </div>
      }
    >
      <div className="grid sm:grid-cols-3 gap-3 mb-3.5">
        {[
          { label: 'Ham Puan (X)', val: rawX, onChange: (v: number) => setRawX(v) },
          { label: 'Sınıf Ortalaması (X̄)', val: mean, onChange: (v: number) => setMean(v) },
          { label: 'Standart Sapma (S)', val: sd, onChange: (v: number) => setSd(Math.max(0.1, v)), min: 0.1, step: 0.5 },
        ].map((inp) => (
          <label key={inp.label} className="block">
            <span className="text-[11px] font-semibold block mb-1" style={{ color: 'var(--muted)' }}>
              {inp.label}
            </span>
            <input
              type="number"
              min={inp.min}
              step={inp.step}
              value={inp.val}
              onChange={(e) => inp.onChange(Number(e.target.value))}
              className="w-full h-9 px-3 rounded-lg border text-sm font-mono-code outline-none"
              style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
            />
          </label>
        ))}
      </div>

      <div
        className="rounded-xl border px-4 py-2.5 text-center overflow-x-auto mb-3.5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink)' }}
        dangerouslySetInnerHTML={{ __html: renderKatex(formulaLatex) }}
      />

      <div className="rounded-xl border p-3 mb-3.5" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="flex flex-wrap items-center justify-between gap-2 px-1 mb-1 text-[11px]" style={{ color: 'var(--muted)' }}>
          <span className="font-semibold uppercase tracking-wide">Normal Dağılım (%68 – %95 – %99,7)</span>
          <span className="font-mono-code">
            z = <strong style={{ color: 'var(--accent)' }}>{zStr}</strong> · T ={' '}
            <strong style={{ color: 'var(--ink)' }}>{tStr}</strong> · ~%{pctStr} altında
          </span>
        </div>
        <svg viewBox="0 0 720 206" className="w-full h-auto block" role="img" aria-label="Normal dağılım çan eğrisi ve canlı z T işaretçisi">
          <path d={shadedPath} fill="var(--accent-soft)" opacity={0.9} />
          <line x1={xToSvg(-1)} y1={yBase - 24} x2={xToSvg(1)} y2={yBase - 24} stroke="var(--border-strong)" strokeWidth={1} strokeDasharray="3 3" />
          <text x={xToSvg(0)} y={yBase - 29} textAnchor="middle" fontSize="9.8" fill="var(--muted)">
            ≈ %68 (−1σ … +1σ)
          </text>
          <path d={curvePath} fill="none" stroke="var(--ink-secondary)" strokeWidth={2} />
          <line x1={42} y1={yBase} x2={678} y2={yBase} stroke="var(--border-strong)" strokeWidth={1.3} />
          {[-3, -2, -1, 0, 1, 2, 3].map((st) => {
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
          <line x1={mx} y1={32} x2={mx} y2={yBase} stroke="var(--accent)" strokeWidth={2} strokeDasharray="4 3" />
          <circle cx={mx} cy={my} r={5.5} fill="var(--accent)" stroke="var(--surface)" strokeWidth={2} />
          <rect x={Math.max(46, Math.min(568, mx - 54))} y={8} width={108} height={22} rx={11} fill="var(--accent)" />
          <text x={Math.max(100, Math.min(622, mx))} y={23} textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-ink)">
            z={zStr} · T={tStr}
          </text>
        </svg>
      </div>

      <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wide mb-1.5 px-1" style={{ color: 'var(--muted)' }}>
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Madde Güçlüğü (p<sub>j</sub>) ve Ayırt Edicilik (r<sub>jx</sub>) Referans Bandı</span>
        </div>
        <svg viewBox="0 0 720 116" className="w-full h-auto block" role="img" aria-label="Madde güçlüğü ve ayırt edicilik referans bandı">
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
              <text x={seg.x + seg.w / 2} y={20} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)">{seg.label}</text>
              <text x={seg.x + seg.w / 2} y={33} textAnchor="middle" fontSize="9.2" fill="var(--muted)">{seg.sub}</text>
            </g>
          ))}
          <text x={403} y={53} textAnchor="middle" fontSize="9.2" fontWeight="700" fill="var(--success)">
            ▲ p<tspan dy="2" fontSize="7.4">j</tspan><tspan dy="-2"> = 0,50 (maks. varyans: 0,25)</tspan>
          </text>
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
              <text x={seg.x + seg.w / 2} y={81} textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)">{seg.label}</text>
              <text x={seg.x + seg.w / 2} y={95} textAnchor="middle" fontSize="9.2" fill="var(--muted)">{seg.sub}</text>
            </g>
          ))}
        </svg>
      </div>
    </VisualCard>
  );
};

export function renderGroupCVisual(unitId: string): React.ReactNode | null {
  if (unitId === '6.1') return <Visual61 />;
  if (unitId === '6.2') return <Visual62 />;
  if (unitId === '9.1') return <Visual91 />;
  if (unitId === '9.2') return <Visual92 />;
  if (unitId === '10.1') return <Visual101 />;
  if (unitId === '10.2') return <Visual102 />;
  return null;
}
