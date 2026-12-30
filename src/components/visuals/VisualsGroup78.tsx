import React, { useState } from 'react';
import {
  Building2,
  Compass,
  Cpu,
  GitBranch,
  Landmark,
  Network,
} from 'lucide-react';

/* ==================== ORTAK KART ÇERÇEVESİ ==================== */
interface VisualCardProps {
  icon: React.ReactNode;
  accentVar?: '--accent' | '--gold' | '--success' | '--warn';
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

const VisualCard: React.FC<VisualCardProps> = ({
  icon,
  accentVar = '--accent',
  title,
  subtitle,
  children,
}) => (
  <figure
    className="my-7 rounded-2xl border p-5 sm:p-6 no-print"
    style={{
      backgroundColor: 'var(--surface)',
      borderColor: `color-mix(in srgb, var(${accentVar}) 28%, var(--border))`,
      boxShadow: 'var(--shadow-sm)',
    }}
  >
    <div className="flex items-center gap-2.5 mb-4">
      <span
        className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0"
        style={{
          backgroundColor: `var(${accentVar}-soft)`,
          color: `var(${accentVar})`,
        }}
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
        <p className="text-[11.5px] m-0 mt-0.5" style={{ color: 'var(--muted)' }}>
          {subtitle}
        </p>
      </div>
    </div>
    {children}
  </figure>
);

/* ==================== ÜNİTE 7.1: ÖRGÜT KURAMLARI & LİDERLİK ==================== */
const OrgAndLeadershipVisual: React.FC = () => (
  <VisualCard
    icon={<Building2 className="w-4 h-4" />}
    accentVar="--accent"
    title="Örgüt Kuramları Evrimi ve Liderlik Modelleri"
    subtitle="Klasik düzenden açık sistem döngüsüne geçiş ve dört çağdaş okul liderliği odağı."
  >
    <svg
      viewBox="0 0 760 280"
      className="w-full h-auto block"
      role="img"
      aria-label="Örgüt kuramları evrimi ve açık sistem döngüsü şeması"
    >
      <defs>
        <marker
          id="g78-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--border-strong)" />
        </marker>
        <marker
          id="g78-arrow-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Üst bölüm etiketi */}
      <text
        x="16"
        y="20"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.06em"
        fill="var(--muted)"
      >
        ÖRGÜT KURAMLARININ EVRİMİ
      </text>

      {/* 1. Klasik */}
      <rect
        x="16"
        y="32"
        width="168"
        height="112"
        rx="12"
        fill="var(--bg-soft)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <rect x="16" y="32" width="168" height="28" rx="12" fill="var(--warn-soft)" />
      <rect x="16" y="48" width="168" height="12" fill="var(--warn-soft)" />
      <text x="100" y="51" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Klasik (1920–30)
      </text>
      <text x="100" y="80" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
        Taylor · Fayol · Weber
      </text>
      <text x="100" y="98" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">
        Gulick &amp; Urwick (POSDCORB)
      </text>
      <text x="100" y="122" textAnchor="middle" fontSize="10" fill="var(--muted)">
        Yapı, kural · “İnsansız örgüt”
      </text>

      {/* Ok 1 -> 2 */}
      <line
        x1="186"
        y1="88"
        x2="212"
        y2="88"
        stroke="var(--border-strong)"
        strokeWidth="1.8"
        markerEnd="url(#g78-arrow)"
      />

      {/* 2. İnsan İlişkileri */}
      <rect
        x="216"
        y="32"
        width="168"
        height="112"
        rx="12"
        fill="var(--bg-soft)"
        stroke="var(--border-strong)"
        strokeWidth="1.2"
      />
      <rect x="216" y="32" width="168" height="28" rx="12" fill="var(--gold-soft)" />
      <rect x="216" y="48" width="168" height="12" fill="var(--gold-soft)" />
      <text x="300" y="51" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--gold)">
        İnsan İlişkileri (1930–50)
      </text>
      <text x="300" y="80" textAnchor="middle" fontSize="11" fontWeight="600" fill="var(--ink)">
        Follett · Mayo (Hawthorne)
      </text>
      <text x="300" y="98" textAnchor="middle" fontSize="10.5" fill="var(--ink-secondary)">
        İnformal grup &amp; iletişim
      </text>
      <text x="300" y="122" textAnchor="middle" fontSize="10" fill="var(--muted)">
        Aidiyet · “Örgütsüz insan”
      </text>

      {/* Ok 2 -> 3 */}
      <line
        x1="386"
        y1="88"
        x2="412"
        y2="88"
        stroke="var(--border-strong)"
        strokeWidth="1.8"
        markerEnd="url(#g78-arrow)"
      />

      {/* 3. Açık Sistem */}
      <rect
        x="416"
        y="32"
        width="328"
        height="112"
        rx="12"
        fill="var(--bg-soft)"
        stroke="var(--accent)"
        strokeWidth="1.4"
      />
      <rect x="416" y="32" width="328" height="28" rx="12" fill="var(--accent-soft)" />
      <rect x="416" y="48" width="328" height="12" fill="var(--accent-soft)" />
      <text x="580" y="51" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Açık Sistem (1960+ · Bertalanffy, Katz &amp; Kahn)
      </text>

      {/* Girdi */}
      <rect x="432" y="72" width="76" height="40" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="470" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">Girdi</text>
      <text x="470" y="104" textAnchor="middle" fontSize="9.5" fill="var(--muted)">Öğrenci · Kaynak</text>

