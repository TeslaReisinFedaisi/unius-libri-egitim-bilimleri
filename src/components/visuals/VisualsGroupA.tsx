import React, { useState } from 'react';
import {
  Compass,
  GitBranch,
  History,
  Layers,
  Network,
  Users,
} from 'lucide-react';

interface CardProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  accentVar?: string;
  accentSoftVar?: string;
  children: React.ReactNode;
}

const VisualCard: React.FC<CardProps> = ({
  icon,
  title,
  subtitle,
  accentVar = 'var(--accent)',
  accentSoftVar = 'var(--accent-soft)',
  children,
}) => (
  <figure
    className="my-7 rounded-2xl border p-5 sm:p-6 no-print"
    style={{
      backgroundColor: 'var(--surface)',
      borderColor: `color-mix(in srgb, ${accentVar} 26%, var(--border))`,
      boxShadow: 'var(--shadow-sm)',
    }}
  >
    <div className="flex items-start gap-2.5 mb-4">
      <span
        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
        style={{ backgroundColor: accentSoftVar, color: accentVar }}
      >
        {icon}
      </span>
      <div className="min-w-0">
        <figcaption
          className="font-editorial text-lg font-semibold leading-tight"
          style={{ color: 'var(--ink)' }}
        >
          {title}
        </figcaption>
        <p className="text-[12px] leading-snug mt-0.5 m-0" style={{ color: 'var(--muted)' }}>
          {subtitle}
        </p>
      </div>
    </div>
    {children}
  </figure>
);

/* ==================== 1.1: AÇIK SİSTEM & KÜLTÜR ÜÇLÜSÜ ==================== */
const SystemCultureVisual: React.FC = () => (
  <VisualCard
    icon={<Network className="w-4 h-4" />}
    title="Eğitimin Açık Sistem Döngüsü ve Sistem Türleri"
    subtitle="Girdi–işlem–çıktı–dönüt akışı ve çevreyle etkileşim düzeyine göre açık, yarı açık ve kapalı sistem ayrımı."
    accentVar="var(--accent)"
    accentSoftVar="var(--accent-soft)"
  >
    <svg
      viewBox="0 0 800 220"
      className="w-full h-auto block"
      role="img"
      aria-label="Eğitimde açık sistem döngüsü: girdi, işlem, çıktı ve dönüt"
    >
      {/* Main 3 stages */}
      {[
        { x: 24, title: 'GİRDİ', s1: 'Öğrenci · Öğretmen', s2: 'Program · Bütçe · Teknoloji', fill: 'var(--accent-soft)', stroke: 'var(--accent)' },
        { x: 292, title: 'İŞLEM / SÜREÇ', s1: 'Öğretim · Rehberlik', s2: 'Yönetim · Ölçme', fill: 'var(--gold-soft)', stroke: 'var(--gold)' },
        { x: 560, title: 'ÇIKTI', s1: 'Mezun · Bilgi · Beceri', s2: 'Tutum · Toplumsal Katkı', fill: 'var(--success-soft)', stroke: 'var(--success)' },
      ].map((b) => (
        <g key={b.title}>
          <rect x={b.x} y="22" width="216" height="84" rx="12" fill={b.fill} stroke={b.stroke} strokeWidth="1.6" />
          <text x={b.x + 108} y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">{b.title}</text>
          <text x={b.x + 108} y="70" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">{b.s1}</text>
          <text x={b.x + 108} y="88" textAnchor="middle" fontSize="10.2" fill="var(--muted)">{b.s2}</text>
        </g>
      ))}
      <line x1="240" y1="64" x2="286" y2="64" stroke="var(--accent)" strokeWidth="2.2" />
      <polygon points="290,64 282,59 282,69" fill="var(--accent)" />
      <line x1="508" y1="64" x2="554" y2="64" stroke="var(--gold)" strokeWidth="2.2" />
      <polygon points="558,64 550,59 550,69" fill="var(--gold)" />

      {/* Feedback loop */}
      <path d="M 668 106 L 668 140 L 132 140 L 132 112" fill="none" stroke="var(--success)" strokeWidth="2.2" />
      <polygon points="132,108 127,116 137,116" fill="var(--success)" />
      <rect x="296" y="127" width="208" height="24" rx="12" fill="var(--surface)" stroke="var(--success)" strokeWidth="1.4" />
      <text x="400" y="143" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--success)">
        Dönüt (Geri Bildirim) · Negatif Entropi
      </text>

      {/* Bottom 3 system pills */}
      {[
        { x: 24, label: 'Açık Sistem', desc: 'Tüm öğeler ve dönüt tam', stroke: 'var(--success)', fill: 'var(--success-soft)' },
        { x: 292, label: 'Yarı Açık Sistem', desc: 'Dönüt yok veya yetersiz', stroke: 'var(--gold)', fill: 'var(--gold-soft)' },
        { x: 560, label: 'Kapalı Sistem', desc: 'Girdi/çıktı sınırlı · Entropi', stroke: 'var(--warn)', fill: 'var(--warn-soft)' },
      ].map((s) => (
        <g key={s.label}>
          <rect x={s.x} y="168" width="216" height="40" rx="10" fill={s.fill} stroke={s.stroke} strokeWidth="1.2" />
          <text x={s.x + 108} y="185" textAnchor="middle" fontSize="11.2" fontWeight="700" fill="var(--ink)">{s.label}</text>
          <text x={s.x + 108} y="200" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">{s.desc}</text>
        </g>
      ))}
    </svg>
  </VisualCard>
);

