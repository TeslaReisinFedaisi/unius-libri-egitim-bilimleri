import React, { useState } from 'react';
import {
  Compass,
  Scale,
  History,
  GitBranch,
  Brain,
  Layers,
} from 'lucide-react';

interface CardShellProps {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  accentVar?: string;
  accentSoftVar?: string;
  children: React.ReactNode;
}

const VisualCard: React.FC<CardShellProps> = ({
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

/* ==================== 1.1: 5 EĞİTİM FELSEFESİ AKIMI SPEKTRUMU ==================== */
const PHILOSOPHY_ITEMS = [
  {
    id: 'daimicilik',
    name: 'Daimicilik',
    en: 'Perennializm',
    x: 84,
    fillVar: 'var(--accent-soft)',
    strokeVar: 'var(--accent)',
    focus: 'Evrensel hakikat & akıl',
    role: 'Entelektüel otorite',
    method: 'Klasikler · Sokratik diyalog',
    base: 'Klasik İdealizm & Realizm',
  },
  {
    id: 'esasicilik',
    name: 'Esasicilik',
    en: 'Bagley · Bestor',
    x: 244,
    fillVar: 'var(--warn-soft)',
    strokeVar: 'var(--warn)',
    focus: 'Temel bilgi & disiplin',
    role: 'Mutlak uzman · aktarıcı',
    method: 'Anlatım · tekrar · test',
    base: 'İdealizm & Realizm',
  },
  {
    id: 'ilerlemecilik',
    name: 'İlerlemecilik',
    en: 'Dewey',
    x: 404,
    fillVar: 'var(--gold-soft)',
    strokeVar: 'var(--gold)',
    focus: 'Yaşantı & bireysel gelişim',
    role: 'Rehber & kolaylaştırıcı',
    method: 'Problem çözme · iş birliği',
    base: 'Pragmatizm',
  },
  {
    id: 'yeniden-kurmacilik',
    name: 'Yeniden Kurmacılık',
    en: 'Brameld · Berkson',
    x: 564,
    fillVar: 'var(--success-soft)',
    strokeVar: 'var(--success)',
    focus: 'Toplumsal reform & gelecek',
    role: 'Değişim & proje lideri',
    method: 'Toplumsal sorun · eylem',
    base: 'Pragmatizm & Varoluşçuluk',
  },
  {
    id: 'politeknik',
    name: 'Politeknik',
    en: 'Marx · Blonsky',
    x: 724,
    fillVar: 'var(--bg-soft)',
    strokeVar: 'var(--border-strong)',
    focus: 'Üretim & politik bilinç',
    role: 'Usta & ideolojist',
    method: 'Atölye · ortak üretim',
    base: 'Diyalektik Materyalizm',
  },
];

const PhilosophySpectrumVisual: React.FC = () => {
  const [selected, setSelected] = useState(2);
  const active = PHILOSOPHY_ITEMS[selected];

  return (
    <VisualCard
      icon={<Compass className="w-4 h-4" />}
      title="5 Eğitim Felsefesi Akımı Spektrumu"
      subtitle="Öğretmen ve konu merkezli geleneksel kutuptan öğrenci ve toplum merkezli dönüşümcü kutba geçiş."
      accentVar="var(--accent)"
      accentSoftVar="var(--accent-soft)"
    >
      <svg
        viewBox="0 0 808 210"
        className="w-full h-auto block"
        role="img"
        aria-label="5 eğitim felsefesi akımı spektrumu"
      >
        {/* Axis line */}
        <line
          x1="44"
          y1="42"
          x2="764"
          y2="42"
          stroke="var(--border-strong)"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <polygon points="36,42 48,36 48,48" fill="var(--accent)" />
        <polygon points="772,42 760,36 760,48" fill="var(--success)" />

        {/* Axis labels */}
        <text x="44" y="24" fontSize="11.5" fontWeight="700" fill="var(--accent)">
          ← Öğretmen &amp; Konu Merkezli
        </text>
        <text x="404" y="24" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
          Eğitim Odağı Kayması
        </text>
        <text x="764" y="24" textAnchor="end" fontSize="11.5" fontWeight="700" fill="var(--success)">
          Öğrenci · Toplum · Üretim Merkezli →
        </text>

        {/* Sub-pole labels */}
        <text x="164" y="196" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--muted)">
          Hayata Hazırlık · Sabit Program
        </text>
        <line x1="20" y1="180" x2="308" y2="180" stroke="var(--border)" strokeWidth="1.5" />
        <text x="564" y="196" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--muted)">
          Hayatın Kendisi · Esnek / Dönüşümcü Program
        </text>
        <line x1="336" y1="180" x2="790" y2="180" stroke="var(--border)" strokeWidth="1.5" />

        {/* 5 Philosophy Nodes */}
        {PHILOSOPHY_ITEMS.map((item, idx) => {
          const isSel = idx === selected;
          const bx = item.x - 72;
          return (
            <g
              key={item.id}
              onClick={() => setSelected(idx)}
              style={{ cursor: 'pointer' }}
            >
              {/* Tick & node dot on axis */}
              <line
                x1={item.x}
                y1="42"
                x2={item.x}
                y2="68"
                stroke={isSel ? item.strokeVar : 'var(--border-strong)'}
                strokeWidth={isSel ? 2.2 : 1.5}
              />
              <circle
                cx={item.x}
                cy="42"
                r={isSel ? 7.5 : 5}
                fill={isSel ? item.strokeVar : 'var(--surface)'}
                stroke={item.strokeVar}
                strokeWidth="2"
              />
              {/* Card rect */}
              <rect
                x={bx}
                y="68"
                width="144"
                height="94"
                rx="12"
                fill={isSel ? item.fillVar : 'var(--bg-soft)'}
                stroke={isSel ? item.strokeVar : 'var(--border)'}
                strokeWidth={isSel ? 2 : 1.2}
              />
              <text
                x={item.x}
                y="95"
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="700"
                fill="var(--ink)"
              >
                {item.name}
              </text>
              <text
                x={item.x}
                y="112"
                textAnchor="middle"
                fontSize="10"
                fill="var(--muted)"
              >
                {item.en}
              </text>
              <line
                x1={bx + 18}
                y1="122"
                x2={bx + 126}
                y2="122"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <text
                x={item.x}
                y="141"
                textAnchor="middle"
                fontSize="10.2"
                fontWeight="500"
                fill="var(--ink-secondary)"
              >
                {item.focus}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Active detail strip */}
      <div
        className="mt-4 rounded-xl border p-3.5 grid grid-cols-1 sm:grid-cols-3 gap-3 text-[12.5px]"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div>
          <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
            Felsefi Temel
          </div>
          <div className="font-semibold mt-0.5" style={{ color: 'var(--ink)' }}>
            {active.name}: <span className="font-normal" style={{ color: 'var(--ink-secondary)' }}>{active.base}</span>
          </div>
        </div>
        <div>
          <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
            Öğretmen Rolü
          </div>
          <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
            {active.role}
          </div>
        </div>
        <div>
          <div className="text-[10.5px] font-semibold uppercase tracking-wider" style={{ color: 'var(--muted)' }}>
            Sınıf İçi Yöntem
          </div>
          <div className="mt-0.5" style={{ color: 'var(--ink-secondary)' }}>
            {active.method}
          </div>
        </div>
      </div>
    </VisualCard>
  );
};

/* ==================== 1.2: SOSYOLOJİK · EKONOMİK · POLİTİK TEMELLER ==================== */
const MacroFoundationsVisual: React.FC = () => (
  <VisualCard
    icon={<Scale className="w-4 h-4" />}
    title="Eğitimin Üç Makro Temeli ve Kuramsal Gerilim"
    subtitle="Okulun toplumsal, iktisadi ve siyasal işlevlerinin İşlevselci–Çatışmacı eksende kesişimi."
    accentVar="var(--gold)"
    accentSoftVar="var(--gold-soft)"
  >
    <svg
      viewBox="0 0 800 286"
      className="w-full h-auto block"
      role="img"
      aria-label="Eğitimin sosyolojik, ekonomik ve politik temelleri ile işlevselci ve çatışmacı kuram gerilimi"
    >
      {/* Top 3 Foundation Pillars */}
      {[
        {
          x: 20,
          title: 'Sosyolojik Temel',
          sub: 'Toplumsallaşma · Sosyal kontrol',
          sub2: 'Tabakalaşma · Dikey hareketlilik',
          fill: 'var(--accent-soft)',
          stroke: 'var(--accent)',
        },
        {
          x: 280,
          title: 'Ekonomik Temel',
          sub: 'Beşeri sermaye (Schultz, Becker)',
          sub2: 'Büyüme · Kalkınma · Dışsal yarar',
          fill: 'var(--gold-soft)',
          stroke: 'var(--gold)',
        },
        {
          x: 540,
          title: 'Politik Temel',
          sub: 'Yurttaş inşası · Lider & seçmen',
          sub2: 'Demokratik katılım · Meşruiyet',
          fill: 'var(--success-soft)',
          stroke: 'var(--success)',
        },
      ].map((p) => (
        <g key={p.title}>
          <rect
            x={p.x}
            y="14"
            width="240"
            height="76"
            rx="12"
            fill={p.fill}
            stroke={p.stroke}
            strokeWidth="1.5"
          />
          <text
            x={p.x + 120}
            y="38"
            textAnchor="middle"
            fontSize="13.5"
            fontWeight="700"
            fill="var(--ink)"
          >
            {p.title}
          </text>
          <text x={p.x + 120} y="58" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">
            {p.sub}
          </text>
          <text x={p.x + 120} y="75" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
            {p.sub2}
          </text>
          {/* Connector down */}
          <line
            x1={p.x + 120}
            y1="90"
            x2={p.x + 120}
            y2="116"
            stroke="var(--border-strong)"
            strokeWidth="1.5"
          />
        </g>
      ))}

      {/* Horizontal bus */}
      <line x1="140" y1="116" x2="660" y2="116" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="400" y1="116" x2="400" y2="132" stroke="var(--border-strong)" strokeWidth="1.5" />

      {/* Tension Row */}
      <rect
        x="20"
        y="132"
        width="310"
        height="86"
        rx="12"
        fill="var(--bg-soft)"
        stroke="var(--success)"
        strokeWidth="1.6"
      />
      <text x="175" y="156" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--success)">
        Yapısal İşlevselci Tez
      </text>
      <text x="175" y="176" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">
        Meritokrasi · Yetenek seçimi · Uyum
      </text>
      <text x="175" y="196" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
        “Okul eşitlikçi bir asansördür”
      </text>

      {/* Center Tension Node */}
      <rect
        x="348"
        y="148"
        width="104"
        height="54"
        rx="27"
        fill="var(--surface)"
        stroke="var(--border-strong)"
        strokeWidth="1.6"
      />
      <text x="400" y="171" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
        Temel Gerilim
      </text>
      <text x="400" y="188" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
        ⇄  Okul  ⇄
      </text>
      <line x1="330" y1="175" x2="348" y2="175" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="452" y1="175" x2="470" y2="175" stroke="var(--border-strong)" strokeWidth="1.5" />

      <rect
        x="470"
        y="132"
        width="310"
        height="86"
        rx="12"
        fill="var(--bg-soft)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="625" y="156" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--accent)">
        Çatışmacı / Eleştirel Tez
      </text>
      <text x="625" y="176" textAnchor="middle" fontSize="11" fill="var(--ink-secondary)">
        Kültürel sermaye · İdeolojik aygıt (ISA)
      </text>
      <text x="625" y="196" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
        “Okul eşitsizliği yeniden üretir”
      </text>

      {/* Bottom Educare - Educere bar */}
      <rect
        x="80"
        y="236"
        width="640"
        height="36"
        rx="10"
        fill="var(--bg-soft)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />
      <text x="100" y="258" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Educare: Uyum &amp; biçimlendirme
      </text>
      <text x="400" y="258" textAnchor="middle" fontSize="10.5" fill="var(--muted)">
        Açık program ⇄ Örtük program · Görece özerklik
      </text>
      <text x="700" y="258" textAnchor="end" fontSize="11.5" fontWeight="700" fill="var(--success)">
        Educere: Özneleşme &amp; eleştiri
      </text>
    </svg>
  </VisualCard>
);

/* ==================== 1.3: TÜRK EĞİTİM TARİHİ KIRILMA ÇİZELGESİ ==================== */
const HISTORY_MILESTONES = [
  {
    year: '1869',
    short: 'Maarif Niz.',
    title: 'Maarif-i Umumiye Nizamnamesi',
    summary:
      'Sıbyandan Dârülfünûn’a kademeli okul sistemi ilk kez yasalaştı; Türkçe öğretim dili oldu, kız ortaöğretimi açıldı.',
    tension: 'Medreselere ve yabancı okullara dokunulmadığı için eklemeci çok başlılık sürdü.',
  },
  {
    year: '1924',
    short: 'Tevhid-i T.',
    title: '430 Sayılı Tevhid-i Tedrisat Kanunu',
    summary:
      '3 Mart 1924’te tüm eğitim kurumları Maarif Vekâleti’ne bağlandı; laik ve ulusal eğitim birliği kuruldu.',
    tension: 'Askerî okullar 1925’te (637 s. Kanun) Millî Savunma’ya devredildi; öğretmen ve müfredat inşası hızlandı.',
  },
  {
    year: '1928–29',
    short: 'Harf & Millet M.',
    title: 'Harf İnkılabı & Millet Mektepleri',
    summary:
      '1 Kasım 1928’de yeni Türk alfabesi kabul edildi; 1 Ocak 1929’da açılan Millet Mektepleri (A/B) okuryazarlık seferberliği yürüttü.',
    tension: 'Yetişkin okuryazarlığı sıçrarken yaygın basılı materyal ve köy erişimi sınandı.',
  },
  {
    year: '1940',
    short: 'Köy Enst.',
    title: '3803 Sayılı Köy Enstitüleri Kanunu',
    summary:
      'Yücel ve Tonguç öncülüğünde “iş içinde eğitim” ilkesiyle 21 enstitü kuruldu (kültür + tarım + sanat/teknik).',
    tension: 'Siyasal kutuplaşmayla 27 Ocak 1954’te (6234 s. Kanun) İlköğretmen Okulu’na dönüştürüldü.',
  },
  {
    year: '1973',
    short: '1739 s. K.',
    title: '1739 Sayılı Millî Eğitim Temel Kanunu',
    summary:
      'Sistemin genel amaçları ve 14 temel ilkesi yasalaştı; 1997 (8 yıl) ve 2012 (4+4+4) zorunlu eğitim reformlarının çerçevesi oldu.',
    tension: 'Merkeziyetçi yapı bütünlüğü korurken yerel esneklik ve veri temelli reform ihtiyacı sürdü.',
  },
  {
    year: '2024',
    short: 'Maarif Mod.',
    title: 'Türkiye Yüzyılı Maarif Modeli',
    summary:
      'Beceri, eğilim ve değer temelli; sadeleştirilmiş içerik ve bütüncül insan gelişimini merkeze alan güncel program çerçevesi.',
    tension: 'Ölçme araçlarının, öğretmen yetiştirmenin ve okul koşullarının yeni felsefeyle uyumu belirleyicidir.',
  },
];

const HistoryTimelineVisual: React.FC = () => {
  const [idx, setIdx] = useState(1);
  const active = HISTORY_MILESTONES[idx];

  return (
    <VisualCard
      icon={<History className="w-4 h-4" />}
      title="Türk Eğitim Tarihi Kronolojik Kırılma Çizelgesi"
      subtitle="Herhangi bir kırılma noktasına tıklayarak yasal dönüm noktasını ve doğurduğu gerilimi inceleyin."
      accentVar="var(--accent)"
      accentSoftVar="var(--accent-soft)"
    >
      {/* Flat vector interactive timeline */}
      <svg
        viewBox="0 0 800 112"
        className="w-full h-auto block"
        role="img"
        aria-label="1869'dan 2024'e Türk eğitim tarihi kırılma çizelgesi"
      >
        <line
          x1="56"
          y1="52"
          x2="744"
          y2="52"
          stroke="var(--border-strong)"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {HISTORY_MILESTONES.map((m, i) => {
          const cx = 72 + i * 131;
          const sel = i === idx;
          return (
            <g
              key={m.year}
              onClick={() => setIdx(i)}
              style={{ cursor: 'pointer' }}
            >
              {/* Hit rect */}
              <rect x={cx - 56} y="6" width="112" height="98" rx="10" fill="transparent" />
              <text
                x={cx}
                y="27"
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="700"
                fill={sel ? 'var(--accent)' : 'var(--ink)'}
              >
                {m.year}
              </text>
              <circle
                cx={cx}
                cy="52"
                r={sel ? 11 : 7.5}
                fill={sel ? 'var(--accent)' : 'var(--surface)'}
                stroke={sel ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth={sel ? 2.5 : 2}
              />
              {sel && (
                <circle cx={cx} cy="52" r="4" fill="var(--accent-ink)" />
              )}
              <rect
                x={cx - 50}
                y="72"
                width="100"
                height="24"
                rx="8"
                fill={sel ? 'var(--accent-soft)' : 'var(--bg-soft)'}
                stroke={sel ? 'var(--accent)' : 'var(--border)'}
                strokeWidth="1"
              />
              <text
                x={cx}
                y="88"
                textAnchor="middle"
                fontSize="10.5"
                fontWeight={sel ? 700 : 500}
                fill={sel ? 'var(--accent)' : 'var(--ink-secondary)'}
              >
                {m.short}
              </text>
            </g>
          );
        })}
      </svg>

      {/* Detail panel */}
      <div
        className="mt-3 rounded-xl border p-4 space-y-1.5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-baseline gap-2">
          <span className="font-mono-code text-[13px] font-bold" style={{ color: 'var(--accent)' }}>
            {active.year}
          </span>
          <h4 className="font-editorial text-[19px] font-semibold m-0" style={{ color: 'var(--ink)' }}>
            {active.title}
          </h4>
        </div>
        <p className="text-[13px] leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
          {active.summary}
        </p>
        <p
          className="text-[12px] leading-relaxed m-0 pt-2 border-t"
          style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
        >
          <strong style={{ color: 'var(--ink)' }}>Tarihsel gerilim: </strong>
          {active.tension}
        </p>
      </div>
    </VisualCard>
  );
};

/* ==================== 2.1: GELİŞİM KURAMLARI PARALEL YAŞ ŞERİDİ ==================== */
const AGE_BANDS = [
  { label: '0–2 yaş', x: 112, w: 136 },
  { label: '2–7 yaş', x: 256, w: 170 },
  { label: '7–12 yaş', x: 434, w: 170 },
  { label: '12–18+ yaş', x: 612, w: 168 },
];

const DevelopmentAgeBandVisual: React.FC = () => {
  const [bandIdx, setBandIdx] = useState<number | null>(null);

  const lanes = [
    {
      name: 'Piaget',
      sub: 'Bilişsel',
      stroke: 'var(--accent)',
      fill: 'var(--accent-soft)',
      cells: [
        { band: 0, text: 'Duyusal-Motor', note: 'Nesne sürekliliği' },
        { band: 1, text: 'İşlem Öncesi', note: 'Sembolik · odaklanma' },
        { band: 2, text: 'Somut İşlemler', note: 'Korunum · tersine çevirme' },
        { band: 3, text: 'Soyut İşlemler', note: 'Hipotetik-tümdengelim' },
      ],
    },
    {
      name: 'Erikson',
      sub: 'Psikososyal',
      stroke: 'var(--gold)',
      fill: 'var(--gold-soft)',
      cells: [
        { band: 0, text: 'Güven vs. Güvensizlik', note: '0–1 · Özerklik (2–3)' },
        { band: 1, text: 'Girişimcilik vs. Suçluluk', note: '3–6 yaş keşif' },
        { band: 2, text: 'Çalışkanlık vs. Aşağılık', note: '6–11 yaş yeterlik' },
        { band: 3, text: 'Kimlik vs. Rol Karmaşası', note: '12–18 yaş benlik' },
      ],
    },
    {
      name: 'Kohlberg',
      sub: 'Ahlaki',
      stroke: 'var(--success)',
      fill: 'var(--success-soft)',
      cells: [
        { band: 0, text: 'Ahlak Öncesi Eşik', note: 'Dışsal tepki' },
        { band: 1, text: 'Gelenek Öncesi', note: 'Evre 1 Ceza · Evre 2 Çıkar' },
        { band: 2, text: 'Geleneksel Düzey', note: 'Evre 3 Uyum · Evre 4 Düzen' },
        { band: 3, text: 'Gelenek Sonrası', note: 'Evre 5 Sözleşme · Evre 6 İlke' },
      ],
    },
  ];

  return (
    <VisualCard
      icon={<GitBranch className="w-4 h-4" />}
      title="Gelişim Kuramları Paralel Yaş Şeridi (0–18+ Yaş)"
      subtitle="Aynı yaş aralığında Piaget, Erikson ve Kohlberg evrelerinin eşzamanlı hizalanışı (vurgulamak için bir yaş bandına tıklayın)."
      accentVar="var(--gold)"
      accentSoftVar="var(--gold-soft)"
    >
      <svg
        viewBox="0 0 800 250"
        className="w-full h-auto block"
        role="img"
        aria-label="0-18+ yaş ekseninde Piaget, Erikson ve Kohlberg paralel gelişim şeridi"
      >
        {/* Header age bands */}
        {AGE_BANDS.map((b, i) => {
          const isActive = bandIdx === i;
          return (
            <g
              key={b.label}
              onClick={() => setBandIdx(isActive ? null : i)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={b.x}
                y="10"
                width={b.w}
                height="30"
                rx="8"
                fill={isActive ? 'var(--accent)' : 'var(--bg-soft)'}
                stroke={isActive ? 'var(--accent)' : 'var(--border-strong)'}
                strokeWidth="1.2"
              />
              <text
                x={b.x + b.w / 2}
                y="29"
                textAnchor="middle"
                fontSize="11.5"
                fontWeight="700"
                fill={isActive ? 'var(--accent-ink)' : 'var(--ink)'}
              >
                {b.label}
              </text>
            </g>
          );
        })}

        {/* 3 swimlanes */}
        {lanes.map((lane, li) => {
          const y = 52 + li * 62;
          return (
            <g key={lane.name}>
              {/* Lane label */}
              <rect
                x="12"
                y={y}
                width="90"
                height="50"
                rx="10"
                fill="var(--bg-soft)"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <text x="57" y={y + 22} textAnchor="middle" fontSize="12" fontWeight="700" fill={lane.stroke}>
                {lane.name}
              </text>
              <text x="57" y={y + 38} textAnchor="middle" fontSize="10" fill="var(--muted)">
                {lane.sub}
              </text>

              {lane.cells.map((cell) => {
                const b = AGE_BANDS[cell.band];
                const isDim = bandIdx !== null && bandIdx !== cell.band;
                const isFocus = bandIdx === cell.band;
                return (
                  <g
                    key={cell.text}
                    onClick={() => setBandIdx(bandIdx === cell.band ? null : cell.band)}
                    style={{ cursor: 'pointer', opacity: isDim ? 0.35 : 1 }}
                  >
                    <rect
                      x={b.x}
                      y={y}
                      width={b.w}
                      height="50"
                      rx="10"
                      fill={isFocus ? lane.fill : 'var(--surface)'}
                      stroke={isFocus ? lane.stroke : 'var(--border-strong)'}
                      strokeWidth={isFocus ? 2 : 1.1}
                    />
                    <text
                      x={b.x + b.w / 2}
                      y={y + 22}
                      textAnchor="middle"
                      fontSize="10.8"
                      fontWeight="700"
                      fill="var(--ink)"
                    >
                      {cell.text}
                    </text>
                    <text
                      x={b.x + b.w / 2}
                      y={y + 38}
                      textAnchor="middle"
                      fontSize="9.6"
                      fill="var(--muted)"
                    >
                      {cell.note}
                    </text>
                  </g>
                );
              })}
            </g>
          );
        })}

        {/* Bottom footnote */}
        <text x="400" y="242" textAnchor="middle" fontSize="10.2" fill="var(--muted)">
          Not: Yaş sınırları yaklaşık eğilimlerdir; bireysel hız, olgunlaşma ve kültürel bağlama göre esneklik gösterir.
        </text>
      </svg>
    </VisualCard>
  );
};

/* ==================== 2.2: ÖĞRENME KURAMLARI MEKANİZMA ŞEMASI ==================== */
const LearningMechanismsVisual: React.FC = () => (
  <VisualCard
    icon={<Brain className="w-4 h-4" />}
    title="Öğrenme Kuramları Mekanizma Şeması"
    subtitle="Klasik koşullanma, edimsel 2×2 matrisi, Bandura karşılıklı belirleyicilik ve Gestalt bütünlüğü."
    accentVar="var(--success)"
    accentSoftVar="var(--success-soft)"
  >
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
      {/* Panel 1: Klasik Koşullanma U -> T */}
      <div
        className="rounded-xl border p-3.5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--accent)' }}>
          1. Klasik Koşullanma (Pavlov · Watson)
        </div>
        <svg viewBox="0 0 340 108" className="w-full h-auto block" role="img" aria-label="Klasik koşullanma U-T şeması">
          <rect x="6" y="14" width="90" height="34" rx="8" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="51" y="35" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink)">NU (Zil)</text>
          <text x="112" y="35" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--muted)">+</text>
          <rect x="128" y="14" width="96" height="34" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" />
          <text x="176" y="35" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink)">KSU (Uyarı/Et)</text>
          <line x1="224" y1="31" x2="244" y2="31" stroke="var(--accent)" strokeWidth="1.8" />
          <polygon points="246,31 239,27 239,35" fill="var(--accent)" />
          <rect x="248" y="14" width="86" height="34" rx="8" fill="var(--surface)" stroke="var(--border-strong)" />
          <text x="291" y="35" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink)">KST (Kaygı)</text>

          {/* After conditioning */}
          <line x1="170" y1="54" x2="170" y2="66" stroke="var(--border-strong)" strokeWidth="1.4" strokeDasharray="3 3" />
          <rect x="58" y="68" width="96" height="32" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="106" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">KU (Zil / Tahta)</text>
          <line x1="154" y1="84" x2="188" y2="84" stroke="var(--accent)" strokeWidth="1.8" />
          <polygon points="190,84 183,80 183,88" fill="var(--accent)" />
          <rect x="192" y="68" width="96" height="32" rx="8" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.5" />
          <text x="240" y="88" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">KT (Koşullu Kaygı)</text>
        </svg>
        <p className="text-[11px] m-0 mt-1.5" style={{ color: 'var(--muted)' }}>
          Refleksif ve istemsiz tepki · Zamansal bitişiklik esastır.
        </p>
      </div>

      {/* Panel 2: Edimsel Pekiştirme / Ceza 2x2 */}
      <div
        className="rounded-xl border p-3.5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--gold)' }}>
          2. Edimsel Koşullanma 2×2 Matrisi (Skinner)
        </div>
        <div className="grid grid-cols-[auto_1fr_1fr] gap-1.5 text-[11px]">
          <div />
          <div className="text-center font-semibold" style={{ color: 'var(--success)' }}>
            Davranış ARTAR (↑)
          </div>
          <div className="text-center font-semibold" style={{ color: 'var(--warn)' }}>
            Davranış AZALIR (↓)
          </div>

          <div className="flex items-center font-semibold pr-1" style={{ color: 'var(--muted)' }}>
            Ekle (+)
          </div>
          <div
            className="rounded-lg border p-2"
            style={{ backgroundColor: 'var(--success-soft)', borderColor: 'var(--success)' }}
          >
            <div className="font-bold" style={{ color: 'var(--ink)' }}>Olumlu Pekiştirme</div>
            <div style={{ color: 'var(--ink-secondary)' }}>Övgü / artı puan</div>
          </div>
          <div
            className="rounded-lg border p-2"
            style={{ backgroundColor: 'var(--warn-soft)', borderColor: 'var(--warn)' }}
          >
            <div className="font-bold" style={{ color: 'var(--ink)' }}>I. Tip Ceza</div>
            <div style={{ color: 'var(--ink-secondary)' }}>Azar / ek ödev</div>
          </div>

          <div className="flex items-center font-semibold pr-1" style={{ color: 'var(--muted)' }}>
            Çıkar (−)
          </div>
          <div
            className="rounded-lg border p-2"
            style={{ backgroundColor: 'var(--success-soft)', borderColor: 'var(--success)' }}
          >
            <div className="font-bold" style={{ color: 'var(--ink)' }}>Olumsuz Pekiştirme</div>
            <div style={{ color: 'var(--ink-secondary)' }}>İtici yükü kaldırma</div>
          </div>
          <div
            className="rounded-lg border p-2"
            style={{ backgroundColor: 'var(--warn-soft)', borderColor: 'var(--warn)' }}
          >
            <div className="font-bold" style={{ color: 'var(--ink)' }}>II. Tip Ceza</div>
            <div style={{ color: 'var(--ink-secondary)' }}>Teneffüs / hak alma</div>
          </div>
        </div>
      </div>

      {/* Panel 3: Bandura Karşılıklı Belirleyicilik */}
      <div
        className="rounded-xl border p-3.5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--success)' }}>
          3. Karşılıklı Belirleyicilik (Bandura)
        </div>
        <svg viewBox="0 0 340 120" className="w-full h-auto block" role="img" aria-label="Bandura karşılıklı belirleyicilik üçgeni">
          {/* Double arrows */}
          <line x1="170" y1="36" x2="86" y2="82" stroke="var(--success)" strokeWidth="1.8" />
          <line x1="170" y1="36" x2="254" y2="82" stroke="var(--success)" strokeWidth="1.8" />
          <line x1="104" y1="92" x2="236" y2="92" stroke="var(--success)" strokeWidth="1.8" />
          <text x="170" y="76" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--muted)">
            ⇄ Öz-yeterlik &amp; model alma ⇄
          </text>

          <rect x="108" y="8" width="124" height="34" rx="10" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.4" />
          <text x="170" y="29" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">Kişisel / Bilişsel</text>

          <rect x="12" y="76" width="110" height="34" rx="10" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="67" y="97" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">Çevre</text>

          <rect x="218" y="76" width="110" height="34" rx="10" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.4" />
          <text x="273" y="97" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">Davranış</text>
        </svg>
        <p className="text-[11px] m-0 mt-1" style={{ color: 'var(--muted)' }}>
          Dikkat → Hatırda tutma → Üretme → Güdülenme
        </p>
      </div>

      {/* Panel 4: Gestalt Bütüncül Algı */}
      <div
        className="rounded-xl border p-3.5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="text-[11px] font-bold uppercase tracking-wider mb-2" style={{ color: 'var(--ink)' }}>
          4. Gestalt: Bütüncül Örgütleme &amp; İçgörü
        </div>
        <svg viewBox="0 0 340 120" className="w-full h-auto block" role="img" aria-label="Gestalt yakınlık, benzerlik ve tamamlama ilkeleri">
          {/* Yakınlık */}
          <rect x="8" y="10" width="98" height="82" rx="10" fill="var(--surface)" stroke="var(--border)" />
          <circle cx="32" cy="36" r="5" fill="var(--accent)" />
          <circle cx="48" cy="36" r="5" fill="var(--accent)" />
          <circle cx="32" cy="52" r="5" fill="var(--accent)" />
          <circle cx="48" cy="52" r="5" fill="var(--accent)" />
          <circle cx="72" cy="36" r="5" fill="var(--gold)" />
          <circle cx="88" cy="36" r="5" fill="var(--gold)" />
          <circle cx="72" cy="52" r="5" fill="var(--gold)" />
          <circle cx="88" cy="52" r="5" fill="var(--gold)" />
          <text x="57" y="80" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ink-secondary)">Yakınlık</text>

          {/* Benzerlik */}
          <rect x="121" y="10" width="98" height="82" rx="10" fill="var(--surface)" stroke="var(--border)" />
          {[0, 1, 2, 3].map((c) => (
            <g key={c}>
              <circle cx={142 + c * 18} cy="34" r="5.2" fill="var(--success)" />
              <rect x={137 + c * 18} y="48" width="10" height="10" rx="2" fill="var(--warn)" />
            </g>
          ))}
          <text x="170" y="80" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ink-secondary)">Benzerlik</text>

          {/* Tamamlama */}
          <rect x="234" y="10" width="98" height="82" rx="10" fill="var(--surface)" stroke="var(--border)" />
          <path
            d="M 283 24 A 18 18 0 1 1 267 34"
            fill="none"
            stroke="var(--ink)"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeDasharray="16 9"
          />
          <text x="283" y="80" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ink-secondary)">Tamamlama</text>

          <text x="170" y="110" textAnchor="middle" fontSize="10.3" fill="var(--muted)">
            Bütün, parçaların toplamından farklı ve önceliklidir · “Aha!” içgörüsü
          </text>
        </svg>
      </div>
    </div>
  </VisualCard>
);