      <line x1="510" y1="92" x2="526" y2="92" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#g78-arrow-accent)" />

      {/* Dönüşüm Süreci */}
      <rect x="529" y="72" width="102" height="40" rx="8" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.2" />
      <text x="580" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">Dönüşüm Süreci</text>
      <text x="580" y="104" textAnchor="middle" fontSize="9.5" fill="var(--muted)">Öğretim · Yönetim</text>

      <line x1="633" y1="92" x2="649" y2="92" stroke="var(--accent)" strokeWidth="1.5" markerEnd="url(#g78-arrow-accent)" />

      {/* Çıktı */}
      <rect x="652" y="72" width="76" height="40" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="690" y="90" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">Çıktı</text>
      <text x="690" y="104" textAnchor="middle" fontSize="9.5" fill="var(--muted)">Mezun · Değer</text>

      {/* Dönüt döngüsü */}
      <path
        d="M 690 112 L 690 130 L 470 130 L 470 115"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="1.4"
        strokeDasharray="4 3"
        markerEnd="url(#g78-arrow-accent)"
      />
      <rect x="532" y="121" width="96" height="17" rx="8" fill="var(--accent-soft)" />
      <text x="580" y="133" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        Dönüt (Feedback)
      </text>

      {/* Alt bölüm: Liderlik Modelleri */}
      <line x1="16" y1="166" x2="744" y2="166" stroke="var(--border)" strokeWidth="1" />
      <text
        x="16"
        y="188"
        fontSize="11"
        fontWeight="700"
        letterSpacing="0.06em"
        fill="var(--muted)"
      >
        ÇAĞDAŞ OKUL LİDERLİĞİ MODELLERİ
      </text>

      {[
        { x: 16, title: 'Etkileşimci', sub: 'Koşullu ödül &', sub2: 'istisnalarla yönetim', tone: '--warn' },
        { x: 202, title: 'Dönüşümcü (4I)', sub: 'İdealize etki · İlham ·', sub2: 'Uyarım · Bireysel ilgi', tone: '--accent' },
        { x: 388, title: 'Durumsal', sub: 'Hazırbulunuşluğa göre', sub2: '4 esnek stil (Hersey–B.)', tone: '--gold' },
        { x: 574, title: 'Öğretimsel', sub: 'Öğrenme kültürü &', sub2: 'zümre liderliği odağı', tone: '--success' },
      ].map((m) => (
        <g key={m.title}>
          <rect
            x={m.x}
            y="200"
            width="170"
            height="68"
            rx="11"
            fill="var(--bg-soft)"
            stroke="var(--border)"
            strokeWidth="1.2"
          />
          <rect
            x={m.x}
            y="200"
            width="5"
            height="68"
            rx="2.5"
            fill={`var(${m.tone})`}
          />
          <text x={m.x + 16} y="223" fontSize="12" fontWeight="700" fill="var(--ink)">
            {m.title}
          </text>
          <text x={m.x + 16} y="241" fontSize="10.2" fill="var(--ink-secondary)">
            {m.sub}
          </text>
          <text x={m.x + 16} y="255" fontSize="10.2" fill="var(--muted)">
            {m.sub2}
          </text>
        </g>
      ))}
    </svg>
  </VisualCard>
);