/* ==================== 1.2: POSNER 5 PROGRAM TÜRÜ ==================== */
const POSNER_LAYERS = [
  { id: 'resmi', name: 'Resmî Program', sub: 'Yazılı müfredat', detail: 'Devletin yetkili kurumlarınca yayımlanan resmî kazanım ve ders kitapları.', stroke: 'var(--accent)', fill: 'var(--accent-soft)' },
  { id: 'uygulama', name: 'Uygulamadaki', sub: 'İşlevsel / öğretilen', detail: 'Öğretmenin sınıfta fiilen işlediği ve ölçme araçlarıyla gerçekten yokladığı kapsam.', stroke: 'var(--gold)', fill: 'var(--gold-soft)' },
  { id: 'ortuk', name: 'Örtük Program', sub: 'Jackson · Vallance', detail: 'Yazısız kurallar, zil düzeni, hiyerarşi ve okul iklimiyle aktarılan değer ve normlar.', stroke: 'var(--warn)', fill: 'var(--warn-soft)' },
  { id: 'ihmal', name: 'İhmal Edilen', sub: 'Eisner (Null)', detail: 'Bilinçli veya bilinçsiz olarak öğretim dışında bırakılan, hiç sunulmayan konular.', stroke: 'var(--border-strong)', fill: 'var(--bg-soft)' },
  { id: 'ekstra', name: 'Ekstra Program', sub: 'Ders dışı gönüllü', detail: 'Spor takımı, koro, robotik ve kulüp gibi planlı ama zorunlu olmayan etkinlikler.', stroke: 'var(--success)', fill: 'var(--success-soft)' },
];