/* ==================== 2.3: BİLGİYİ İŞLEME & BİLİŞSEL YÜK MİMARİSİ ==================== */
const LOAD_DETAILS = {
  intrinsic: {
    label: 'Asıl (İçsel) Yük',
    color: 'var(--gold)',
    desc: 'Konunun kendi öğe etkileşiminden ve öğrencinin ön bilgisinden doğar. Kademelendirme ve çözümlü örneklerle yönetilir.',
  },
  extraneous: {
    label: 'Dışsal (Konu Dışı) Yük',
    color: 'var(--warn)',
    desc: 'Gereksiz süsleme, bölünmüş dikkat ve gereksizlik etkisinden doğar. Öğrenmeye katkı vermez; temizlenmelidir.',
  },
  germane: {
    label: 'Etkili (Yapıcı) Yük · 2019',
    color: 'var(--success)',
    desc: 'Sweller vd. (2019): Ayrı bir ek yük değil, kaynakları dışsal yükten kurtarıp şema inşasına yönlendiren süreçtir.',
  },
};

const InfoProcessingCLTVisual: React.FC = () => {
  const [loadKey, setLoadKey] = useState<'intrinsic' | 'extraneous' | 'germane'>('germane');
  const activeLoad = LOAD_DETAILS[loadKey];

  return (
    <VisualCard
      icon={<Layers className="w-4 h-4" />}
      title="Bilgiyi İşleme & Bilişsel Yük Mimarisi"
      subtitle="Atkinson–Shiffrin bellek akışı içinde Baddeley çalışma belleği ve Sweller (2019) bilişsel yük türleri."
      accentVar="var(--accent)"
      accentSoftVar="var(--accent-soft)"
    >
      <svg
        viewBox="0 0 800 226"
        className="w-full h-auto block"
        role="img"
        aria-label="Duyusal kayıt, çalışma belleği bilişsel yük türleri ve uzun süreli bellek mimarisi"
      >
        {/* Stage 1: Sensory Register */}
        <rect
          x="14"
          y="36"
          width="156"
          height="136"
          rx="12"
          fill="var(--bg-soft)"
          stroke="var(--border-strong)"
          strokeWidth="1.5"
        />
        <text x="92" y="60" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">
          Duyusal Kayıt
        </text>
        <text x="92" y="84" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">
          İkonik (görsel): ~0,5 sn
        </text>
        <text x="92" y="102" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">
          Ekoik (işitsel): ~3 sn
        </text>
        <line x1="34" y1="118" x2="150" y2="118" stroke="var(--border)" strokeWidth="1" />
        <text x="92" y="138" textAnchor="middle" fontSize="10" fill="var(--muted)">
          Dikkat edilmeyen bilgi
        </text>
        <text x="92" y="152" textAnchor="middle" fontSize="10" fill="var(--muted)">
          iz bozulmasıyla silinir
        </text>

        {/* Arrow 1 -> 2 */}
        <line x1="170" y1="104" x2="218" y2="104" stroke="var(--accent)" strokeWidth="2.2" />
        <polygon points="222,104 214,99 214,109" fill="var(--accent)" />
        <text x="195" y="94" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent)">
          Dikkat
        </text>

        {/* Stage 2: Working Memory */}
        <rect
          x="224"
          y="16"
          width="318"
          height="176"
          rx="14"
          fill="var(--accent-soft)"
          stroke="var(--accent)"
          strokeWidth="1.8"
        />
        <text x="383" y="40" textAnchor="middle" fontSize="13" fontWeight="700" fill="var(--ink)">
          Çalışma Belleği (Sınırlı Kapasite: 7 ± 2 öğe)
        </text>
        <text x="383" y="56" textAnchor="middle" fontSize="10" fill="var(--muted)">
          Merkezi yönetici · Sesbilgisel · Görsel-uzamsal · Epizodik tampon
        </text>

        {/* 3 Load sub-bars */}
        {[
          { key: 'intrinsic' as const, label: 'Asıl (İçsel)', sub: 'Öğe etkileşimi', x: 238, w: 92, fill: 'var(--gold-soft)', stroke: 'var(--gold)' },
          { key: 'extraneous' as const, label: 'Dışsal Yük', sub: 'Tasarım gürültüsü', x: 337, w: 92, fill: 'var(--warn-soft)', stroke: 'var(--warn)' },
          { key: 'germane' as const, label: 'Etkili Yük', sub: 'Şema inşası (2019)', x: 436, w: 92, fill: 'var(--success-soft)', stroke: 'var(--success)' },
        ].map((ld) => {
          const isSel = loadKey === ld.key;
          return (
            <g
              key={ld.key}
              onClick={() => setLoadKey(ld.key)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={ld.x}
                y="72"
                width={ld.w}
                height="62"
                rx="10"
                fill={ld.fill}
                stroke={ld.stroke}
                strokeWidth={isSel ? 2.4 : 1.2}
              />
              <text
                x={ld.x + ld.w / 2}
                y="98"
                textAnchor="middle"
                fontSize="10.8"
                fontWeight="700"
                fill="var(--ink)"
              >
                {ld.label}
              </text>
              <text
                x={ld.x + ld.w / 2}
                y="116"
                textAnchor="middle"
                fontSize="9.2"
                fill="var(--ink-secondary)"
              >
                {ld.sub}
              </text>
            </g>
          );
        })}

        <text x="383" y="156" textAnchor="middle" fontSize="10.2" fill="var(--ink-secondary)">
          Süre: ~15–30 sn (tekrarsız) · Koruyucu tekrar yetersizdir
        </text>
        <text x="383" y="174" textAnchor="middle" fontSize="9.8" fill="var(--muted)">
          Tıklayarak yük türünün tasarım ilkesini inceleyin
        </text>

        {/* Bidirectional arrows 2 <-> 3 */}
        <line x1="542" y1="90" x2="594" y2="90" stroke="var(--success)" strokeWidth="2.2" />
        <polygon points="598,90 590,85 590,95" fill="var(--success)" />
        <text x="570" y="80" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--success)">
          Kodlama
        </text>

        <line x1="598" y1="122" x2="546" y2="122" stroke="var(--gold)" strokeWidth="2.2" />
        <polygon points="542,122 550,117 550,127" fill="var(--gold)" />
        <text x="570" y="138" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--gold)">
          Geri Getirme
        </text>

        {/* Stage 3: Long-term Memory */}
        <rect
          x="600"
          y="36"
          width="186"
          height="136"
          rx="12"
          fill="var(--success-soft)"
          stroke="var(--success)"
          strokeWidth="1.6"
        />
        <text x="693" y="60" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="var(--ink)">
          Uzun Süreli Bellek
        </text>
        <text x="693" y="76" textAnchor="middle" fontSize="9.8" fill="var(--muted)">
          Pratik olarak sınırsız şema deposu
        </text>
        <rect x="616" y="88" width="154" height="22" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="693" y="103" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ink-secondary)">
          Anlamsal (kavramlar)
        </text>
        <rect x="616" y="114" width="154" height="22" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="693" y="129" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ink-secondary)">
          Epizodik (yaşantılar)
        </text>
        <rect x="616" y="140" width="154" height="22" rx="6" fill="var(--surface)" stroke="var(--border)" />
        <text x="693" y="155" textAnchor="middle" fontSize="10.2" fontWeight="600" fill="var(--ink-secondary)">
          İşlemsel (beceriler)
        </text>

        {/* Bottom strip label */}
        <text x="400" y="214" textAnchor="middle" fontSize="10.2" fill="var(--muted)">
          Kanıta dayalı stratejiler: Aralıklı çalışma (spacing) · Geri getirme uygulaması · Araya serpiştirme (interleaving)
        </text>
      </svg>

      {/* Active Load explanation */}
      <div
        className="mt-3 rounded-xl border px-4 py-3 text-[12.5px] leading-relaxed"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <strong style={{ color: activeLoad.color }}>{activeLoad.label}: </strong>
        <span style={{ color: 'var(--ink-secondary)' }}>{activeLoad.desc}</span>
      </div>
    </VisualCard>
  );
};

export function renderGroup12Visual(unitId: string): React.ReactNode | null {
  switch (unitId) {
    case '1.1':
      return <PhilosophySpectrumVisual />;
    case '1.2':
      return <MacroFoundationsVisual />;
    case '1.3':
      return <HistoryTimelineVisual />;
    case '2.1':
      return <DevelopmentAgeBandVisual />;
    case '2.2':
      return <LearningMechanismsVisual />;
    case '2.3':
      return <InfoProcessingCLTVisual />;
    default:
      return null;
  }
}