/* ==================== ÜNİTE 7.2: OKUL KÜLTÜRÜ BUZDAĞI & THOMAS-KILMANN ==================== */
const CultureAndConflictVisual: React.FC = () => (
  <VisualCard
    icon={<Compass className="w-4 h-4" />}
    accentVar="--gold"
    title="Okul Kültürü Buzdağı ve Çatışma Stratejileri Matrisi"
    subtitle="Solda Schein’ın yüzeyden derine kültür katmanları; sağda Atılganlık × İşbirliği ekseninde 5 strateji."
  >
    <svg
      viewBox="0 0 760 286"
      className="w-full h-auto block"
      role="img"
      aria-label="Okul kültürü buzdağı diyagramı ve Thomas-Kilmann 5 çatışma stratejisi matrisi"
    >
      {/* Sol: Okul Kültürü Buzdağı */}
      <text x="16" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        OKUL KÜLTÜRÜ BUZDAĞI
      </text>

      <rect
        x="16"
        y="30"
        width="318"
        height="242"
        rx="12"
        fill="var(--bg-soft)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />

      {/* Su altı arka planı */}
      <rect
        x="17"
        y="112"
        width="316"
        height="159"
        rx="0"
        fill="var(--accent-soft)"
        opacity="0.45"
      />
      {/* Buzdağı silüeti */}
      <polygon
        points="175,44 128,112 222,112"
        fill="var(--surface)"
        stroke="var(--gold)"
        strokeWidth="1.6"
      />
      <polygon
        points="128,112 72,188 112,258 238,258 278,188 222,112"
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />

      {/* Su çizgisi */}
      <line
        x1="28"
        y1="112"
        x2="322"
        y2="112"
        stroke="var(--accent)"
        strokeWidth="1.8"
        strokeDasharray="6 4"
      />
      <text x="34" y="105" fontSize="9.5" fontWeight="700" fill="var(--gold)">
        GÖRÜNÜR KATMAN
      </text>
      <text x="34" y="127" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        GÖRÜNMEYEN KATMAN
      </text>

      {/* Buzdağı katman metinleri */}
      <text x="175" y="84" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
        Semboller
      </text>
      <text x="175" y="99" textAnchor="middle" fontSize="9.5" fill="var(--muted)">
        Tören · Dil · Bina
      </text>

      <line x1="100" y1="168" x2="250" y2="168" stroke="var(--border-strong)" strokeWidth="1" strokeDasharray="3 3" />

      <text x="175" y="141" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">
        Paylaşılan Değerler &amp; Normlar
      </text>
      <text x="175" y="156" textAnchor="middle" fontSize="9.5" fill="var(--ink-secondary)">
        Kurallar · Beklentiler · Hikâyeler
      </text>

      <text x="175" y="206" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
        Temel Varsayımlar
      </text>
      <text x="175" y="223" textAnchor="middle" fontSize="9.5" fill="var(--ink-secondary)">
        Sorgulanmadan kabul edilen
      </text>
      <text x="175" y="237" textAnchor="middle" fontSize="9.5" fill="var(--ink-secondary)">
        derin inanç ve anlam dünyası
      </text>

      {/* Sağ: Thomas-Kilmann 2x2 Matrisi */}
      <text x="364" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        THOMAS–KILMANN 5 ÇATIŞMA STRATEJİSİ
      </text>

      {/* Y Ekseni: Atılganlık */}
      <text
        x="374"
        y="150"
        textAnchor="middle"
        fontSize="10.5"
        fontWeight="700"
        fill="var(--ink-secondary)"
        transform="rotate(-90 374 150)"
      >
        Atılganlık (Kendine İlgi) →
      </text>

      {/* Ana 2x2 kareler */}
      {/* Sol üst: Hükmetme / Rekabet */}
      <rect x="404" y="34" width="166" height="102" rx="10" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="487" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Hükmetme / Rekabet
      </text>
      <text x="487" y="81" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">
        Kazan–Kaybet · Otoriter
      </text>
      <text x="487" y="96" textAnchor="middle" fontSize="9.5" fill="var(--muted)">
        Kültürle ters ilişki
      </text>

      {/* Sağ üst: Tümleştirme / İşbirliği */}
      <rect x="578" y="34" width="166" height="102" rx="10" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.4" />
      <text x="661" y="64" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--success)">
        Tümleştirme / İşbirliği
      </text>
      <text x="661" y="81" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">
        Kazan–Kazan · Problem çözme
      </text>
      <text x="661" y="96" textAnchor="middle" fontSize="9.5" fill="var(--muted)">
        En güçlü olumlu kültür bağı
      </text>

      {/* Sol alt: Kaçınma */}
      <rect x="404" y="144" width="166" height="102" rx="10" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="487" y="187" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--ink)">
        Kaçınma
      </text>
      <text x="487" y="204" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">
        Erteleme · Geri çekilme
      </text>
      <text x="487" y="219" textAnchor="middle" fontSize="9.5" fill="var(--muted)">
        Sorun birikerek büyür
      </text>

      {/* Sağ alt: Uyum Sağlama / Ödün Verme */}
      <rect x="578" y="144" width="166" height="102" rx="10" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.2" />
      <text x="661" y="187" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--gold)">
        Ödün Verme / Uyum
      </text>
      <text x="661" y="204" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">
        Kaybet–Kazan · Fedakârlık
      </text>
      <text x="661" y="219" textAnchor="middle" fontSize="9.5" fill="var(--muted)">
        Anlık yatışma sağlar
      </text>

      {/* Merkez: Uzlaşma */}
      <rect
        x="512"
        y="112"
        width="124"
        height="56"
        rx="10"
        fill="var(--surface)"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />
      <text x="574" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        Uzlaşma
      </text>
      <text x="574" y="152" textAnchor="middle" fontSize="9.8" fill="var(--muted)">
        Orta yol · Karşılıklı taviz
      </text>

      {/* X Ekseni: İşbirliği */}
      <text x="404" y="268" fontSize="9.8" fill="var(--muted)">Düşük</text>
      <text x="574" y="268" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink-secondary)">
        İşbirliği (Başkalarına İlgi) →
      </text>
      <text x="744" y="268" textAnchor="end" fontSize="9.8" fill="var(--muted)">Yüksek</text>
    </svg>
  </VisualCard>
);