const PosnerVisual: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const active = POSNER_LAYERS[idx];
  return (
    <VisualCard
      icon={<Layers className="w-4 h-4" />}
      title="Posner’ın (1992) Beş Eşzamanlı Program Türü"
      subtitle="Bir okulda aynı anda işleyen beş program katmanına tıklayarak ayrım ölçütünü inceleyin."
      accentVar="var(--accent)"
      accentSoftVar="var(--accent-soft)"
    >
      <svg viewBox="0 0 800 128" className="w-full h-auto block" role="img" aria-label="Posner 5 program türü katmanları">
        {POSNER_LAYERS.map((l, i) => {
          const x = 16 + i * 156;
          const sel = i === idx;
          return (
            <g key={l.id} onClick={() => setIdx(i)} style={{ cursor: 'pointer' }}>
              <rect
                x={x}
                y={sel ? 12 : 22}
                width="144"
                height={sel ? 94 : 84}
                rx="12"
                fill={sel ? l.fill : 'var(--bg-soft)'}
                stroke={sel ? l.stroke : 'var(--border-strong)'}
                strokeWidth={sel ? 2.2 : 1.1}
              />
              <text x={x + 72} y={sel ? 46 : 52} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">
                {i + 1}. {l.name}
              </text>
              <text x={x + 72} y={sel ? 68 : 74} textAnchor="middle" fontSize="10" fill="var(--muted)">
                {l.sub}
              </text>
              <line x1={x + 24} y1={sel ? 82 : 86} x2={x + 120} y2={sel ? 82 : 86} stroke={sel ? l.stroke : 'var(--border)'} strokeWidth="2" />
            </g>
          );
        })}
      </svg>
      <div
        className="mt-2 rounded-xl border px-4 py-3 text-[12.5px] leading-relaxed"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <strong style={{ color: 'var(--ink)' }}>{active.name}: </strong>
        <span style={{ color: 'var(--ink-secondary)' }}>{active.detail}</span>
      </div>
    </VisualCard>
  );
};

/* ==================== 2.1: 5 EĞİTİM FELSEFESİ SPEKTRUMU ==================== */
const PHIL_LIST = [
  { name: 'Daimicilik', sub: 'Klasikler · Akıl', x: 84, base: 'Klasik İdealizm & Realizm', role: 'Entelektüel otorite', stroke: 'var(--accent)', fill: 'var(--accent-soft)' },
  { name: 'Esasicilik', sub: 'Bagley · Temel Bilgi', x: 244, base: 'İdealizm & Realizm', role: 'Mutlak uzman · aktarıcı', stroke: 'var(--warn)', fill: 'var(--warn-soft)' },
  { name: 'İlerlemecilik', sub: 'Dewey · Yaşantı', x: 404, base: 'Pragmatizm', role: 'Rehber & kolaylaştırıcı', stroke: 'var(--gold)', fill: 'var(--gold-soft)' },
  { name: 'Yeniden Kurmacılık', sub: 'Brameld · Berkson', x: 564, base: 'Pragmatizm & Varoluşçuluk', role: 'Değişim & proje lideri', stroke: 'var(--success)', fill: 'var(--success-soft)' },
  { name: 'Politeknik', sub: 'Marx · Blonsky', x: 724, base: 'Diyalektik Materyalizm', role: 'Usta & ideolojist', stroke: 'var(--border-strong)', fill: 'var(--bg-soft)' },
];

