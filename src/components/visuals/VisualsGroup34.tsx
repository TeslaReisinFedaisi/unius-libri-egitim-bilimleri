import React, { useState } from 'react';
import { Compass, Grid2x2, Layers, Network, Workflow } from 'lucide-react';

/* ============================================================================
 * Shared minimalist card shell (strictly flat, Light/Sepia/Dark safe)
 * ============================================================================ */
const VisualCard: React.FC<{
  icon: React.ReactNode;
  tone?: 'accent' | 'gold' | 'success' | 'warn';
  title: string;
  subtitle: string;
  children: React.ReactNode;
}> = ({ icon, tone = 'accent', title, subtitle, children }) => {
  const toneVar =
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
      style={{
        backgroundColor: 'var(--surface)',
        borderColor: 'var(--border)',
      }}
    >
      <div className="flex items-start gap-2.5 mb-4">
        <span
          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5"
          style={{ backgroundColor: toneVar.soft, color: toneVar.fg }}
        >
          {icon}
        </span>
        <div className="min-w-0">
          <h3
            className="font-editorial text-lg font-semibold leading-snug m-0"
            style={{ color: 'var(--ink)' }}
          >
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
 * ÜNİTE 3.1: Posner'ın 5 Program Türü + Taba–Tyler–Demirel Geliştirme Akışı
 * ============================================================================ */
const POSNER_LAYERS = [
  {
    id: 'resmi',
    label: 'Resmî Program',
    short: 'Yazılı, formal metin (MEB kazanımları ve ders planları)',
    detail:
      'Yetkili kurumlarca yayımlanan, hedefleri ve içeriği açıkça yazılmış kılavuz belgedir. Okulda neyin öğretilmesinin amaçlandığını gösterir.',
    tone: 'var(--accent)',
    soft: 'var(--accent-soft)',
  },
  {
    id: 'uygulamadaki',
    label: 'Uygulamadaki Program',
    short: 'Sınıfta fiilen işlenen ve sınavda ölçülen kısım',
    detail:
      'İşlevsel program olarak da anılır. Zaman darlığı, sınav baskısı ve öğretmen tercihleriyle resmî metinden süzülerek sınıfta gerçekten yaşanan programdır.',
    tone: 'var(--success)',
    soft: 'var(--success-soft)',
  },
  {
    id: 'ortuk',
    label: 'Örtük Program',
    short: 'Yazılı olmayan kültür, norm, itaat ve iklim öğrenmeleri',
    detail:
      'Kasıtlı tasarlanmaz; sınıf iklimi, disiplin kuralları ve öğretmen tutumuyla kendiliğinden aktarılır. Çoğu zaman resmî programdan daha kalıcıdır (Jackson; Vallance).',
    tone: 'var(--gold)',
    soft: 'var(--gold-soft)',
  },
  {
    id: 'ihmal',
    label: 'İhmal Edilen Program',
    short: 'Bilinçli ya da bilinçsiz dışarıda bırakılan konular',
    detail:
      'Eisner (1979) tarafından tanımlanmıştır. Öğretilmeyen beceriler ve sessiz geçilen temalar da öğrenciye neyin “önemsiz” olduğuna dair güçlü bir mesaj verir.',
    tone: 'var(--warn)',
    soft: 'var(--warn-soft)',
  },
  {
    id: 'ekstra',
    label: 'Ekstra Program',
    short: 'Ders dışı planlı kulüp, spor ve kültür etkinlikleri',
    detail:
      'Resmî ders saatleri dışında gönüllülük ve ilgi temelli yürütülen planlı okul deneyimleridir; sosyal ve duyuşsal gelişimi destekler.',
    tone: 'var(--ink-secondary)',
    soft: 'var(--bg-soft)',
  },
];

const CurriculumLayersAndFlowVisual: React.FC = () => {
  const [selectedId, setSelectedId] = useState(POSNER_LAYERS[0].id);
  const active = POSNER_LAYERS.find((x) => x.id === selectedId) ?? POSNER_LAYERS[0];

  return (
    <VisualCard
      icon={<Layers className="w-4 h-4" />}
      tone="accent"
      title="Posner’ın 5 Program Türü ve Taba–Tyler–Demirel Akışı"
      subtitle="Katmanlara tıklayarak okulda eşzamanlı işleyen beş programı ve geliştirme yönünü inceleyin."
    >
      {/* Part 1: Posner 5 Layers SVG */}
      <div className="mb-5">
        <svg
          viewBox="0 0 760 112"
          className="w-full h-auto block"
          role="img"
          aria-label="Posner'ın 5 Program Türü Katman Şeması"
        >
          {POSNER_LAYERS.map((layer, idx) => {
            const x = 4 + idx * 151;
            const isSel = layer.id === selectedId;
            return (
              <g
                key={layer.id}
                onClick={() => setSelectedId(layer.id)}
                style={{ cursor: 'pointer' }}
              >
                <rect
                  x={x}
                  y={8}
                  width={136}
                  height={92}
                  rx={12}
                  fill={isSel ? layer.soft : 'var(--bg-soft)'}
                  stroke={isSel ? layer.tone : 'var(--border)'}
                  strokeWidth={isSel ? 2 : 1}
                />
                <circle cx={x + 20} cy={28} r={10} fill={layer.tone} />
                <text
                  x={x + 20}
                  y={32}
                  textAnchor="middle"
                  fontSize="11"
                  fontWeight="700"
                  fill="var(--surface)"
                >
                  {idx + 1}
                </text>
                <text
                  x={x + 12}
                  y={58}
                  fontSize="12"
                  fontWeight="700"
                  fill="var(--ink)"
                >
                  {layer.label.replace(' Program', '')}
                </text>
                <text
                  x={x + 12}
                  y={74}
                  fontSize="10.5"
                  fill="var(--muted)"
                >
                  Program
                </text>
                <text
                  x={x + 12}
                  y={90}
                  fontSize="9.5"
                  fill={isSel ? layer.tone : 'var(--muted)'}
                  fontWeight={isSel ? '600' : '400'}
                >
                  {idx === 0
                    ? 'Yazılı'
                    : idx === 1
                      ? 'Sınıfta'
                      : idx === 2
                        ? 'Görünmez'
                        : idx === 3
                          ? 'Dışarıda'
                          : 'Ders Dışı'}
                </text>
                {idx < POSNER_LAYERS.length - 1 && (
                  <path
                    d={`M ${x + 139} 54 L ${x + 148} 54 M ${x + 144} 50 L ${x + 148} 54 L ${x + 144} 58`}
                    stroke="var(--border-strong)"
                    strokeWidth="1.5"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div
          className="mt-2.5 rounded-xl border px-4 py-3"
          style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
        >
          <div className="flex flex-wrap items-baseline gap-2 mb-1">
            <span className="text-[13px] font-bold" style={{ color: 'var(--ink)' }}>
              {active.label}
            </span>
            <span className="text-[11.5px]" style={{ color: active.tone }}>
              {active.short}
            </span>
          </div>
          <p className="text-[12.5px] leading-relaxed m-0" style={{ color: 'var(--ink-secondary)' }}>
            {active.detail}
          </p>
        </div>
      </div>

      {/* Part 2: Taba - Tyler - Demirel Flow SVG */}
      <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <div
          className="text-[11px] font-semibold uppercase tracking-wider mb-2"
          style={{ color: 'var(--muted)' }}
        >
          Program Geliştirme Yönü Karşılaştırması
        </div>
        <svg
          viewBox="0 0 760 198"
          className="w-full h-auto block"
          role="img"
          aria-label="Tyler, Taba ve Demirel Taba-Tyler program geliştirme akışı"
        >
          {/* Row 1: Tyler */}
          <text x="12" y="28" fontSize="11.5" fontWeight="700" fill="var(--accent)">
            Tyler (1949)
          </text>
          <text x="12" y="42" fontSize="10" fill="var(--muted)">
            Yukarıdan Aşağı
          </text>
          {[
            '3 Kaynak\n(Öğr·Top·Konu)',
            'Felsefe &\nPsikoloji Süzgeci',
            'Yaşantı Seçme\n& Düzenleme',
            'Değerlendirme\n(Sonda)',
          ].map((txt, i) => {
            const x = 128 + i * 158;
            const [l1, l2] = txt.split('\n');
            return (
              <g key={txt}>
                <rect
                  x={x}
                  y={10}
                  width={136}
                  height={44}
                  rx={9}
                  fill="var(--bg-soft)"
                  stroke="var(--accent)"
                  strokeOpacity="0.45"
                  strokeWidth="1.2"
                />
                <text x={x + 68} y={29} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink)">
                  {l1}
                </text>
                <text x={x + 68} y={44} textAnchor="middle" fontSize="9.8" fill="var(--muted)">
                  {l2}
                </text>
                {i < 3 && (
                  <path
                    d={`M ${x + 139} 32 L ${x + 155} 32 M ${x + 150} 28 L ${x + 155} 32 L ${x + 150} 36`}
                    stroke="var(--accent)"
                    strokeWidth="1.4"
                    fill="none"
                  />
                )}
              </g>
            );
          })}

          {/* Row 2: Taba */}
          <text x="12" y="96" fontSize="11.5" fontWeight="700" fill="var(--success)">
            Taba (1962)
          </text>
          <text x="12" y="110" fontSize="10" fill="var(--muted)">
            Aşağıdan Yukarı
          </text>
          {[
            'Öğretmen\nİhtiyaç Tespiti',
            'Hedef &\nİçerik Seçimi',
            'Yaşantı &\nEtkinlik Düzeni',
            'Değerlendirme\n(7. Safha)',
          ].map((txt, i) => {
            const x = 128 + i * 158;
            const [l1, l2] = txt.split('\n');
            return (
              <g key={txt}>
                <rect
                  x={x}
                  y={78}
                  width={136}
                  height={44}
                  rx={9}
                  fill="var(--bg-soft)"
                  stroke="var(--success)"
                  strokeOpacity="0.5"
                  strokeWidth="1.2"
                />
                <text x={x + 68} y={97} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink)">
                  {l1}
                </text>
                <text x={x + 68} y={112} textAnchor="middle" fontSize="9.8" fill="var(--muted)">
                  {l2}
                </text>
                {i < 3 && (
                  <path
                    d={`M ${x + 139} 100 L ${x + 155} 100 M ${x + 150} 96 L ${x + 155} 100 L ${x + 150} 104`}
                    stroke="var(--success)"
                    strokeWidth="1.4"
                    fill="none"
                  />
                )}
              </g>
            );
          })}

          {/* Row 3: Taba-Tyler (Demirel, 1994) */}
          <text x="12" y="164" fontSize="11.5" fontWeight="700" fill="var(--gold)">
            Demirel (1994)
          </text>
          <text x="12" y="178" fontSize="10" fill="var(--muted)">
            Taba–Tyler Sentezi
          </text>
          {[
            'İhtiyaç & Giriş\nDeğerlendirmesi',
            'Amaç + İçerik\n+ Öğrenme Yolu',
            'Süreç İçi Dönüt\n& Düzeltme',
            'Çıkış Değ. &\nDöngüsel Dönüş',
          ].map((txt, i) => {
            const x = 128 + i * 158;
            const [l1, l2] = txt.split('\n');
            return (
              <g key={txt}>
                <rect
                  x={x}
                  y={146}
                  width={136}
                  height={44}
                  rx={9}
                  fill="var(--gold-soft)"
                  stroke="var(--gold)"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                />
                <text x={x + 68} y={165} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="var(--ink)">
                  {l1}
                </text>
                <text x={x + 68} y={180} textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">
                  {l2}
                </text>
                {i < 3 && (
                  <path
                    d={`M ${x + 139} 168 L ${x + 155} 168 M ${x + 150} 164 L ${x + 155} 168 L ${x + 150} 172`}
                    stroke="var(--gold)"
                    strokeWidth="1.4"
                    fill="none"
                  />
                )}
              </g>
            );
          })}
          {/* Feedback return line on Demirel */}
          <path
            d="M 670 190 L 670 196 L 196 196 L 196 190"
            stroke="var(--gold)"
            strokeWidth="1.2"
            strokeDasharray="4 3"
            fill="none"
          />
        </svg>
      </div>
    </VisualCard>
  );
};

/* ============================================================================
 * ÜNİTE 3.2: Etkileşimli Yenilenmiş Bloom + İçerik Düzenleme Mini SVG'leri
 * ============================================================================ */
const BLOOM_LEVELS = [
  {
    step: 1,
    name: 'Hatırlama',
    en: 'Remember',
    old: 'Bilgi',
    verbs: 'Tanımlar, listeler, eşleştirir, sıralar, hatırlar',
    example: '“Formal ve informal eğitimin tanımlarını sıralar.”',
    band: 'LOTS',
  },
  {
    step: 2,
    name: 'Anlama',
    en: 'Understand',
    old: 'Kavrama',
    verbs: 'Açıklar, özetler, yorumlar, örneklendirir, sınıflandırır',
    example: '“Olumsuz pekiştirme ile ceza arasındaki farkı kendi cümleleriyle açıklar.”',
    band: 'LOTS',
  },
  {
    step: 3,
    name: 'Uygulama',
    en: 'Apply',
    old: 'Uygulama',
    verbs: 'Uygular, çözer, kullanır, çizer, hesaplar',
    example: '“Verilen ham tablodan uygun ölçekle doğru sütun grafiği çizer.”',
    band: 'LOTS',
  },
  {
    step: 4,
    name: 'Çözümleme',
    en: 'Analyze',
    old: 'Analiz',
    verbs: 'Karşılaştırır, ayrıştırır, ilişkilendirir, nedenini inceler',
    example: '“Medyadaki iki grafiğin ölçek hatalarını ve veri yanlılıklarını ayrıştırır.”',
    band: 'HOTS',
  },
  {
    step: 5,
    name: 'Değerlendirme',
    en: 'Evaluate',
    old: 'Sentez (yer değişti)',
    verbs: 'Eleştirir, yargılar, savunur, ölçüt uygular, karar verir',
    example: '“İki haber grafiğini doğruluk ve açıklık ölçütleriyle gerekçeli biçimde seçer.”',
    band: 'HOTS',
  },
  {
    step: 6,
    name: 'Yaratma',
    en: 'Create',
    old: 'Değerlendirme (yer değişti)',
    verbs: 'Tasarlar, üretir, kurgular, bütünleştirir, önerir',
    example: '“Karmaşık okul verisinden özgün bir görselleştirme ve sunum tasarımı üretir.”',
    band: 'HOTS',
  },
];

const KNOWLEDGE_DIMS = [
  { id: 'F', label: 'Olgusal', desc: 'Temel terimler, semboller ve somut ayrıntılar.' },
  { id: 'C', label: 'Kavramsal', desc: 'Sınıflamalar, ilkeler, genellemeler ve kuramlar.' },
  { id: 'P', label: 'İşlemsel', desc: 'Bir işi yapma yöntemleri, teknikleri ve ölçütleri.' },
  { id: 'M', label: 'Biliş Üstü', desc: 'Kendi öğrenme stratejileri ve sınırlarının farkındalığı.' },
];

const BloomAndContentVisual: React.FC = () => {
  const [step, setStep] = useState(4);
  const [kdim, setKdim] = useState('M');
  const active = BLOOM_LEVELS[step - 1];
  const activeK = KNOWLEDGE_DIMS.find((k) => k.id === kdim) ?? KNOWLEDGE_DIMS[3];

  const barColors = [
    'var(--muted)',
    'var(--ink-secondary)',
    'var(--success)',
    'var(--gold)',
    'var(--warn)',
    'var(--accent)',
  ];

  return (
    <VisualCard
      icon={<Layers className="w-4 h-4" />}
      tone="gold"
      title="Yenilenmiş Bloom Taksonomisi (2001) ve İçerik Düzenleme"
      subtitle="Bilişsel basamağa ve bilgi boyutuna tıklayarak iki boyutlu yapıyı ve 4 içerik modelini inceleyin."
    >
      {/* Interactive 6-step Bloom selector */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2 mb-3">
        {BLOOM_LEVELS.map((lvl, idx) => {
          const sel = lvl.step === step;
          return (
            <button
              key={lvl.step}
              type="button"
              onClick={() => setStep(lvl.step)}
              className="rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer"
              style={{
                backgroundColor: sel ? barColors[idx] : 'var(--bg-soft)',
                borderColor: sel ? barColors[idx] : 'var(--border)',
                color: sel ? 'var(--surface)' : 'var(--ink)',
              }}
            >
              <div className="font-mono-code text-[10px] opacity-85">
                {lvl.step} · {lvl.band}
              </div>
              <div className="font-semibold text-[12.5px] mt-0.5 leading-tight">{lvl.name}</div>
            </button>
          );
        })}
      </div>

      {/* Knowledge Dimension compact pills */}
      <div className="flex flex-wrap items-center gap-1.5 mb-3">
        <span className="text-[11px] font-semibold mr-1" style={{ color: 'var(--muted)' }}>
          Bilgi Boyutu:
        </span>
        {KNOWLEDGE_DIMS.map((k) => {
          const sel = k.id === kdim;
          return (
            <button
              key={k.id}
              type="button"
              onClick={() => setKdim(k.id)}
              className="px-2.5 py-1 rounded-lg border text-[11.5px] font-medium cursor-pointer transition-colors"
              style={{
                backgroundColor: sel ? 'var(--gold-soft)' : 'transparent',
                borderColor: sel ? 'var(--gold)' : 'var(--border)',
                color: sel ? 'var(--ink)' : 'var(--muted)',
              }}
            >
              {k.label}
            </button>
          );
        })}
      </div>

      <div
        className="rounded-xl border p-3.5 space-y-1.5 mb-5"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="flex flex-wrap items-baseline gap-2">
          <h4 className="font-editorial text-lg font-semibold m-0" style={{ color: 'var(--ink)' }}>
            {active.step}. {active.name} ({active.en})
          </h4>
          <span
            className="text-[10.5px] font-medium px-2 py-0.5 rounded-full"
            style={{ backgroundColor: 'var(--surface)', color: 'var(--muted)', border: '1px solid var(--border)' }}
          >
            1956: {active.old}
          </span>
        </div>
        <p className="text-[12.5px] m-0" style={{ color: 'var(--ink-secondary)' }}>
          <strong style={{ color: 'var(--ink)' }}>Eylem fiilleri: </strong>
          {active.verbs}
        </p>
        <p className="text-[12.5px] italic m-0" style={{ color: 'var(--muted)' }}>
          Örnek kazanım: {active.example}
        </p>
        <p className="text-[11.5px] m-0 pt-1.5 border-t" style={{ borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}>
          <strong style={{ color: 'var(--gold)' }}>{activeK.label} Bilgi: </strong>
          {activeK.desc}
        </p>
      </div>

      {/* 4 Content Organization Mini SVGs */}
      <div className="pt-4 border-t" style={{ borderColor: 'var(--border)' }}>
        <div
          className="text-[11px] font-semibold uppercase tracking-wider mb-2.5"
          style={{ color: 'var(--muted)' }}
        >
          4 Temel İçerik Düzenleme Yaklaşımı
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
          {/* Doğrusal */}
          <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            <svg viewBox="0 0 150 64" className="w-full h-auto block mb-1.5" aria-label="Doğrusal yaklaşım">
              {[0, 1, 2, 3].map((i) => (
                <g key={i}>
                  <rect x={6 + i * 37} y={20} width={26} height={24} rx={5} fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.4" />
                  <text x={19 + i * 37} y={36} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">{i + 1}</text>
                  {i < 3 && <path d={`M ${34 + i * 37} 32 L ${41 + i * 37} 32`} stroke="var(--accent)" strokeWidth="1.4" />}
                </g>
              ))}
            </svg>
            <div className="text-[12px] font-bold" style={{ color: 'var(--ink)' }}>Doğrusal</div>
            <div className="text-[10.5px] leading-snug" style={{ color: 'var(--muted)' }}>Sıkı ön koşul sırası</div>
          </div>

          {/* Sarmal */}
          <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            <svg viewBox="0 0 150 64" className="w-full h-auto block mb-1.5" aria-label="Sarmal yaklaşım">
              <path
                d="M 75 34 C 75 26, 86 26, 86 34 C 86 44, 62 46, 62 32 C 62 16, 98 14, 100 34 C 102 54, 48 56, 46 31 C 44 10, 112 6, 116 34"
                fill="none"
                stroke="var(--success)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <circle cx="75" cy="34" r="3" fill="var(--success)" />
            </svg>
            <div className="text-[12px] font-bold" style={{ color: 'var(--ink)' }}>Sarmal</div>
            <div className="text-[10.5px] leading-snug" style={{ color: 'var(--muted)' }}>Tekrarla genişleyen kapsam</div>
          </div>

          {/* Modüler */}
          <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            <svg viewBox="0 0 150 64" className="w-full h-auto block mb-1.5" aria-label="Modüler yaklaşım">
              {['M1', 'M2', 'M3', 'M4'].map((lbl, i) => {
                const col = i % 2;
                const row = Math.floor(i / 2);
                return (
                  <g key={lbl}>
                    <rect x={24 + col * 54} y={8 + row * 26} width={46} height={21} rx={5} fill="var(--surface)" stroke="var(--gold)" strokeWidth="1.4" />
                    <text x={47 + col * 54} y={22 + row * 26} textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">{lbl}</text>
                  </g>
                );
              })}
            </svg>
            <div className="text-[12px] font-bold" style={{ color: 'var(--ink)' }}>Modüler</div>
            <div className="text-[10.5px] leading-snug" style={{ color: 'var(--muted)' }}>Bağımsız, esnek sıra</div>
          </div>

          {/* Piramitsel */}
          <div className="rounded-xl border p-3" style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}>
            <svg viewBox="0 0 150 64" className="w-full h-auto block mb-1.5" aria-label="Piramitsel yaklaşım">
              <polygon points="75,6 126,56 24,56" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.4" />
              <line x1="40" y1="40" x2="110" y2="40" stroke="var(--warn)" strokeWidth="1" strokeDasharray="3 2" />
              <line x1="56" y1="24" x2="94" y2="24" stroke="var(--warn)" strokeWidth="1" strokeDasharray="3 2" />
              <text x="75" y="52" textAnchor="middle" fontSize="8.5" fontWeight="600" fill="var(--ink)">Ortak Taban</text>
              <text x="75" y="21" textAnchor="middle" fontSize="7.8" fontWeight="600" fill="var(--warn)">Uzmanlaşma</text>
            </svg>
            <div className="text-[12px] font-bold" style={{ color: 'var(--ink)' }}>Piramitsel</div>
            <div className="text-[10.5px] leading-snug" style={{ color: 'var(--muted)' }}>Daralan tekil uzmanlık</div>
          </div>
        </div>
      </div>
    </VisualCard>
  );
};

/* ============================================================================
 * ÜNİTE 4.1: Öğretim Stratejileri Spektrumu + Temel İlkeler
 * ============================================================================ */
const CORE_PRINCIPLES = [
  'Hedefe Görelik',
  'Öğrenciye Görelik',
  'Yaşama Yakınlık',
  'Somuttan Soyuta',
  'Bilinenden Bilinmeyene',
  'Kolaydan Zora',
  'Yakından Uzağa',
  'Açıklık',
  'Etkin Katılım',
  'Güncellik',
  'Ekonomiklik',
  'Bütünlük',
  'Sosyallik',
  'Güvence Altına Alma',
];

const TeachingStrategiesSpectrumVisual: React.FC = () => {
  return (
    <VisualCard
      icon={<Compass className="w-4 h-4" />}
      tone="success"
      title="Öğretim Stratejileri Spektrumu ve Temel İlkeler"
      subtitle="Öğretmen merkezli organize aktarımdan öğrenci merkezli bilimsel problem çözmeye rol dengesi."
    >
      <svg
        viewBox="0 0 760 218"
        className="w-full h-auto block"
        role="img"
        aria-label="Sunuş, Buluş ve Araştırma-İnceleme öğretim stratejileri spektrumu"
      >
        {/* Top Axis Labels */}
        <text x="20" y="18" fontSize="11" fontWeight="700" fill="var(--accent)">
          ← Öğretmen Kontrolü Yüksek
        </text>
        <text x="740" y="18" textAnchor="end" fontSize="11" fontWeight="700" fill="var(--success)">
          Öğrenci Özerkliği Yüksek →
        </text>

        {/* Continuous Role Balance Bar */}
        <rect x="20" y="28" width="234" height="14" rx="7" fill="var(--accent)" fillOpacity="0.82" />
        <rect x="263" y="28" width="234" height="14" rx="7" fill="var(--gold)" fillOpacity="0.85" />
        <rect x="506" y="28" width="234" height="14" rx="7" fill="var(--success)" fillOpacity="0.85" />

        {/* 3 Strategy Cards */}
        {[
          {
            x: 20,
            color: 'var(--accent)',
            soft: 'var(--accent-soft)',
            title: 'Sunuş Yoluyla Öğretim',
            author: 'David Ausubel',
            logic: 'Tümdengelim (Genel → Örnek)',
            bloom: 'Bilgi · Kavrama (Anlamlı Öğrenme)',
            teacher: 'Organize eder, ön düzenleyici verir',
            student: 'Etkileşimle anlamlandırır',
            pctTeacher: 72,
          },
          {
            x: 263,
            color: 'var(--gold)',
            soft: 'var(--gold-soft)',
            title: 'Buluş Yoluyla Öğretim',
            author: 'Jerome Bruner',
            logic: 'Tümevarım (Örnek/Zıt → İlke)',
            bloom: 'Kavrama · Uygulama · Analiz',
            teacher: 'Örnek ve yönlendirici soru sunar',
            student: 'İlkeyi kendisi keşfeder',
            pctTeacher: 45,
          },
          {
            x: 506,
            color: 'var(--success)',
            soft: 'var(--success-soft)',
            title: 'Araştırma–İnceleme',
            author: 'John Dewey',
            logic: 'Çift Yönlü (Bilimsel Döngü)',
            bloom: 'Uygulama · Değerlendirme · Yaratma',
            teacher: 'Yöntem danışmanı & rehber',
            student: 'Hipotez kurar, veri toplar, sınar',
            pctTeacher: 22,
          },
        ].map((s) => (
          <g key={s.title}>
            <rect
              x={s.x}
              y={54}
              width="234"
              height="156"
              rx="12"
              fill="var(--bg-soft)"
              stroke={s.color}
              strokeOpacity="0.5"
              strokeWidth="1.3"
            />
            <rect x={s.x} y={54} width="234" height="38" rx="12" fill={s.soft} />
            <text x={s.x + 14} y={71} fontSize="12" fontWeight="700" fill="var(--ink)">
              {s.title}
            </text>
            <text x={s.x + 14} y={85} fontSize="10" fontWeight="600" fill={s.color}>
              {s.author}
            </text>

            <text x={s.x + 14} y={108} fontSize="10" fontWeight="700" fill="var(--ink)">
              Akıl yürütme:
            </text>
            <text x={s.x + 14} y={121} fontSize="10" fill="var(--ink-secondary)">
              {s.logic}
            </text>

            <text x={s.x + 14} y={138} fontSize="10" fontWeight="700" fill="var(--ink)">
              Öğretmen / Öğrenci:
            </text>
            <text x={s.x + 14} y={151} fontSize="9.8" fill="var(--ink-secondary)">
              • {s.teacher}
            </text>
            <text x={s.x + 14} y={164} fontSize="9.8" fill="var(--ink-secondary)">
              • {s.student}
            </text>

            {/* Mini ratio bar */}
            <rect x={s.x + 14} y={176} width="206" height="8" rx="4" fill="var(--surface)" stroke="var(--border)" strokeWidth="0.8" />
            <rect x={s.x + 14} y={176} width={2.06 * s.pctTeacher} height="8" rx="4" fill={s.color} />
            <text x={s.x + 14} y={198} fontSize="9.2" fill="var(--muted)">
              Öğretmen %{s.pctTeacher} · Öğrenci %{100 - s.pctTeacher}
            </text>
          </g>
        ))}
      </svg>

      {/* Compact 14 Principles strip */}
      <div className="mt-4 pt-3.5 border-t" style={{ borderColor: 'var(--border)' }}>
        <div
          className="text-[10.5px] font-semibold uppercase tracking-wider mb-2"
          style={{ color: 'var(--muted)' }}
        >
          Karara Yön Veren 14 Öğretim İlkesi
        </div>
        <div className="flex flex-wrap gap-1.5">
          {CORE_PRINCIPLES.map((p) => (
            <span
              key={p}
              className="text-[11px] px-2.5 py-1 rounded-full border"
              style={{
                backgroundColor: 'var(--bg-soft)',
                borderColor: 'var(--border)',
                color: 'var(--ink-secondary)',
              }}
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </VisualCard>
  );
};

/* ============================================================================
 * ÜNİTE 4.2: Yöntem ve Çağdaş Modeller 4 Kadran Matrisi
 * ============================================================================ */
const MATRIX_NODES = [
  {
    id: 'tam',
    name: 'Tam Öğrenme',
    kind: 'Model',
    x: 195,
    y: 92,
    tone: 'var(--accent)',
    note: 'Carroll · Bloom · Guskey — İzleme testi, bireyselleştirilmiş ek öğretim ve zenginleştirme döngüsü.',
  },
  {
    id: 'goster',
    name: 'Gösterip Yaptırma',
    kind: 'Yöntem',
    x: 145,
    y: 140,
    tone: 'var(--ink-secondary)',
    note: 'Beceri önce öğretmence doğru sergilenir; öğrenci bireysel uygulayıp anında düzeltici dönüt alır.',
  },
  {
    id: 'mikro',
    name: 'Mikro Öğretim',
    kind: 'Teknik',
    x: 295,
    y: 150,
    tone: 'var(--gold)',
    note: 'Allen (1960’lar) — Küçültülmüş sınıf, süre ve konuda öğret–dönüt al–yeniden öğret döngüsü.',
  },
  {
    id: 'ornek',
    name: 'Örnek Olay',
    kind: 'Yöntem',
    x: 475,
    y: 112,
    tone: 'var(--success)',
    note: 'Gerçek/gerçeğe yakın bir vakanın bireysel ya da küçük grupta neden–nasıl–sonuç analizi.',
  },
  {
    id: 'ters',
    name: 'Ters Yüz Sınıf',
    kind: 'Model',
    x: 590,
    y: 150,
    tone: 'var(--warn)',
    note: 'Bergmann & Sams (2012) — Ders öncesi bireysel izleme; sınıf içi aktif analiz ve uygulama.',
  },
  {
    id: 'problem',
    name: 'Problem Çözme',
    kind: 'Yöntem',
    x: 635,
    y: 95,
    tone: 'var(--success)',
    note: 'Gerçek yaşam güçlüğüne veri toplama, karşılaştırma ve değerlendirmeyle çözüm üretimi.',
  },
  {
    id: 'istasyon',
    name: 'İstasyon',
    kind: 'Teknik',
    x: 155,
    y: 222,
    tone: 'var(--gold)',
    note: 'Dönüşümlü görev masalarında ortak ürüne yapılandırılmış grup katkısı.',
  },
  {
    id: 'sapka',
    name: 'Altı Şapka',
    kind: 'Teknik',
    x: 292,
    y: 256,
    tone: 'var(--accent)',
    note: 'de Bono (1985) — Veri, duygu, risk, fayda, yaratıcılık ve süreç perspektiflerini sırayla işletme.',
  },
  {
    id: 'akvaryum',
    name: 'Akvaryum',
    kind: 'Teknik',
    x: 195,
    y: 282,
    tone: 'var(--ink-secondary)',
    note: 'İç çember tartışırken dış çemberin gözlem yapıp not ve dönüt verdiği yapılandırılmış tartışma.',
  },
  {
    id: 'pbl',
    name: 'Proje Tabanlı (PBL)',
    kind: 'Model',
    x: 595,
    y: 255,
    tone: 'var(--success)',
    note: 'Disiplinler arası, uzun dönemli gerçek yaşam ürünü; süreç + ürün birlikte (portfolyo) değerlendirilir.',
  },
  {
    id: 'beyin',
    name: 'Beyin Fırtınası',
    kind: 'Teknik',
    x: 475,
    y: 295,
    tone: 'var(--gold)',
    note: 'Osborn (1953) — Erken eleştiriyi erteleyerek grupça yaratıcı fikir üretimi ve ardından eleme.',
  },
  {
    id: 'halka',
    name: 'Konuşma Halkası',
    kind: 'Teknik',
    x: 515,
    y: 215,
    tone: 'var(--warn)',
    note: 'Duygu, değer ve kişisel deneyimlerin yargılanmadan paylaşıldığı duyuşsal çember etkileşimi.',
  },
];

const MethodsQuadrantVisual: React.FC = () => {
  const [activeId, setActiveId] = useState('pbl');
  const active = MATRIX_NODES.find((n) => n.id === activeId) ?? MATRIX_NODES[0];

  return (
    <VisualCard
      icon={<Grid2x2 className="w-4 h-4" />}
      tone="warn"
      title="Öğretim Yöntem ve Çağdaş Modeller 4 Kadran Matrisi"
      subtitle="Düğüm seçerek her yöntemin, tekniğin ve modelin etkileşim eksenindeki yerini görün."
    >
      <svg
        viewBox="0 0 760 364"
        className="w-full h-auto block"
        role="img"
        aria-label="Yapılandırılmış ile Problem/Proje Odaklı ve Bireysel ile İşbirlikli 4 kadran matrisi"
      >
        {/* 4 Quadrant Backgrounds */}
        <rect x="44" y="34" width="334" height="142" rx="10" fill="var(--bg-soft)" stroke="var(--border)" />
        <rect x="382" y="34" width="334" height="142" rx="10" fill="var(--gold-soft)" fillOpacity="0.45" stroke="var(--border)" />
        <rect x="44" y="180" width="334" height="150" rx="10" fill="var(--accent-soft)" fillOpacity="0.45" stroke="var(--border)" />
        <rect x="382" y="180" width="334" height="150" rx="10" fill="var(--success-soft)" fillOpacity="0.55" stroke="var(--border)" />

        {/* Quadrant Titles */}
        <text x="58" y="54" fontSize="10" fontWeight="700" fill="var(--muted)">
          YAPILANDIRILMIŞ · BİREYSEL
        </text>
        <text x="702" y="54" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--gold)">
          PROBLEM ODAKLI · BİREYSEL / HİBRİT
        </text>
        <text x="58" y="319" fontSize="10" fontWeight="700" fill="var(--accent)">
          YAPILANDIRILMIŞ · İŞBİRLİKLİ
        </text>
        <text x="702" y="319" textAnchor="end" fontSize="10" fontWeight="700" fill="var(--success)">
          PROJE / KEŞİF ODAKLI · İŞBİRLİKLİ
        </text>

        {/* Crosshair axes */}
        <line x1="380" y1="24" x2="380" y2="342" stroke="var(--border-strong)" strokeWidth="1.5" />
        <line x1="34" y1="178" x2="726" y2="178" stroke="var(--border-strong)" strokeWidth="1.5" />

        {/* Axis labels */}
        <text x="380" y="18" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
          BİREYSEL USTALIK
        </text>
        <text x="380" y="357" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
          İŞBİRLİKLİ ETKİLEŞİM
        </text>
        <text x="16" y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)" transform="rotate(-90 16 178)">
          YAPILANDIRILMIŞ
        </text>
        <text x="744" y="178" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)" transform="rotate(90 744 178)">
          PROBLEM / PROJE ODAKLI
        </text>

        {/* Plotted Nodes */}
        {MATRIX_NODES.map((n) => {
          const sel = n.id === activeId;
          const w = Math.max(92, n.name.length * 6.8 + 18);
          return (
            <g
              key={n.id}
              onClick={() => setActiveId(n.id)}
              style={{ cursor: 'pointer' }}
            >
              <rect
                x={n.x - w / 2}
                y={n.y - 14}
                width={w}
                height={28}
                rx={14}
                fill={sel ? n.tone : 'var(--surface)'}
                stroke={n.tone}
                strokeWidth={sel ? 2 : 1.2}
              />
              <text
                x={n.x}
                y={n.y + 4}
                textAnchor="middle"
                fontSize="10.5"
                fontWeight="600"
                fill={sel ? 'var(--surface)' : 'var(--ink)'}
              >
                {n.name}
              </text>
            </g>
          );
        })}
      </svg>

      <div
        className="mt-3 rounded-xl border px-4 py-3 flex flex-wrap items-baseline gap-x-2.5 gap-y-1"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <span className="text-[13px] font-bold" style={{ color: 'var(--ink)' }}>
          {active.name}
        </span>
        <span
          className="text-[10.5px] font-semibold px-2 py-0.5 rounded-full"
          style={{ backgroundColor: 'var(--surface)', color: active.tone, border: '1px solid var(--border)' }}
        >
          {active.kind}
        </span>
        <span className="text-[12.5px] w-full sm:w-auto sm:flex-1" style={{ color: 'var(--ink-secondary)' }}>
          {active.note}
        </span>
      </div>
    </VisualCard>
  );
};

/* ============================================================================
 * ÜNİTE 4.3: ADDIE Döngüsü + Gagné'nin 9 Öğretim Durumu 3 Fazlı Akışı
 * ============================================================================ */
const ADDIE_NODES = [
  { key: 'A', label: 'Analiz', sub: 'İhtiyaç & Öğrenen', cx: 200, cy: 40, color: 'var(--accent)' },
  { key: 'D', label: 'Tasarım', sub: 'Hedef & Strateji', cx: 325, cy: 132, color: 'var(--gold)' },
  { key: 'D2', label: 'Geliştirme', sub: 'Materyal Üretimi', cx: 272, cy: 210, color: 'var(--success)' },
  { key: 'I', label: 'Uygulama', sub: 'Sunum & LMS', cx: 128, cy: 210, color: 'var(--warn)' },
];

const GAGNE_PHASES = [
  {
    phase: 'Faz 1 · Hazırlık',
    color: 'var(--accent)',
    soft: 'var(--accent-soft)',
    events: [
      { n: 1, t: 'Dikkat çekme', p: 'Alıcı uyarımı' },
      { n: 2, t: 'Hedeften haberdar etme', p: 'Beklenti & güdü' },
      { n: 3, t: 'Ön bilgileri hatırlatma', p: 'Şema aktivasyonu' },
    ],
  },
  {
    phase: 'Faz 2 · Edinme ve Performans',
    color: 'var(--gold)',
    soft: 'var(--gold-soft)',
    events: [
      { n: 4, t: 'İçeriği sunma', p: 'Seçici algı' },
      { n: 5, t: 'Rehberlik sağlama', p: 'Anlamsal kodlama' },
      { n: 6, t: 'Performansı çıkarma', p: 'Tepki üretimi' },
      { n: 7, t: 'Dönüt verme', p: 'Biçimlendirici düzeltme' },
    ],
  },
  {
    phase: 'Faz 3 · Aktarım ve Kalıcılık',
    color: 'var(--success)',
    soft: 'var(--success-soft)',
    events: [
      { n: 8, t: 'Performansı değ.', p: 'İpuçsuz ölçüt testi' },
      { n: 9, t: 'Kalıcılık ve transfer', p: 'Yeni bağlama genelleme' },
    ],
  },
];

const AddieAndGagneVisual: React.FC = () => {
  return (
    <VisualCard
      icon={<Workflow className="w-4 h-4" />}
      tone="accent"
      title="ADDIE Döngüsü ve Gagné’nin 9 Öğretim Durumu"
      subtitle="Makro tasarım döngüsü (üstte) ve tekil ders içindeki 3 fazlı bilişsel işleme akışı (altta)."
    >
      <div className="grid md:grid-cols-12 gap-4 items-center">
        {/* Left: ADDIE Cycle SVG */}
        <div className="md:col-span-5">
          <div
            className="text-[11px] font-semibold uppercase tracking-wider mb-2 text-center"
            style={{ color: 'var(--muted)' }}
          >
            ADDIE Döngüsel Şemsiyesi
          </div>
          <svg
            viewBox="0 0 400 248"
            className="w-full h-auto block"
            role="img"
            aria-label="ADDIE döngüsel öğretim tasarımı şeması"
          >
            {/* Outer connecting circle */}
            <ellipse
              cx="200"
              cy="132"
              rx="125"
              ry="92"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />

            {/* Bidirectional spokes to center E */}
            {ADDIE_NODES.map((n) => (
              <line
                key={`line-${n.key}`}
                x1="200"
                y1="132"
                x2={n.cx}
                y2={n.cy}
                stroke="var(--border-strong)"
                strokeWidth="1.3"
              />
            ))}

            {/* Center Evaluation Hub */}
            <circle cx="200" cy="132" r="40" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="2" />
            <text x="200" y="129" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">
              E
            </text>
            <text x="200" y="144" textAnchor="middle" fontSize="9.8" fontWeight="600" fill="var(--accent)">
              Değerlendirme
            </text>

            {/* 3-line subtitle spacing safe for A/D/D2/I */}
            {ADDIE_NODES.map((n) => (
              <g key={n.key}>
                <rect
                  x={n.cx - 58}
                  y={n.cy - 22}
                  width="116"
                  height="44"
                  rx="11"
                  fill="var(--surface)"
                  stroke={n.color}
                  strokeWidth="1.6"
                />
                <text x={n.cx} y={n.cy - 3} textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">
                  {n.key === 'D2' ? 'D' : n.key} · {n.label}
                </text>
                <text x={n.cx} y={n.cy + 12} textAnchor="middle" fontSize="9.4" fill="var(--muted)">
                  {n.sub}
                </text>
              </g>
            ))}
          </svg>
        </div>

        {/* Right: Gagné 9 Events 3-Phase Flow */}
        <div className="md:col-span-7 md:border-l md:pl-4" style={{ borderColor: 'var(--border)' }}>
          <div
            className="text-[11px] font-semibold uppercase tracking-wider mb-2.5 flex items-center gap-1.5"
            style={{ color: 'var(--muted)' }}
          >
            <Network className="w-3.5 h-3.5" />
            <span>Gagné’nin 9 Öğretim Durumu (3 Fazlı Mikro Akış)</span>
          </div>

          <div className="space-y-2.5">
            {GAGNE_PHASES.map((ph) => (
              <div
                key={ph.phase}
                className="rounded-xl border p-3"
                style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
              >
                <div
                  className="text-[11px] font-bold mb-2"
                  style={{ color: ph.color }}
                >
                  {ph.phase}
                </div>
                <div className="grid sm:grid-cols-2 gap-1.5">
                  {ph.events.map((ev) => (
                    <div
                      key={ev.n}
                      className="flex items-start gap-2 rounded-lg border px-2.5 py-1.5"
                      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
                    >
                      <span
                        className="w-5 h-5 rounded-full text-[10.5px] font-mono-code font-bold flex items-center justify-center shrink-0 mt-0.5"
                        style={{ backgroundColor: ph.soft, color: ph.color }}
                      >
                        {ev.n}
                      </span>
                      <div className="min-w-0">
                        <div className="text-[11.8px] font-semibold leading-tight" style={{ color: 'var(--ink)' }}>
                          {ev.t}
                        </div>
                        <div className="text-[10.3px] leading-tight mt-0.5" style={{ color: 'var(--muted)' }}>
                          {ev.p}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </VisualCard>
  );
};

/* ============================================================================
 * Group 3–4 Visual Dispatcher
 * ============================================================================ */
export function renderGroup34Visual(unitId: string): React.ReactNode | null {
  switch (unitId) {
    case '3.1':
      return <CurriculumLayersAndFlowVisual />;
    case '3.2':
      return <BloomAndContentVisual />;
    case '4.1':
      return <TeachingStrategiesSpectrumVisual />;
    case '4.2':
      return <MethodsQuadrantVisual />;
    case '4.3':
      return <AddieAndGagneVisual />;
    default:
      return null;
  }
}