/* ==================== ÜNİTE 7.3: TÜRK EĞİTİM SİSTEMİ & MEB TEŞKİLATI ==================== */
const TurkishEducationSystemVisual: React.FC = () => (
  <VisualCard
    icon={<Landmark className="w-4 h-4" />}
    accentVar="--accent"
    title="Türk Eğitim Sistemi Kademeleri ve MEB Teşkilat Şeması"
    subtitle="1739 Sayılı Kanun kademe yapısı (4+4+4) ile 1 sayılı CBK ve 7528/176 güncel teşkilatı."
  >
    <svg
      viewBox="0 0 760 284"
      className="w-full h-auto block"
      role="img"
      aria-label="Türk eğitim sistemi kademe yapısı ve MEB merkez taşra yurt dışı teşkilat şeması"
    >
      {/* Üst: Örgün & Yaygın Eğitim Kademeleri */}
      <text x="16" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        ÖRGÜN VE YAYGIN EĞİTİM YAPISI (1739 SAYILI KANUN)
      </text>

      {[
        { x: 16, w: 122, title: 'Okul Öncesi', line1: '36–68 ay', line2: 'İsteğe bağlı', tone: '--gold', fill: '--gold-soft' },
        { x: 146, w: 112, title: 'İlkokul (4)', line1: '1–4. sınıf · 72 ay', line2: 'Zorunlu · Parasız', tone: '--accent', fill: '--accent-soft' },
        { x: 266, w: 112, title: 'Ortaokul (4)', line1: '5–8. sınıf / İHO', line2: 'Zorunlu · Parasız', tone: '--accent', fill: '--accent-soft' },
        { x: 386, w: 122, title: 'Ortaöğretim (4)', line1: 'Lise & MESEM', line2: 'Zorunlu (2012+)', tone: '--accent', fill: '--accent-soft' },
        { x: 516, w: 116, title: 'Yükseköğretim', line1: 'En az 2 yıl (YÖK)', line2: 'Paralı (md. 38)', tone: '--warn', fill: '--warn-soft' },
        { x: 640, w: 104, title: 'Yaygın Eğitim', line1: 'Yaşam boyu', line2: 'Halk Eğitimi', tone: '--success', fill: '--success-soft' },
      ].map((s) => (
        <g key={s.title}>
          <rect
            x={s.x}
            y="32"
            width={s.w}
            height="72"
            rx="10"
            fill="var(--bg-soft)"
            stroke={`var(${s.tone})`}
            strokeWidth="1.2"
          />
          <rect x={s.x} y="32" width={s.w} height="24" rx="10" fill={`var(${s.fill})`} />
          <rect x={s.x} y="46" width={s.w} height="10" fill={`var(${s.fill})`} />
          <text
            x={s.x + s.w / 2}
            y="49"
            textAnchor="middle"
            fontSize="10.8"
            fontWeight="700"
            fill={`var(${s.tone})`}
          >
            {s.title}
          </text>
          <text
            x={s.x + s.w / 2}
            y="74"
            textAnchor="middle"
            fontSize="10"
            fontWeight="600"
            fill="var(--ink)"
          >
            {s.line1}
          </text>
          <text
            x={s.x + s.w / 2}
            y="91"
            textAnchor="middle"
            fontSize="9.5"
            fill="var(--muted)"
          >
            {s.line2}
          </text>
        </g>
      ))}

      {/* 4+4+4 parantezi */}
      <path d="M 150 112 L 150 119 L 504 119 L 504 112" fill="none" stroke="var(--accent)" strokeWidth="1.4" />
      <rect x="275" y="110" width="104" height="17" rx="8" fill="var(--accent-soft)" />
      <text x="327" y="122" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">
        4 + 4 + 4 (12 Yıl)
      </text>

      {/* Alt: MEB Teşkilat Şeması */}
      <line x1="16" y1="142" x2="744" y2="142" stroke="var(--border)" strokeWidth="1" />
      <text x="16" y="162" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        MEB TEŞKİLAT YAPISI (1 SAYILI CBK MD. 303 · 7528 &amp; 176 SAYILI CBK)
      </text>

      {/* Kök düğüm: Millî Eğitim Bakanı */}
      <rect x="280" y="172" width="200" height="32" rx="9" fill="var(--accent)" />
      <text x="380" y="192" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent-ink)">
        Millî Eğitim Bakanı &amp; Yardımcıları
      </text>

      {/* Bağlantı çizgileri */}
      <line x1="380" y1="204" x2="380" y2="215" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="145" y1="215" x2="615" y2="215" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="145" y1="215" x2="145" y2="224" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="380" y1="215" x2="380" y2="224" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="615" y1="215" x2="615" y2="224" stroke="var(--border-strong)" strokeWidth="1.4" />

      {/* Merkez */}
      <rect x="16" y="224" width="258" height="52" rx="10" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="145" y="243" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
        Merkez Teşkilatı
      </text>
      <text x="145" y="257" textAnchor="middle" fontSize="9.3" fill="var(--ink-secondary)">
        TTKB · 11 Eğitim + 3 İdari GM · ME Akademisi*
      </text>
      <text x="145" y="269" textAnchor="middle" fontSize="8.9" fill="var(--muted)">
        Başkanlıklar: Strateji · Teftiş · Bilgi İşlem · İnşaat
      </text>

      {/* Taşra */}
      <rect x="286" y="224" width="188" height="52" rx="10" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="380" y="243" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
        Taşra Teşkilatı
      </text>
      <text x="380" y="258" textAnchor="middle" fontSize="9.6" fill="var(--ink-secondary)">
        İl &amp; İlçe Millî Eğitim Müdürlükleri
      </text>
      <text x="380" y="270" textAnchor="middle" fontSize="9" fill="var(--muted)">
        → Okul ve Kurum Müdürlükleri
      </text>

      {/* Yurt Dışı */}
      <rect x="486" y="224" width="258" height="52" rx="10" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="615" y="243" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
        Yurt Dışı Teşkilatı (md. 59)
      </text>
      <text x="615" y="258" textAnchor="middle" fontSize="9.6" fill="var(--ink-secondary)">
        Eğitim Müşavirlikleri &amp; Ataşelikleri
      </text>
      <text x="615" y="270" textAnchor="middle" fontSize="9" fill="var(--muted)">
        Askerî öğrenciler hariç yurt dışı hizmetler
      </text>
    </svg>
    <p className="text-[10.5px] m-0 mt-2.5" style={{ color: 'var(--muted)' }}>
      *18 Ekim 2024 tarihli 7528 s. Kanun ile Millî Eğitim Akademisi kurulmuş; 28 Aralık 2024 tarihli 176 s. CBK ile Öğretmen Yetiştirme ve Geliştirme GM kaldırılmıştır.
    </p>
  </VisualCard>
);