const PhilosophyVisual: React.FC = () => {
  const [sel, setSel] = useState(2);
  const active = PHIL_LIST[sel];
  return (
    <VisualCard
      icon={<Compass className="w-4 h-4" />}
      title="Beş Eğitim Felsefesi Akımı Spektrumu"
      subtitle="Öğretmen ve konu merkezli geleneksel kutuptan öğrenci, toplum ve üretim merkezli kutba geçiş."
      accentVar="var(--accent)"
      accentSoftVar="var(--accent-soft)"
    >
      <svg viewBox="0 0 808 186" className="w-full h-auto block" role="img" aria-label="5 eğitim felsefesi spektrumu">
        <line x1="42" y1="40" x2="766" y2="40" stroke="var(--border-strong)" strokeWidth="2.5" strokeLinecap="round" />
        <polygon points="34,40 46,34 46,46" fill="var(--accent)" />
        <polygon points="774,40 762,34 762,46" fill="var(--success)" />
        <text x="42" y="22" fontSize="11.2" fontWeight="700" fill="var(--accent)">← Öğretmen &amp; Konu Merkezli</text>
        <text x="766" y="22" textAnchor="end" fontSize="11.2" fontWeight="700" fill="var(--success)">Öğrenci · Toplum · Üretim Merkezli →</text>
        {PHIL_LIST.map((it, i) => {
          const isSel = i === sel;
          return (
            <g key={it.name} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
              <line x1={it.x} y1="40" x2={it.x} y2="68" stroke={isSel ? it.stroke : 'var(--border-strong)'} strokeWidth={isSel ? 2.2 : 1.4} />
              <circle cx={it.x} cy="40" r={isSel ? 7.5 : 5} fill={isSel ? it.stroke : 'var(--surface)'} stroke={it.stroke} strokeWidth="2" />
              <rect x={it.x - 72} y="68" width="144" height="82" rx="12" fill={isSel ? it.fill : 'var(--bg-soft)'} stroke={isSel ? it.stroke : 'var(--border)'} strokeWidth={isSel ? 2 : 1.2} />
              <text x={it.x} y="99" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">{it.name}</text>
              <text x={it.x} y="120" textAnchor="middle" fontSize="10.2" fill="var(--muted)">{it.sub}</text>
            </g>
          );
        })}
        <text x="164" y="172" textAnchor="middle" fontSize="10" fill="var(--muted)">Hayata Hazırlık · Sabit Program</text>
        <text x="564" y="172" textAnchor="middle" fontSize="10" fill="var(--muted)">Hayatın Kendisi · Esnek / Dönüşümcü</text>
      </svg>
      <div className="mt-2 rounded-xl border px-4 py-2.5 text-[12.5px] flex flex-wrap gap-x-6 gap-y-1" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <span><strong style={{ color: 'var(--ink)' }}>Temel: </strong><span style={{ color: 'var(--ink-secondary)' }}>{active.base}</span></span>
        <span><strong style={{ color: 'var(--ink)' }}>Öğretmen Rolü: </strong><span style={{ color: 'var(--ink-secondary)' }}>{active.role}</span></span>
      </div>
    </VisualCard>
  );
};

/* ==================== 2.2: TÜRK EĞİTİM TARİHİ KRONOLOJİK ÇİZELGE ==================== */
const MILESTONES = [
  { year: '1066–67', short: 'Medrese', title: 'Semerkant (1066) & Nizamiye (1067)', note: 'Tabgaç Buğra Han ve Nizamülmülk ile burslu-yatılı kurumsal yükseköğretim başladı.' },
  { year: '1869', short: 'Maarif Niz.', title: 'Maarif-i Umumiye Nizamnamesi', note: 'İlk sivil kademelenme, kız ortaöğretimi ve Türkçe öğretim dili; ancak eklemeci ikilik sürdü.' },
  { year: '1924', short: '430 s. K.', title: 'Tevhid-i Tedrisat Kanunu', note: '3 Mart 1924’te tüm okullar Maarif’e bağlandı; 1925’te (637 s.) askerî okullar MSB’ye iade edildi.' },
  { year: '1928–29', short: 'Millet M.', title: 'Harf İnkılabı & Millet Mektepleri', note: 'Yeni alfabe + 16–45 yaş yetişkin seferberliği (A: 4 ay okuryazarlık, B: 2 ay yurttaşlık).' },
  { year: '1940', short: 'Köy Enst.', title: '3803 s. Köy Enstitüleri Kanunu', note: '21 enstitüde iş içinde eğitim; 27 Ocak 1954’te (6234 s.) İlköğretmen Okulu’na dönüştürüldü.' },
  { year: '1997/2012', short: '8 → 4+4+4', title: '4306 & 6287 s. Zorunlu Eğitim Reformları', note: '1997’de kesintisiz 8 yıl; 2012’de kademeli 4+4+4 toplam 12 yıl zorunlu eğitim.' },
];

