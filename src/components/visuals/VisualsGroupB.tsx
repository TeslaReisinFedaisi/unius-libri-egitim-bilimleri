import React, { useState } from 'react';
import { Brain, Compass, Grid2x2, Layers, Network, Workflow } from 'lucide-react';

/* ============================================================================
 * Shared minimalist flat card wrapper (100% Light / Sepia / Dark safe)
 * ============================================================================ */
const Card: React.FC<{
  icon: React.ReactNode;
  tone?: 'accent' | 'gold' | 'success' | 'warn';
  title: string;
  subtitle: string;
  children: React.ReactNode;
}> = ({ icon, tone = 'accent', title, subtitle, children }) => {
  const c =
    tone === 'gold'
      ? { fg: 'var(--gold)', soft: 'var(--gold-soft)' }
      : tone === 'success'
        ? { fg: 'var(--success)', soft: 'var(--success-soft)' }
        : tone === 'warn'
          ? { fg: 'var(--warn)', soft: 'var(--warn-soft)' }
          : { fg: 'var(--accent)', soft: 'var(--accent-soft)' };

  return (
    <section
      className="my-7 rounded-2xl border p-5 sm:p-6 no-print"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
    >
      <div className="flex items-start gap-2.5 mb-4">
        <span
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
          style={{ backgroundColor: c.soft, color: c.fg }}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <h3 className="font-editorial text-lg font-semibold leading-snug m-0" style={{ color: 'var(--ink)' }}>
            {title}
          </h3>
          <p className="text-[12px] leading-snug m-0 mt-0.5" style={{ color: 'var(--muted)' }}>
            {subtitle}
          </p>
        </div>
      </div>
      {children}
    </section>
  );
};

/* ============================================================================
 * ÜNİTE 5.1: Öğrenme-Öğretme Kuramları Mimarisi + 8 Düşünme Becerisi
 * ============================================================================ */
const Unit51Visual: React.FC = () => {
  const clusters = [
    {
      title: 'Zaman & Ustalık',
      color: 'var(--accent)',
      soft: 'var(--accent-soft)',
      items: ['Carroll (Okulda Öğr.)', 'Bloom Tam Öğrenme', 'Skinner (KEBAP)', 'Keller Planı'],
    },
    {
      title: 'Yapılandırmacı',
      color: 'var(--success)',
      soft: 'var(--success-soft)',
      items: ['5E / 7E Döngüsü', 'PBL (Proje Tabanlı)', 'Ters Yüz (F-L-I-P)', 'İşbirlikli (5 İlke)'],
    },
    {
      title: 'Farklılaştırma',
      color: 'var(--gold)',
      soft: 'var(--gold-soft)',
      items: ['Nunley (C–B–A)', 'Tomlinson (4 Unsur)', 'Gardner (8 Zekâ)', 'Bireysel Hız'],
    },
    {
      title: 'Bütünsel & Yaşam Boyu',
      color: 'var(--warn)',
      soft: 'var(--warn-soft)',
      items: ['Kuantum Öğrenme', 'Beyin Temelli (Caine)', 'Aktif Öğrenme', 'Yaşam Boyu Öğr.'],
    },
  ];
  const skills = [
    'Eleştirel',
    'Yaratıcı',
    'Yansıtıcı',
    'Analitik',
    'Iraksak / Yakınsak',
    'Empatik',
    'Küresel',
    'Üstbiliş',
  ];

  return (
    <Card
      icon={<Compass className="w-4 h-4" />}
      tone="accent"
      title="Çağdaş Öğrenme-Öğretme Kuramları ve 8 Düşünme Becerisi"
      subtitle="Öğretim ilkeleri üzerinde yükselen 4 kuram kümesi ve üst düzey düşünme şemsiyesi."
    >
      <svg viewBox="0 0 760 194" className="w-full h-auto block" role="img" aria-label="4 Öğrenme-Öğretme Kuram Kümesi">
        {clusters.map((cl, i) => {
          const x = 6 + i * 189;
          return (
            <g key={cl.title}>
              <rect
                x={x}
                y={8}
                width={178}
                height={146}
                rx={12}
                fill="var(--bg-soft)"
                stroke={cl.color}
                strokeOpacity="0.55"
                strokeWidth="1.4"
              />
              <rect x={x} y={8} width={178} height={32} rx={12} fill={cl.soft} />
              <text x={x + 89} y={29} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">
                {cl.title}
              </text>
              {cl.items.map((it, j) => (
                <g key={it}>
                  <rect x={x + 12} y={50 + j * 24} width={154} height={19} rx={6} fill="var(--surface)" stroke="var(--border)" strokeWidth="0.9" />
                  <text x={x + 89} y={63 + j * 24} textAnchor="middle" fontSize="10" fontWeight="600" fill="var(--ink-secondary)">
                    {it}
                  </text>
                </g>
              ))}
            </g>
          );
        })}
        {/* Foundation bar */}
        <rect x="6" y="164" width="748" height="24" rx="8" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1" />
        <text x="380" y="180" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-secondary)">
          Zemin: 14 Öğretim İlkesi (Hedefe Görelik · Öğrenciye Görelik · Somuttan Soyuta · Etkin Katılım · Hayatilik · Açıklık…)
        </text>
      </svg>

      <div className="mt-3.5 pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
        <div className="text-[10.5px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>
          8 Üst Düzey Düşünme Becerisi
        </div>
        <div className="flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <span
              key={s}
              className="text-[11px] font-medium px-2.5 py-1 rounded-full border"
              style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
            >
              {s}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
};