/* ==================== ÜNİTE 8.1: TPACK & PICRAT 3x3 MATRİSİ ==================== */
const PICRAT_EXAMPLES: Record<string, string> = {
  PR: 'PR (Pasif–Yerine Koyma): Basılı metni ekrandan okutma veya kısa konu videosu izletme.',
  PA: 'PA (Pasif–Artırma): Vurgulu ve altyazılı animasyonla daha net görsel anlatım sunma.',
  PT: 'PT (Pasif–Dönüştürme): Canlı bağlantı ile farklı kıtadaki uzmanı sınıfa pasif dinletme.',
  IR: 'IR (Etkileşimli–Yerine Koyma): Kâğıt testin yerine aynı soruları dijital quiz olarak çözme.',
  IA: 'IA (Etkileşimli–Artırma): Değişkenleri oynanabilen simülasyonla anlık dönüt alma.',
  IT: 'IT (Etkileşimli–Dönüştürme): Öğrencilerin sanal laboratuvar veya AR deneyini birlikte keşfetmesi.',
  CR: 'CR (Yaratıcı–Yerine Koyma): Deney raporunu kâğıt kalem yerine kelime işlemcide yazma.',
  CA: 'CA (Yaratıcı–Artırma): Deney fotoğraflarını ekleyip ortak belgede akran yorumları alma.',
  CT: 'CT (Yaratıcı–Dönüştürme): Farklı okullarla canlı veri birleştirip ortak dijital rapor yayımlama.',
};