const HistoryVisual: React.FC = () => {
  const [idx, setIdx] = useState(2);
  const active = MILESTONES[idx];
  return (
    <VisualCard
      icon={<History className="w-4 h-4" />}
      title="Türk Eğitim Tarihi Kronolojik Kırılma Çizelgesi"
      subtitle="1066’dan 2012’ye temel kurumsal dönüm noktalarına tıklayarak yasal içeriği görüntüleyin."
      accentVar="var(--gold)"
      accentSoftVar="var(--gold-soft)"
    >
      <svg viewBox="0 0 800 108" className="w-full h-auto block" role="img" aria-label="Türk eğitim tarihi kırılma çizelgesi">
        <line x1="56" y1="50" x2="744" y2="50" stroke="var(--border-strong)" strokeWidth="3" strokeLinecap="round" />
        {MILESTONES.map((m, i) => {
          const cx = 72 + i * 131;
          const sel = i === idx;
          return (
            <g key={m.year} onClick={() => setIdx(i)} style={{ cursor: 'pointer' }}>
              <rect x={cx - 56} y="6" width="112" height="94" rx="10" fill="transparent" />
              <text x={cx} y="26" textAnchor="middle" fontSize="11.5" fontWeight="700" fill={sel ? 'var(--accent)' : 'var(--ink)'}>{m.year}</text>
              <circle cx={cx} cy="50" r={sel ? 10.5 : 7} fill={sel ? 'var(--accent)' : 'var(--surface)'} stroke={sel ? 'var(--accent)' : 'var(--border-strong)'} strokeWidth="2.2" />
              {sel && <circle cx={cx} cy="50" r="3.8" fill="var(--accent-ink)" />}
              <rect x={cx - 48} y="70" width="96" height="24" rx="8" fill={sel ? 'var(--accent-soft)' : 'var(--bg-soft)'} stroke={sel ? 'var(--accent)' : 'var(--border)'} strokeWidth="1" />
              <text x={cx} y="86" textAnchor="middle" fontSize="10.2" fontWeight={sel ? 700 : 500} fill={sel ? 'var(--accent)' : 'var(--ink-secondary)'}>{m.short}</text>
            </g>
          );
        })}
      </svg>
      <div className="mt-2 rounded-xl border px-4 py-3 text-[12.5px] leading-relaxed" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <strong style={{ color: 'var(--accent)' }}>{active.year} — </strong>
        <strong style={{ color: 'var(--ink)' }}>{active.title}: </strong>
        <span style={{ color: 'var(--ink-secondary)' }}>{active.note}</span>
      </div>
    </VisualCard>
  );
};

/* ==================== 7.1: PİAGET · BRUNER · DİL PARALEL ŞERİDİ ==================== */
const BANDS = [
  { label: '0–2 yaş', x: 112, w: 158 },
  { label: '2–7 yaş', x: 278, w: 162 },
  { label: '7–12 yaş', x: 448, w: 162 },
  { label: '12+ yaş', x: 618, w: 162 },
];