/* ============================================================================
 * ÜNİTE 5.2: Öğretim Stratejileri Spektrumu + Gagné 9 Durum 3 Fazlı Akışı
 * ============================================================================ */
const Unit52Visual: React.FC = () => (
  <Card
    icon={<Workflow className="w-4 h-4" />}
    tone="success"
    title="Öğretim Stratejileri Spektrumu ve Gagné’nin 9 Öğretim Durumu"
    subtitle="Makro strateji rol dengesi (üstte) ve tek derslik 3 fazlı bilişsel akış (altta)."
  >
    <svg viewBox="0 0 760 118" className="w-full h-auto block mb-4" role="img" aria-label="Sunuş, Buluş ve Araştırma-İnceleme Spektrumu">
      <text x="10" y="16" fontSize="10.5" fontWeight="700" fill="var(--accent)">← Öğretmen Kontrolü</text>
      <text x="750" y="16" textAnchor="end" fontSize="10.5" fontWeight="700" fill="var(--success)">Öğrenci Özerkliği →</text>
      <rect x="10" y="24" width="240" height="10" rx="5" fill="var(--accent)" fillOpacity="0.82" />
      <rect x="260" y="24" width="240" height="10" rx="5" fill="var(--gold)" fillOpacity="0.85" />
      <rect x="510" y="24" width="240" height="10" rx="5" fill="var(--success)" fillOpacity="0.85" />

      {[
        { x: 10, t: 'Sunuş (Ausubel)', l: 'Tümdengelim · Ön düzenleyici', r: 'Bilgi · Kavrama', c: 'var(--accent)', s: 'var(--accent-soft)' },
        { x: 260, t: 'Buluş (Bruner)', l: 'Tümevarım · Örnek / Zıt örnek', r: 'Kavrama · Uygulama · Analiz', c: 'var(--gold)', s: 'var(--gold-soft)' },
        { x: 510, t: 'Araştırma–İnceleme (Dewey)', l: 'Bilimsel döngü (5 adım)', r: 'Uygulama · Değerlendirme · Yaratma', c: 'var(--success)', s: 'var(--success-soft)' },
      ].map((st) => (
        <g key={st.t}>
          <rect x={st.x} y={42} width="240" height="68" rx="10" fill={st.s} stroke={st.c} strokeOpacity="0.5" strokeWidth="1.2" />
          <text x={st.x + 12} y={62} fontSize="11.5" fontWeight="700" fill="var(--ink)">{st.t}</text>
          <text x={st.x + 12} y={80} fontSize="10" fill="var(--ink-secondary)">{st.l}</text>
          <text x={st.x + 12} y={96} fontSize="9.8" fontWeight="600" fill={st.c}>{st.r}</text>
        </g>
      ))}
    </svg>

    <div className="pt-3.5 border-t grid sm:grid-cols-3 gap-2.5" style={{ borderColor: 'var(--border)' }}>
      {[
        { title: 'Faz 1 · Hazırlık (1–3)', fg: 'var(--accent)', soft: 'var(--accent-soft)', items: ['1. Dikkat çekme', '2. Hedeften haberdar etme', '3. Ön bilgileri hatırlatma'] },
        { title: 'Faz 2 · Edinme & Perf. (4–7)', fg: 'var(--gold)', soft: 'var(--gold-soft)', items: ['4. İçeriği sunma', '5. Öğrenme rehberliği', '6. Performansı çıkarma', '7. Dönüt (puanlanmaz)'] },
        { title: 'Faz 3 · Aktarım (8–9)', fg: 'var(--success)', soft: 'var(--success-soft)', items: ['8. Değerlendirme (ipuçsuz)', '9. Kalıcılık ve transfer'] },
      ].map((ph) => (
        <div key={ph.title} className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
          <div className="text-[11px] font-bold mb-2" style={{ color: ph.fg }}>{ph.title}</div>
          <div className="space-y-1">
            {ph.items.map((it) => (
              <div key={it} className="text-[11px] px-2 py-1 rounded-lg border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
                {it}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </Card>
);

/* ============================================================================
 * ÜNİTE 8.1: Edimsel 2×2 Matris + Pekiştirme Tarifeleri Direnç Grafiği
 * ============================================================================ */
const Unit81Visual: React.FC = () => (
  <Card
    icon={<Grid2x2 className="w-4 h-4" />}
    tone="gold"
    title="Edimsel 2×2 Matris ve Pekiştirme Tarifeleri Direnci"
    subtitle="Uyaran yönüne göre pekiştirme–ceza ayrımı ve tarifelere göre tepki/sönme direnci."
  >
    <div className="grid md:grid-cols-12 gap-4 items-center">
      {/* 2x2 Matrix */}
      <div className="md:col-span-6">
        <svg viewBox="0 0 360 198" className="w-full h-auto block" role="img" aria-label="Edimsel Koşullanma 2x2 Matrisi">
          <text x="128" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--success)">DAVRANIŞ ARTAR</text>
          <text x="278" y="18" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--warn)">DAVRANIŞ AZALIR</text>
          <text x="16" y="72" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)" transform="rotate(-90 16 72)">EKLENİR</text>
          <text x="16" y="152" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)" transform="rotate(-90 16 152)">ÇIKARILIR</text>

          <rect x="50" y="28" width="150" height="74" rx="10" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.3" />
          <text x="125" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">Olumlu Pekiştirme</text>
          <text x="125" y="75" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">İstenen uyaran eklenir</text>

          <rect x="206" y="28" width="150" height="74" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.3" />
          <text x="281" y="57" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">I. Tip Ceza</text>
          <text x="281" y="75" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">İtici uyaran eklenir</text>

          <rect x="50" y="108" width="150" height="74" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.3" />
          <text x="125" y="137" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">Olumsuz Pekiştirme</text>
          <text x="125" y="155" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">İtici uyaran çıkarılır</text>

          <rect x="206" y="108" width="150" height="74" rx="10" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.3" />
          <text x="281" y="137" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">II. Tip Ceza</text>
          <text x="281" y="155" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">İstenen uyaran çıkarılır</text>
        </svg>
      </div>

      {/* Schedule Resistance Bars */}
      <div className="md:col-span-6 md:border-l md:pl-4" style={{ borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-semibold uppercase tracking-wider mb-2.5" style={{ color: 'var(--muted)' }}>
          Sönmeye Direnç Sıralaması (Yüksek → Düşük)
        </div>
        {[
          { k: 'VR · Değişken Oranlı', w: 96, c: 'var(--accent)', note: 'En yüksek hız & direnç' },
          { k: 'FR · Sabit Oranlı', w: 78, c: 'var(--gold)', note: 'Ödül sonrası kısa mola' },
          { k: 'VI · Değişken Aralıklı', w: 66, c: 'var(--success)', note: 'Düzenli orta tempo' },
          { k: 'FI · Sabit Aralıklı', w: 46, c: 'var(--warn)', note: 'Deniz tarağı eğrisi' },
          { k: 'Sürekli Pekiştirme', w: 22, c: 'var(--muted)', note: 'Hızlı öğrenme, hızlı sönme' },
        ].map((b) => (
          <div key={b.k} className="mb-2">
            <div className="flex justify-between text-[11px] mb-0.5">
              <span className="font-semibold" style={{ color: 'var(--ink)' }}>{b.k}</span>
              <span style={{ color: 'var(--muted)' }}>{b.note}</span>
            </div>
            <div className="h-2.5 rounded-full" style={{ backgroundColor: 'var(--bg-soft)' }}>
              <div className="h-full rounded-full" style={{ width: `${b.w}%`, backgroundColor: b.c }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  </Card>
);

/* ============================================================================
 * ÜNİTE 8.2: Bilgiyi İşleme & Bilişsel Yük + Gestalt 6 Algı Yasası Mini SVG
 * ============================================================================ */
const Unit82Visual: React.FC = () => (
  <Card
    icon={<Brain className="w-4 h-4" />}
    tone="accent"
    title="Bilgiyi İşleme, Bilişsel Yük ve Gestalt İlkeleri"
    subtitle="Bellek depoları arası akış (üstte) ve zihnin 6 temel algısal örgütleme yasası (altta)."
  >
    <svg viewBox="0 0 760 128" className="w-full h-auto block mb-4" role="img" aria-label="Bilgiyi İşleme ve Bilişsel Yük Mimarisi">
      <rect x="8" y="16" width="160" height="82" rx="12" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.4" />
      <text x="88" y="42" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">Duyusal Kayıt</text>
      <text x="88" y="60" textAnchor="middle" fontSize="9.8" fill="var(--muted)">0,5–3 sn · Çok geniş</text>
      <text x="88" y="79" textAnchor="middle" fontSize="9.5" fontWeight="600" fill="var(--accent)">Dikkat & Seçici Algı</text>

      <path d="M 172 57 L 204 57 M 199 52 L 204 57 L 199 62" stroke="var(--accent)" strokeWidth="1.8" fill="none" />

      <rect x="208" y="8" width="320" height="98" rx="12" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.6" />
      <text x="368" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">Çalışma Belleği (4±1 öbek · 20–30 sn)</text>
      {[
        { x: 222, lbl: 'Asıl Yük', sub: 'Öğe etkileşimi', c: 'var(--accent)' },
        { x: 320, lbl: 'Dışsal Yük', sub: 'Hatalı tasarım', c: 'var(--warn)' },
        { x: 418, lbl: 'Etkili Yük', sub: 'Şema inşası', c: 'var(--success)' },
      ].map((ld) => (
        <g key={ld.lbl}>
          <rect x={ld.x} y={42} width={92} height={46} rx={8} fill="var(--surface)" stroke={ld.c} strokeWidth="1.3" />
          <text x={ld.x + 46} y={62} textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ink)">{ld.lbl}</text>
          <text x={ld.x + 46} y={77} textAnchor="middle" fontSize="9" fill="var(--muted)">{ld.sub}</text>
        </g>
      ))}

      <path d="M 532 50 L 566 50 M 561 45 L 566 50 L 561 55" stroke="var(--success)" strokeWidth="1.8" fill="none" />
      <path d="M 566 68 L 532 68 M 537 63 L 532 68 L 537 73" stroke="var(--gold)" strokeWidth="1.6" fill="none" />
      <text x="549" y="42" textAnchor="middle" fontSize="8.8" fill="var(--success)">Kodlama</text>
      <text x="549" y="84" textAnchor="middle" fontSize="8.8" fill="var(--gold)">Geri Getirme</text>

      <rect x="570" y="16" width="182" height="82" rx="12" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.4" />
      <text x="661" y="40" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">Uzun Süreli Bellek</text>
      <text x="661" y="58" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">Anısal · Anlamsal</text>
      <text x="661" y="74" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">İşlemsel · Kalıcı</text>
    </svg>

    <div className="pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="text-[10.5px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>
        Gestalt 6 Algısal Örgütleme Yasası
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
        {[
          { t: 'Şekil–Zemin', svg: <svg viewBox="0 0 60 36" className="w-full h-auto"><rect x="4" y="4" width="52" height="28" rx="4" fill="var(--border)" /><circle cx="30" cy="18" r="9" fill="var(--accent)" /></svg> },
          { t: 'Yakınlık', svg: <svg viewBox="0 0 60 36" className="w-full h-auto">{[10,18,40,48].map((x)=><circle key={x} cx={x} cy="18" r="3.5" fill="var(--gold)" />)}</svg> },
          { t: 'Benzerlik', svg: <svg viewBox="0 0 60 36" className="w-full h-auto">{[12,24,36,48].map((x,i)=><circle key={x} cx={x} cy="18" r="4" fill={i%2===0?'var(--success)':'var(--muted)'} />)}</svg> },
          { t: 'Tamamlama', svg: <svg viewBox="0 0 60 36" className="w-full h-auto"><circle cx="30" cy="18" r="11" fill="none" stroke="var(--accent)" strokeWidth="2.4" strokeDasharray="8 5" /></svg> },
          { t: 'Süreklilik', svg: <svg viewBox="0 0 60 36" className="w-full h-auto"><path d="M 8 28 Q 30 6 52 28" fill="none" stroke="var(--success)" strokeWidth="2.2" /><line x1="8" y1="18" x2="52" y2="18" stroke="var(--gold)" strokeWidth="1.8" strokeDasharray="4 3" /></svg> },
          { t: 'Prägnanz', svg: <svg viewBox="0 0 60 36" className="w-full h-auto"><rect x="12" y="8" width="22" height="20" rx="2" fill="none" stroke="var(--ink)" strokeWidth="1.8" /><circle cx="36" cy="18" r="10" fill="none" stroke="var(--accent)" strokeWidth="1.8" /></svg> },
        ].map((g) => (
          <div key={g.t} className="rounded-lg border p-2 text-center" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            {g.svg}
            <div className="text-[10px] font-semibold mt-1" style={{ color: 'var(--ink-secondary)' }}>{g.t}</div>
          </div>
        ))}
      </div>
    </div>
  </Card>
);

/* ============================================================================
 * ÜNİTE 11.1: Etkileşimli Yenilenmiş Bloom (6×4) + 4 Program Öğesi Ağı
 * ============================================================================ */
const BLOOM_DATA = [
  { s: 1, name: 'Hatırlama', old: 'Bilgi', verbs: 'Tanımlar, listeler, sıralar', ex: '“Grafik türlerinin adlarını listeler.”', c: 'var(--muted)' },
  { s: 2, name: 'Anlama', old: 'Kavrama', verbs: 'Açıklar, özetler, yorumlar', ex: '“Sütun grafiğindeki ana eğilimi açıklar.”', c: 'var(--ink-secondary)' },
  { s: 3, name: 'Uygulama', old: 'Uygulama', verbs: 'Uygular, çözer, çizer, hesaplar', ex: '“Ham veriden ölçekli sütun grafiği çizer.”', c: 'var(--success)' },
  { s: 4, name: 'Çözümleme', old: 'Analiz', verbs: 'Ayrıştırır, karşılaştırır', ex: '“Yanlı grafikteki ölçek hatalarını ayrıştırır.”', c: 'var(--gold)' },
  { s: 5, name: 'Değerlendirme', old: 'Sentez (yer değişti)', verbs: 'Eleştirir, savunur, karar verir', ex: '“İki grafiği doğruluk ölçütleriyle seçer.”', c: 'var(--warn)' },
  { s: 6, name: 'Yaratma', old: 'Değerlendirme (yer değişti)', verbs: 'Tasarlar, üretir, kurgular', ex: '“Özgün etkileşimli veri sunumu tasarlar.”', c: 'var(--accent)' },
];

const Unit111Visual: React.FC = () => {
  const [step, setStep] = useState(4);
  const active = BLOOM_DATA[step - 1];

  return (
    <Card
      icon={<Layers className="w-4 h-4" />}
      tone="gold"
      title="Yenilenmiş Bloom Taksonomisi (2001) ve 4 Program Öğesi"
      subtitle="Basamağa tıklayarak 1956–2001 değişimini ve eylem fiillerini görün."
    >
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-3">
        {BLOOM_DATA.map((b) => {
          const sel = b.s === step;
          return (
            <button
              key={b.s}
              type="button"
              onClick={() => setStep(b.s)}
              className="rounded-xl border px-2.5 py-2 text-left cursor-pointer transition-colors"
              style={{
                backgroundColor: sel ? b.c : 'var(--bg-soft)',
                borderColor: sel ? b.c : 'var(--border)',
                color: sel ? 'var(--surface)' : 'var(--ink)',
              }}
            >
              <div className="font-mono-code text-[10px] opacity-85">Basamak {b.s}</div>
              <div className="font-semibold text-[12px] leading-tight mt-0.5">{b.name}</div>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border p-3.5 mb-4 space-y-1" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="flex flex-wrap items-baseline gap-2">
          <strong className="font-editorial text-lg" style={{ color: 'var(--ink)' }}>{active.s}. {active.name}</strong>
          <span className="text-[10.5px] px-2 py-0.5 rounded-full border" style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--muted)' }}>
            1956: {active.old}
          </span>
        </div>
        <div className="text-[12.5px]" style={{ color: 'var(--ink-secondary)' }}><strong>Fiiller:</strong> {active.verbs} · <em>{active.ex}</em></div>
        <div className="text-[11px]" style={{ color: 'var(--gold)' }}>
          <strong>4 Bilgi Boyutu:</strong> Olgusal · Kavramsal · İşlemsel · Biliş Üstü
        </div>
      </div>

      {/* 4 Program Elements Interaction SVG */}
      <svg viewBox="0 0 760 88" className="w-full h-auto block" role="img" aria-label="4 Program Öğesi Etkileşim Ağı">
        {[
          { x: 12, t: '1. Hedef', s: 'Niçin? (Belirleyici)', c: 'var(--accent)', bg: 'var(--accent-soft)' },
          { x: 202, t: '2. İçerik', s: 'Ne? (Araç)', c: 'var(--gold)', bg: 'var(--gold-soft)' },
          { x: 392, t: '3. Eğitim Durumları', s: 'Nasıl? (PİDE)', c: 'var(--success)', bg: 'var(--success-soft)' },
          { x: 582, t: '4. Değerlendirme', s: 'Ne kadar? (Dönüt)', c: 'var(--warn)', bg: 'var(--warn-soft)' },
        ].map((el, i) => (
          <g key={el.t}>
            <rect x={el.x} y={12} width={166} height={54} rx={10} fill={el.bg} stroke={el.c} strokeWidth="1.4" />
            <text x={el.x + 83} y={36} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">{el.t}</text>
            <text x={el.x + 83} y={53} textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">{el.s}</text>
            {i < 3 && <path d={`M ${el.x + 169} 39 L ${el.x + 187} 39 M ${el.x + 182} 34 L ${el.x + 187} 39 L ${el.x + 182} 44`} stroke="var(--border-strong)" strokeWidth="1.6" fill="none" />}
          </g>
        ))}
        <path d="M 665 66 L 665 80 L 95 80 L 95 66" stroke="var(--accent)" strokeWidth="1.2" strokeDasharray="4 3" fill="none" />
        <text x="380" y="77" textAnchor="middle" fontSize="9" fill="var(--muted)">Sürekli Karşılıklı Geri Besleme</text>
      </svg>
    </Card>
  );
};

/* ============================================================================
 * ÜNİTE 11.2: 3 Tasarım Ailesi (12 Alt Model) + 6 İçerik Düzenleme Mini SVG
 * ============================================================================ */
const Unit112Visual: React.FC = () => (
  <Card
    icon={<Network className="w-4 h-4" />}
    tone="warn"
    title="Program Tasarım Aileleri (12 Alt Model) ve İçerik Düzenleme"
    subtitle="Konu, öğrenen ve sorun merkezli alt modeller ile başlıca içerik örüntüleri."
  >
    <div className="grid sm:grid-cols-3 gap-2.5 mb-4">
      {[
        { title: 'Konu Merkezli (5)', fg: 'var(--accent)', soft: 'var(--accent-soft)', items: ['Konu', 'Disiplin', 'Geniş Alan', 'Korelasyon', 'Süreç'] },
        { title: 'Öğrenen Merkezli (4)', fg: 'var(--success)', soft: 'var(--success-soft)', items: ['Çocuk Merkezli', 'Yaşantı Merkezli', 'Romantik / Radikal', 'Hümanistik'] },
        { title: 'Sorun Merkezli (3)', fg: 'var(--gold)', soft: 'var(--gold-soft)', items: ['Yaşam Şartları', 'Çekirdek (Core)', 'Toplumsal Sorunlar'] },
      ].map((f) => (
        <div key={f.title} className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: f.fg }}>
          <div className="text-[11.5px] font-bold mb-2" style={{ color: f.fg }}>{f.title}</div>
          <div className="flex flex-wrap gap-1.5">
            {f.items.map((it) => (
              <span key={it} className="text-[10.8px] px-2 py-0.5 rounded-md border" style={{ backgroundColor: f.soft, borderColor: 'var(--border)', color: 'var(--ink)' }}>
                {it}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>

    <div className="pt-3 border-t" style={{ borderColor: 'var(--border)' }}>
      <div className="text-[10.5px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--muted)' }}>
        Başlıca İçerik Düzenleme Örüntüleri
      </div>
      <div className="grid grid-cols-3 lg:grid-cols-6 gap-2">
        {[
          { t: 'Doğrusal', svg: <svg viewBox="0 0 90 40" className="w-full h-auto">{[6,34,62].map((x,i)=><g key={x}><rect x={x} y={12} width={20} height={16} rx={3} fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.4" />{i<2&&<line x1={x+21} y1={20} x2={x+27} y2={20} stroke="var(--accent)" strokeWidth="1.4" />}</g>)}</svg> },
          { t: 'Sarmal', svg: <svg viewBox="0 0 90 40" className="w-full h-auto"><path d="M 45 22 C 45 15, 53 15, 53 22 C 53 30, 35 31, 35 20 C 35 8, 62 7, 64 21 C 66 34, 24 35, 22 19" fill="none" stroke="var(--success)" strokeWidth="1.8" /></svg> },
          { t: 'Modüler', svg: <svg viewBox="0 0 90 40" className="w-full h-auto">{[[12,6],[48,6],[12,22],[48,22]].map(([x,y],i)=><rect key={i} x={x} y={y} width={30} height={12} rx={3} fill="var(--surface)" stroke="var(--gold)" strokeWidth="1.3" />)}</svg> },
          { t: 'Piramitsel', svg: <svg viewBox="0 0 90 40" className="w-full h-auto"><polygon points="45,4 74,36 16,36" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" /></svg> },
          { t: 'Tematik', svg: <svg viewBox="0 0 90 40" className="w-full h-auto"><circle cx="45" cy="20" r="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />{[[16,10],[74,10],[16,30],[74,30]].map(([x,y],i)=><g key={i}><line x1="45" y1="20" x2={x} y2={y} stroke="var(--border-strong)" strokeWidth="1.1" /><circle cx={x} cy={y} r="4" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.2" /></g>)}</svg> },
          { t: 'Tarihsel', svg: <svg viewBox="0 0 90 40" className="w-full h-auto"><line x1="10" y1="20" x2="80" y2="20" stroke="var(--ink-secondary)" strokeWidth="1.6" />{[18,36,54,72].map((x)=><circle key={x} cx={x} cy="20" r="4" fill="var(--gold)" />)}</svg> },
        ].map((it) => (
          <div key={it.t} className="rounded-lg border p-2 text-center" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            {it.svg}
            <div className="text-[10.5px] font-semibold mt-1" style={{ color: 'var(--ink-secondary)' }}>{it.t}</div>
          </div>
        ))}
      </div>
    </div>
  </Card>
);

export function renderGroupBVisual(unitId: string): React.ReactNode | null {
  switch (unitId) {
    case '5.1':
      return <Unit51Visual />;
    case '5.2':
      return <Unit52Visual />;
    case '8.1':
      return <Unit81Visual />;
    case '8.2':
      return <Unit82Visual />;
    case '11.1':
      return <Unit111Visual />;
    case '11.2':
      return <Unit112Visual />;
    default:
      return null;
  }
}