const TpackAndPicratVisual: React.FC = () => {
  const [cell, setCell] = useState<string>('CT');

  const picRows = [
    { key: 'C', label: 'Yaratıcı (C)', sub: 'Bilgi ürünü' },
    { key: 'I', label: 'Etkileşimli (I)', sub: 'Aktif tepki' },
    { key: 'P', label: 'Pasif (P)', sub: 'Alıcı rol' },
  ];
  const ratCols = [
    { key: 'R', label: 'Yerine Koyma (R)' },
    { key: 'A', label: 'Artırma / Güçl. (A)' },
    { key: 'T', label: 'Dönüştürme (T)' },
  ];

  const cellStyle = (code: string): { bg: string; color: string; border: string } => {
    const selected = cell === code;
    if (selected) {
      return { bg: 'var(--accent)', color: 'var(--accent-ink)', border: 'var(--accent)' };
    }
    if (code === 'CT' || code === 'CA' || code === 'IT') {
      return { bg: 'var(--success-soft)', color: 'var(--success)', border: 'var(--border)' };
    }
    if (code === 'PR') {
      return { bg: 'var(--warn-soft)', color: 'var(--warn)', border: 'var(--border)' };
    }
    return { bg: 'var(--bg-soft)', color: 'var(--ink)', border: 'var(--border)' };
  };

  return (
    <VisualCard
      icon={<Cpu className="w-4 h-4" />}
      accentVar="--accent"
      title="TPACK Çerçevesi ve PICRAT 3×3 Matrisi"
      subtitle="Solda öğretmenin 7 bölgeli bilgi kesişimi; sağda hücreye tıklayarak öğrenci × öğretmen dönüşümünü görün."
    >
      <div className="grid lg:grid-cols-12 gap-5 items-center">
        {/* Sol: TPACK 3 Kesişen Çember */}
        <div className="lg:col-span-5">
          <div className="text-[10.5px] font-bold tracking-wider uppercase mb-1.5" style={{ color: 'var(--muted)' }}>
            TPACK (Mishra &amp; Koehler, 2006)
          </div>
          <svg
            viewBox="0 0 320 265"
            className="w-full h-auto block"
            role="img"
            aria-label="TPACK üç kesişen çember diyagramı: Teknoloji, Pedagoji ve Alan Bilgisi"
          >
            {/* Üst: Teknoloji Bilgisi (TK) */}
            <circle
              cx="160"
              cy="98"
              r="76"
              fill="var(--accent-soft)"
              fillOpacity="0.65"
              stroke="var(--accent)"
              strokeWidth="1.6"
            />
            {/* Sol alt: Pedagoji Bilgisi (PK) */}
            <circle
              cx="112"
              cy="170"
              r="76"
              fill="var(--gold-soft)"
              fillOpacity="0.65"
              stroke="var(--gold)"
              strokeWidth="1.6"
            />
            {/* Sağ alt: İçerik / Alan Bilgisi (CK) */}
            <circle
              cx="208"
              cy="170"
              r="76"
              fill="var(--success-soft)"
              fillOpacity="0.65"
              stroke="var(--success)"
              strokeWidth="1.6"
            />

            {/* Dış etiketler */}
            <text x="160" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">
              TK
            </text>
            <text x="160" y="68" textAnchor="middle" fontSize="9.5" fill="var(--ink-secondary)">
              Teknoloji
            </text>

            <text x="74" y="190" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--gold)">
              PK
            </text>
            <text x="74" y="204" textAnchor="middle" fontSize="9.5" fill="var(--ink-secondary)">
              Pedagoji
            </text>

            <text x="246" y="190" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--success)">
              CK
            </text>
            <text x="246" y="204" textAnchor="middle" fontSize="9.5" fill="var(--ink-secondary)">
              İçerik / Alan
            </text>

            {/* İkili kesişimler */}
            <text x="112" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">
              TPK
            </text>
            <text x="208" y="122" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">
              TCK
            </text>
            <text x="160" y="207" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">
              PCK
            </text>

            {/* Merkez: TPACK */}
            <circle cx="160" cy="148" r="26" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.6" />
            <text x="160" y="152" textAnchor="middle" fontSize="10.8" fontWeight="800" fill="var(--accent)">
              TPACK
            </text>
          </svg>
        </div>

        {/* Sağ: PICRAT 3x3 Matrisi */}
        <div className="lg:col-span-7 space-y-2.5">
          <div className="text-[10.5px] font-bold tracking-wider uppercase" style={{ color: 'var(--muted)' }}>
            PICRAT 3×3 Matrisi (Kimmons, Graham &amp; West, 2020)
          </div>

          <div className="grid grid-cols-[100px_1fr_1fr_1fr] gap-1.5 items-stretch">
            <div />
            {ratCols.map((c) => (
              <div
                key={c.key}
                className="text-center text-[10px] font-bold px-1 py-1 leading-tight"
                style={{ color: 'var(--muted)' }}
              >
                {c.label}
              </div>
            ))}

            {picRows.map((r) => (
              <React.Fragment key={r.key}>
                <div className="flex flex-col justify-center pr-1.5 text-right">
                  <span className="text-[11px] font-bold leading-tight" style={{ color: 'var(--ink)' }}>
                    {r.label}
                  </span>
                  <span className="text-[9.5px]" style={{ color: 'var(--muted)' }}>
                    {r.sub}
                  </span>
                </div>
                {ratCols.map((c) => {
                  const code = `${r.key}${c.key}`;
                  const st = cellStyle(code);
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCell(code)}
                      className="rounded-lg border py-3 font-mono-code text-xs font-bold transition-colors cursor-pointer"
                      style={{
                        backgroundColor: st.bg,
                        color: st.color,
                        borderColor: st.border,
                      }}
                    >
                      {code}
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>

          <div
            className="rounded-xl border px-3.5 py-2.5 text-[12px] leading-snug"
            style={{
              backgroundColor: 'var(--bg-soft)',
              borderColor: 'var(--border)',
              color: 'var(--ink-secondary)',
            }}
          >
            {PICRAT_EXAMPLES[cell]}
          </div>
        </div>
      </div>
    </VisualCard>
  );
};

/* ==================== ÜNİTE 8.2: CoI & TRANSAKSİYONEL UZAKLIK ==================== */
const CoiAndTdVisual: React.FC = () => (
  <VisualCard
    icon={<Network className="w-4 h-4" />}
    accentVar="--success"
    title="Sorgulama Topluluğu (CoI) ve Transaksiyonel Uzaklık"
    subtitle="Solda üç buradalığın kesişimi; sağda Diyalog × Yapı dengesinde pedagojik uzaklık alanı."
  >
    <svg
      viewBox="0 0 760 272"
      className="w-full h-auto block"
      role="img"
      aria-label="Community of Inquiry üç buradalık kesişimi ve Moore transaksiyonel uzaklık eksen grafiği"
    >
      {/* Sol: CoI 3 Buradalık */}
      <text x="16" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        SORGULAMA TOPLULUĞU (CoI · GARRISON VD., 2000)
      </text>

      <rect
        x="16"
        y="30"
        width="350"
        height="228"
        rx="12"
        fill="var(--bg-soft)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />

      {/* Sosyal Buradalık */}
      <circle
        cx="134"
        cy="126"
        r="72"
        fill="var(--gold-soft)"
        fillOpacity="0.65"
        stroke="var(--gold)"
        strokeWidth="1.6"
      />
      {/* Bilişsel Buradalık */}
      <circle
        cx="248"
        cy="126"
        r="72"
        fill="var(--success-soft)"
        fillOpacity="0.65"
        stroke="var(--success)"
        strokeWidth="1.6"
      />
      {/* Öğretimsel Buradalık */}
      <circle
        cx="191"
        cy="182"
        r="64"
        fill="var(--accent-soft)"
        fillOpacity="0.65"
        stroke="var(--accent)"
        strokeWidth="1.6"
      />

      <text x="108" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--gold)">
        Sosyal
      </text>
      <text x="108" y="110" textAnchor="middle" fontSize="9.2" fill="var(--ink-secondary)">
        Buradalık
      </text>
      <text x="108" y="123" textAnchor="middle" fontSize="8.5" fill="var(--muted)">
        İklim · Güven
      </text>

      <text x="274" y="96" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--success)">
        Bilişsel
      </text>
      <text x="274" y="110" textAnchor="middle" fontSize="9.2" fill="var(--ink-secondary)">
        Buradalık
      </text>
      <text x="274" y="123" textAnchor="middle" fontSize="8.5" fill="var(--muted)">
        4 Evre Sorgulama
      </text>

      <text x="191" y="213" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">
        Öğretimsel Buradalık
      </text>
      <text x="191" y="226" textAnchor="middle" fontSize="8.6" fill="var(--muted)">
        Tasarım · Kolaylaştırma · Öğretim
      </text>

      {/* Merkez */}
      <circle cx="191" cy="144" r="24" fill="var(--surface)" stroke="var(--ink)" strokeWidth="1.2" />
      <text x="191" y="142" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--ink)">
        Öğrenme
      </text>
      <text x="191" y="153" textAnchor="middle" fontSize="8.2" fill="var(--muted)">
        Deneyimi
      </text>

      {/* Sağ: Transaksiyonel Uzaklık Grafiği */}
      <text x="394" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        TRANSAKSİYONEL UZAKLIK (MOORE, 1993)
      </text>

      <rect
        x="394"
        y="30"
        width="350"
        height="228"
        rx="12"
        fill="var(--bg-soft)"
        stroke="var(--border)"
        strokeWidth="1.2"
      />

      {/* İç 4 alan */}
      {/* Sol üst: Yüksek Yapı, Düşük Diyalog = EN YÜKSEK UZAKLIK */}
      <rect x="444" y="48" width="138" height="82" rx="8" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1" />
      <text x="513" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--warn)">
        Yüksek Uzaklık
      </text>
      <text x="513" y="96" textAnchor="middle" fontSize="9.4" fill="var(--ink-secondary)">
        Katı yapı · Tek yönlü anlatım
      </text>
      <text x="513" y="110" textAnchor="middle" fontSize="8.8" fill="var(--muted)">
        (Örn. kapalı kamera dersi)
      </text>

      {/* Sağ üst: Yüksek Yapı, Yüksek Diyalog = Orta */}
      <rect x="590" y="48" width="138" height="82" rx="8" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1" />
      <text x="659" y="80" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--gold)">
        Orta–Düşük Uzaklık
      </text>
      <text x="659" y="96" textAnchor="middle" fontSize="9.4" fill="var(--ink-secondary)">
        Rehberli yapı · Güçlü diyalog
      </text>
      <text x="659" y="110" textAnchor="middle" fontSize="8.8" fill="var(--muted)">
        (Başlangıç desteği / iskele)
      </text>

      {/* Sol alt: Düşük Yapı, Düşük Diyalog = Yüksek Özerklik Gerekli */}
      <rect x="444" y="138" width="138" height="82" rx="8" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="513" y="170" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--ink)">
        Özerklik Sınavı
      </text>
      <text x="513" y="186" textAnchor="middle" fontSize="9.4" fill="var(--ink-secondary)">
        Esnek yapı · Az diyalog
      </text>
      <text x="513" y="200" textAnchor="middle" fontSize="8.8" fill="var(--muted)">
        (Yalnızca hazır öğrenciye)
      </text>

      {/* Sağ alt: Düşük Yapı, Yüksek Diyalog = EN DÜŞÜK UZAKLIK */}
      <rect x="590" y="138" width="138" height="82" rx="8" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.2" />
      <text x="659" y="170" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--success)">
        Düşük Uzaklık
      </text>
      <text x="659" y="186" textAnchor="middle" fontSize="9.4" fill="var(--ink-secondary)">
        Esnek yapı · Yoğun diyalog
      </text>
      <text x="659" y="200" textAnchor="middle" fontSize="8.8" fill="var(--muted)">
        (Yüksek etkileşim &amp; bağ)
      </text>

      {/* Eksen etiketleri */}
      <text
        x="418"
        y="134"
        textAnchor="middle"
        fontSize="10.2"
        fontWeight="700"
        fill="var(--ink-secondary)"
        transform="rotate(-90 418 134)"
      >
        Program Yapısı (Esnek → Katı)
      </text>
      <text x="586" y="242" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ink-secondary)">
        Diyalog / Yapıcı Etkileşim (Düşük → Yüksek)
      </text>
    </svg>
  </VisualCard>
);