const CognitiveLangVisual: React.FC = () => {
  const [band, setBand] = useState<number | null>(null);
  const rows = [
    { name: 'Piaget', sub: 'Bilişsel', stroke: 'var(--accent)', fill: 'var(--accent-soft)', items: [['Duyusal-Motor', 'Nesne sürekliliği'], ['İşlem Öncesi', 'Sembolik · odaklanma'], ['Somut İşlemler', 'Korunum · tersine çev.'], ['Soyut İşlemler', 'Hipotetik-tümdengelim']] },
    { name: 'Bruner', sub: 'Temsil', stroke: 'var(--gold)', fill: 'var(--gold-soft)', items: [['Eylemsel', 'Dokunarak / yaparak'], ['İmgesel', 'Resim & zihinsel imge'], ['Sembolik (geçiş)', 'Kavram & kural'], ['Sembolik', 'Soyut dil & formül']] },
    { name: 'Dil', sub: 'Evreler', stroke: 'var(--success)', fill: 'var(--success-soft)', items: [['Agulama → Telegrafik', '0–6 / 12 morgem / 18–24'], ['Soru & Dilbilgisi', 'Aşırı kurallaştırma'], ['İçsel Konuşma', 'Dilin zihne geçişi'], ['Soyut & Üst Dil', 'Metafor · ikinci dil']] },
  ];

  return (
    <VisualCard
      icon={<GitBranch className="w-4 h-4" />}
      title="Piaget, Bruner ve Dil Gelişim Evreleri Paralel Haritası"
      subtitle="Aynı yaş aralığındaki bilişsel, temsilsel ve dilsel kazanımları vurgulamak için bir yaş bandına tıklayın."
      accentVar="var(--gold)"
      accentSoftVar="var(--gold-soft)"
    >
      <svg viewBox="0 0 800 236" className="w-full h-auto block" role="img" aria-label="Piaget, Bruner ve dil gelişim paralel yaş şeridi">
        {BANDS.map((b, i) => {
          const act = band === i;
          return (
            <g key={b.label} onClick={() => setBand(act ? null : i)} style={{ cursor: 'pointer' }}>
              <rect x={b.x} y="8" width={b.w} height="28" rx="8" fill={act ? 'var(--accent)' : 'var(--bg-soft)'} stroke={act ? 'var(--accent)' : 'var(--border-strong)'} />
              <text x={b.x + b.w / 2} y="26" textAnchor="middle" fontSize="11.2" fontWeight="700" fill={act ? 'var(--accent-ink)' : 'var(--ink)'}>{b.label}</text>
            </g>
          );
        })}
        {rows.map((row, ri) => {
          const y = 48 + ri * 60;
          return (
            <g key={row.name}>
              <rect x="14" y={y} width="88" height="48" rx="10" fill="var(--bg-soft)" stroke="var(--border)" />
              <text x="58" y={y + 21} textAnchor="middle" fontSize="11.8" fontWeight="700" fill={row.stroke}>{row.name}</text>
              <text x="58" y={y + 37} textAnchor="middle" fontSize="9.6" fill="var(--muted)">{row.sub}</text>
              {row.items.map(([t1, t2], ci) => {
                const b = BANDS[ci];
                const dim = band !== null && band !== ci;
                const foc = band === ci;
                return (
                  <g key={t1} onClick={() => setBand(band === ci ? null : ci)} style={{ cursor: 'pointer', opacity: dim ? 0.35 : 1 }}>
                    <rect x={b.x} y={y} width={b.w} height="48" rx="10" fill={foc ? row.fill : 'var(--surface)'} stroke={foc ? row.stroke : 'var(--border-strong)'} strokeWidth={foc ? 2 : 1.1} />
                    <text x={b.x + b.w / 2} y={y + 21} textAnchor="middle" fontSize="10.6" fontWeight="700" fill="var(--ink)">{t1}</text>
                    <text x={b.x + b.w / 2} y={y + 36} textAnchor="middle" fontSize="9.4" fill="var(--muted)">{t2}</text>
                  </g>
                );
              })}
            </g>
          );
        })}
      </svg>
    </VisualCard>
  );
};

/* ==================== 7.2: MARCIA 2x2 & BRONFENBRENNER 5 SİSTEM ==================== */
const IdentityEcologyVisual: React.FC = () => (
  <VisualCard
    icon={<Users className="w-4 h-4" />}
    title="Marcia Kimlik Statüleri (2×2) ve Bronfenbrenner Ekolojik Sistemleri"
    subtitle="Ergenlikte kriz × bağlanma matrisi ile çocuğun içinde geliştiği beş iç içe çevresel sistem."
    accentVar="var(--success)"
    accentSoftVar="var(--success-soft)"
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
      {/* Marcia 2x2 */}
      <div className="rounded-xl border p-3.5" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-bold uppercase tracking-wider mb-2.5" style={{ color: 'var(--accent)' }}>
          James Marcia (1966) — 4 Kimlik Statüsü
        </div>
        <div className="grid grid-cols-[auto_1fr_1fr] gap-1.5 text-[11px]">
          <div />
          <div className="text-center font-bold" style={{ color: 'var(--success)' }}>Bağlanma (+)</div>
          <div className="text-center font-bold" style={{ color: 'var(--warn)' }}>Bağlanma (−)</div>

          <div className="flex items-center font-bold pr-1" style={{ color: 'var(--ink)' }}>Kriz (+)</div>
          <div className="rounded-lg border p-2.5" style={{ backgroundColor: 'var(--success-soft)', borderColor: 'var(--success)' }}>
            <div className="font-bold" style={{ color: 'var(--ink)' }}>Başarılı Kimlik</div>
            <div style={{ color: 'var(--ink-secondary)' }}>Araştırdı ve seçti</div>
          </div>
          <div className="rounded-lg border p-2.5" style={{ backgroundColor: 'var(--gold-soft)', borderColor: 'var(--gold)' }}>
            <div className="font-bold" style={{ color: 'var(--ink)' }}>Moratoryum</div>
            <div style={{ color: 'var(--ink-secondary)' }}>Aktif arayış sürüyor</div>
          </div>

          <div className="flex items-center font-bold pr-1" style={{ color: 'var(--muted)' }}>Kriz (−)</div>
          <div className="rounded-lg border p-2.5" style={{ backgroundColor: 'var(--accent-soft)', borderColor: 'var(--accent)' }}>
            <div className="font-bold" style={{ color: 'var(--ink)' }}>İpotekli Kimlik</div>
            <div style={{ color: 'var(--ink-secondary)' }}>Sorgulamadan devraldı</div>
          </div>
          <div className="rounded-lg border p-2.5" style={{ backgroundColor: 'var(--warn-soft)', borderColor: 'var(--warn)' }}>
            <div className="font-bold" style={{ color: 'var(--ink)' }}>Dağınık Kimlik</div>
            <div style={{ color: 'var(--ink-secondary)' }}>Arayış ve karar yok</div>
          </div>
        </div>
      </div>

      {/* Bronfenbrenner 5 rings */}
      <div className="rounded-xl border p-3.5" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
        <div className="text-[11px] font-bold uppercase tracking-wider mb-1" style={{ color: 'var(--success)' }}>
          Bronfenbrenner — 5 Ekolojik Sistem
        </div>
        <svg viewBox="0 0 340 198" className="w-full h-auto block" role="img" aria-label="Bronfenbrenner iç içe geçmiş 5 ekolojik sistem">
          <ellipse cx="170" cy="100" rx="156" ry="88" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="5 3" />
          <text x="170" y="27" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--muted)">Kronosistem (Zaman · Değişim)</text>

          <ellipse cx="170" cy="104" rx="130" ry="70" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
          <text x="170" y="48" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--accent)">Makrosistem (Kültür · Yasa)</text>

          <ellipse cx="170" cy="108" rx="102" ry="52" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.2" />
          <text x="170" y="70" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--gold)">Ekzosistem (Dolaylı Çevre)</text>

          <ellipse cx="170" cy="112" rx="74" ry="36" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.2" />
          <text x="170" y="90" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--success)">Mezosistem (Bağlar)</text>

          <ellipse cx="170" cy="118" rx="44" ry="20" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.4" />
          <text x="170" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">Mikro · Birey</text>
        </svg>
      </div>
    </div>
  </VisualCard>
);

export function renderGroupAVisual(unitId: string): React.ReactNode | null {
  switch (unitId) {
    case '1.1':
      return <SystemCultureVisual />;
    case '1.2':
      return <PosnerVisual />;
    case '2.1':
      return <PhilosophyVisual />;
    case '2.2':
      return <HistoryVisual />;
    case '7.1':
      return <CognitiveLangVisual />;
    case '7.2':
      return <IdentityEcologyVisual />;
    default:
      return null;
  }
}