/* ==================== ÜNİTE 8.3: CRESWELL ARAŞTIRMA DESENLERİ KARAR AĞACI ==================== */
const CreswellDecisionTreeVisual: React.FC = () => (
  <VisualCard
    icon={<GitBranch className="w-4 h-4" />}
    accentVar="--accent"
    title="Creswell Bilimsel Araştırma Desenleri Karar Ağacı"
    subtitle="Araştırma sorusundan Nicel, Nitel ve 3 temel Karma yöntem akış diyagramına seçim yolu."
  >
    <svg
      viewBox="0 0 760 304"
      className="w-full h-auto block"
      role="img"
      aria-label="Creswell bilimsel araştırma desenleri karar ağacı ve karma yöntem akış diyagramları"
    >
      <defs>
        <marker
          id="g78-tree-arr"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="5.5"
          markerHeight="5.5"
          orient="auto-start-reverse"
        >
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      {/* Kök Soru */}
      <rect x="235" y="10" width="290" height="38" rx="10" fill="var(--accent)" />
      <text x="380" y="33" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent-ink)">
        Araştırma Sorunuzun Doğası Nedir?
      </text>

      {/* Dal çizgileri */}
      <line x1="380" y1="48" x2="380" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="126" y1="62" x2="626" y2="62" stroke="var(--border-strong)" strokeWidth="1.5" />
      <line x1="126" y1="62" x2="126" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#g78-tree-arr)" />
      <line x1="358" y1="62" x2="358" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#g78-tree-arr)" />
      <line x1="626" y1="62" x2="626" y2="76" stroke="var(--border-strong)" strokeWidth="1.5" markerEnd="url(#g78-tree-arr)" />

      {/* Dal 1: NICEL */}
      <rect x="16" y="78" width="220" height="216" rx="12" fill="var(--bg-soft)" stroke="var(--gold)" strokeWidth="1.3" />
      <rect x="16" y="78" width="220" height="30" rx="12" fill="var(--gold-soft)" />
      <rect x="16" y="96" width="220" height="12" fill="var(--gold-soft)" />
      <text x="126" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--gold)">
        NİCEL (Postpozitivist)
      </text>
      <text x="126" y="128" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">
        Ölçme · İlişki · Nedensel etki
      </text>
      {[
        { y: 142, t: 'Tarama (Survey)', s: 'Kesitsel / Boylamsal' },
        { y: 188, t: 'Gerçek Deneysel', s: 'Yansız atama (R) var' },
        { y: 234, t: 'Yarı Deneysel', s: 'Hazır şubeler (R yok)' },
      ].map((item) => (
        <g key={item.t}>
          <rect x="32" y={item.y} width="188" height="38" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
          <text x="126" y={item.y + 17} textAnchor="middle" fontSize="10.8" fontWeight="700" fill="var(--ink)">
            {item.t}
          </text>
          <text x="126" y={item.y + 30} textAnchor="middle" fontSize="9.3" fill="var(--muted)">
            {item.s}
          </text>
        </g>
      ))}

      {/* Dal 2: NITEL */}
      <rect x="248" y="78" width="220" height="216" rx="12" fill="var(--bg-soft)" stroke="var(--success)" strokeWidth="1.3" />
      <rect x="248" y="78" width="220" height="30" rx="12" fill="var(--success-soft)" />
      <rect x="248" y="96" width="220" height="12" fill="var(--success-soft)" />
      <text x="358" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--success)">
        NİTEL (Yapılandırmacı)
      </text>
      <text x="358" y="128" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">
        Anlam · Deneyim · Bağlam keşfi
      </text>
      {[
        { y: 142, t: 'Fenomenoloji', s: 'Yaşanmış deneyimin özü' },
        { y: 180, t: 'Durum Çalışması', s: 'Sınırları belli tek sistem' },
        { y: 218, t: 'Gömülü Kuram · Etnografi', s: 'Süreç / Kültür örüntüsü' },
        { y: 254, t: 'Anlatı Araştırması', s: 'Kronolojik yaşam öyküsü' },
      ].map((item) => (
        <g key={item.t}>
          <rect x="264" y={item.y} width="188" height="29" rx="7" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
          <text x="358" y={item.y + 13} textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">
            {item.t}
          </text>
          <text x="358" y={item.y + 24} textAnchor="middle" fontSize="8.7" fill="var(--muted)">
            {item.s}
          </text>
        </g>
      ))}

      {/* Dal 3: KARMA (3 Akış Diyagramı) */}
      <rect x="480" y="78" width="264" height="216" rx="12" fill="var(--bg-soft)" stroke="var(--accent)" strokeWidth="1.3" />
      <rect x="480" y="78" width="264" height="30" rx="12" fill="var(--accent-soft)" />
      <rect x="480" y="96" width="264" height="12" fill="var(--accent-soft)" />
      <text x="612" y="98" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--accent)">
        KARMA (Pragmatist · Entegrasyon)
      </text>
      <text x="612" y="128" textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">
        Nicel + Nitel veriyi bütünleştirme
      </text>

      {/* Yakınsayan */}
      <rect x="494" y="142" width="236" height="42" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
      <text x="612" y="156" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)">
        Yakınsayan (Eşzamanlı Üçgenleme)
      </text>
      <rect x="520" y="161" width="54" height="17" rx="4" fill="var(--gold-soft)" />
      <text x="547" y="173" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--gold)">NİCEL</text>
      <text x="586" y="173" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent)">+</text>
      <rect x="598" y="161" width="54" height="17" rx="4" fill="var(--success-soft)" />
      <text x="625" y="173" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--success)">NİTEL</text>
      <text x="664" y="173" textAnchor="middle" fontSize="9.5" fill="var(--muted)">→ Karş.</text>

      {/* Açımlayıcı Sıralı */}
      <rect x="494" y="191" width="236" height="42" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
      <text x="612" y="205" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)">
        Açımlayıcı Sıralı (NİCEL → nitel)
      </text>
      <rect x="514" y="210" width="58" height="17" rx="4" fill="var(--gold-soft)" />
      <text x="543" y="222" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--gold)">NİCEL</text>
      <text x="584" y="222" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">→</text>
      <rect x="596" y="210" width="50" height="17" rx="4" fill="var(--success-soft)" />
      <text x="621" y="222" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--success)">nitel</text>
      <text x="680" y="222" textAnchor="middle" fontSize="8.8" fill="var(--muted)">Açıklar</text>

      {/* Keşfedici Sıralı */}
      <rect x="494" y="240" width="236" height="42" rx="8" fill="var(--surface)" stroke="var(--border)" strokeWidth="1" />
      <text x="612" y="254" textAnchor="middle" fontSize="9.8" fontWeight="700" fill="var(--ink)">
        Keşfedici Sıralı (NİTEL → nicel)
      </text>
      <rect x="514" y="259" width="58" height="17" rx="4" fill="var(--success-soft)" />
      <text x="543" y="271" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--success)">NİTEL</text>
      <text x="584" y="271" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">→</text>
      <rect x="596" y="259" width="50" height="17" rx="4" fill="var(--gold-soft)" />
      <text x="621" y="271" textAnchor="middle" fontSize="8.8" fontWeight="700" fill="var(--gold)">nicel</text>
      <text x="680" y="271" textAnchor="middle" fontSize="8.8" fill="var(--muted)">Ölçek/Test</text>
    </svg>
  </VisualCard>
);

/* ==================== DİSPATCH FONKSİYONU ==================== */
export function renderGroup78Visual(unitId: string): React.ReactNode | null {
  switch (unitId) {
    case '7.1':
      return <OrgAndLeadershipVisual />;
    case '7.2':
      return <CultureAndConflictVisual />;
    case '7.3':
      return <TurkishEducationSystemVisual />;
    case '8.1':
      return <TpackAndPicratVisual />;
    case '8.2':
      return <CoiAndTdVisual />;
    case '8.3':
      return <CreswellDecisionTreeVisual />;
    default:
      return null;
  }
}
