import React, { useState } from 'react';
import {
  Compass,
  Cpu,
  HeartHandshake,
  Landmark,
  Layers,
  Sparkles,
} from 'lucide-react';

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

/* ==================== ÜNİTE 3.1: TYMM DÖRT BÜTÜNLÜK & KB1–KB3 ==================== */
const TymmProfileSkillsVisual: React.FC = () => (
  <VisualCard
    icon={<Compass className="w-4 h-4" />}
    accentVar="--gold"
    title="TYMM Dört Bütünlük ve Kavramsal Beceriler (KB1–KB3)"
    subtitle="Yetkin ve Erdemli İnsan profilinin 4 sütunu ve temel beceriden üst düzey düşünmeye akış."
  >
    <svg
      viewBox="0 0 760 256"
      className="w-full h-auto block"
      role="img"
      aria-label="TYMM dört bütünlük ve KB1 KB2 KB3 kavramsal beceriler diyagramı"
    >
      <defs>
        <marker id="gd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--gold)" />
        </marker>
      </defs>

      {/* Sol: 4 Bütünlük */}
      <text x="16" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        ÖĞRENCİ PROFİLİ: 4 BÜTÜNLÜK
      </text>
      <rect x="16" y="32" width="330" height="208" rx="12" fill="var(--bg-soft)" stroke="var(--border)" strokeWidth="1.2" />

      {[
        { x: 30, y: 46, t: 'Ontolojik', s: 'Ruh & Beden Birliği', tone: '--accent', fill: '--accent-soft' },
        { x: 186, y: 46, t: 'Epistemolojik', s: 'Bilgi → Bilgelik', tone: '--gold', fill: '--gold-soft' },
        { x: 30, y: 152, t: 'Zamansal', s: 'Köklerden Geleceğe', tone: '--success', fill: '--success-soft' },
        { x: 186, y: 152, t: 'Aksiyolojik', s: 'Değer, Ahlak, Estetik', tone: '--warn', fill: '--warn-soft' },
      ].map((b) => (
        <g key={b.t}>
          <rect x={b.x} y={b.y} width="146" height="74" rx="10" fill={`var(${b.fill})`} stroke={`var(${b.tone})`} strokeWidth="1.1" />
          <text x={b.x + 73} y={b.y + 32} textAnchor="middle" fontSize="12" fontWeight="700" fill={`var(${b.tone})`}>
            {b.t}
          </text>
          <text x={b.x + 73} y={b.y + 50} textAnchor="middle" fontSize="10" fill="var(--ink-secondary)">
            {b.s}
          </text>
        </g>
      ))}
      <rect x="92" y="122" width="178" height="28" rx="14" fill="var(--accent)" />
      <text x="181" y="140" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent-ink)">
        Yetkin ve Erdemli İnsan
      </text>

      {/* Sağ: KB1 -> KB2 -> KB3 */}
      <text x="378" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        KAVRAMSAL BECERİLER (KB1 → KB3)
      </text>
      <rect x="378" y="32" width="366" height="208" rx="12" fill="var(--bg-soft)" stroke="var(--border)" strokeWidth="1.2" />

      <rect x="400" y="50" width="322" height="44" rx="10" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <rect x="400" y="50" width="6" height="44" rx="3" fill="var(--muted)" />
      <text x="418" y="70" fontSize="11.5" fontWeight="700" fill="var(--ink)">KB1 · Temel Beceriler</text>
      <text x="418" y="85" fontSize="9.8" fill="var(--muted)">Sayma · Okuma · Bulma · Seçme · Ölçme · Kaydetme</text>

      <line x1="561" y1="94" x2="561" y2="111" stroke="var(--gold)" strokeWidth="1.6" markerEnd="url(#gd-arr)" />

      <rect x="400" y="114" width="322" height="46" rx="10" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.2" />
      <text x="418" y="135" fontSize="11.5" fontWeight="700" fill="var(--gold)">KB2 · Bütünleşik Beceriler (20 Beceri)</text>
      <text x="418" y="150" fontSize="9.7" fill="var(--ink-secondary)">Gözlem · Karşılaştırma · Analiz · Çıkarım · Muhakeme · Sentez</text>

      <line x1="561" y1="160" x2="561" y2="177" stroke="var(--gold)" strokeWidth="1.6" markerEnd="url(#gd-arr)" />

      <rect x="400" y="180" width="322" height="46" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="418" y="200" fontSize="11.5" fontWeight="700" fill="var(--accent)">KB3 · Üst Düzey Düşünme (3 Beceri)</text>
      <text x="418" y="216" fontSize="9.8" fontWeight="600" fill="var(--ink)">KB3.1 Karar Verme · KB3.2 Problem Çözme · KB3.3 Eleştirel D.</text>
    </svg>
  </VisualCard>
);

/* ==================== ÜNİTE 3.2: ERDEM–DEĞER–EYLEM & SDB/OB ==================== */
const TymmValuesCrossVisual: React.FC = () => (
  <VisualCard
    icon={<HeartHandshake className="w-4 h-4" />}
    accentVar="--accent"
    title="Erdem–Değer–Eylem Çerçevesi ve Programlar Arası Bileşenler"
    subtitle="3 çatı değer ve 20 değerden 3 nihai ideale uzanan döngü; yanında SDÖB (3×3) ve OB1–OB9."
  >
    <svg
      viewBox="0 0 760 250"
      className="w-full h-auto block"
      role="img"
      aria-label="Erdem-Değer-Eylem 3 çatı değer, 3 nihai hedef ve programlar arası bileşenler şeması"
    >
      <defs>
        <marker id="gd-arr-a" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent)" />
        </marker>
      </defs>

      {/* Sol: Erdem-Değer-Eylem */}
      <text x="16" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        ERDEM–DEĞER–EYLEM (3 ÇATI · 20 DEĞER)
      </text>
      <rect x="16" y="32" width="420" height="202" rx="12" fill="var(--bg-soft)" stroke="var(--border)" strokeWidth="1.2" />

      {/* 3 çatı değer */}
      {[
        { x: 30, t: 'ADALET', fill: '--accent-soft', stroke: '--accent' },
        { x: 162, t: 'SAYGI', fill: '--gold-soft', stroke: '--gold' },
        { x: 294, t: 'SORUMLULUK', fill: '--success-soft', stroke: '--success' },
      ].map((v) => (
        <g key={v.t}>
          <rect x={v.x} y="46" width="122" height="36" rx="18" fill={`var(${v.fill})`} stroke={`var(${v.stroke})`} strokeWidth="1.4" />
          <text x={v.x + 61} y="69" textAnchor="middle" fontSize="11" fontWeight="800" fill={`var(${v.stroke})`}>
            {v.t}
          </text>
        </g>
      ))}

      {/* +17 değer bandı */}
      <rect x="30" y="96" width="386" height="44" rx="9" fill="var(--surface)" stroke="var(--border-strong)" strokeWidth="1" />
      <text x="223" y="114" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--ink)">
        +17 İlişkili Değer (Toplam 20 Değer)
      </text>
      <text x="223" y="130" textAnchor="middle" fontSize="8.8" fill="var(--muted)">
        Aile bütünlüğü · Çalışkanlık · Dürüstlük · Mahremiyet · Merhamet · Tasarruf · Vatanseverlik …
      </text>

      <line x1="223" y1="140" x2="223" y2="159" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#gd-arr-a)" />

      {/* Eylem -> Değer -> Erdem & 3 Hedef */}
      <rect x="30" y="162" width="122" height="58" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.1" />
      <text x="91" y="187" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">Huzurlu</text>
      <text x="91" y="202" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--accent)">İnsan</text>

      <rect x="162" y="162" width="122" height="58" rx="9" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.1" />
      <text x="223" y="187" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--gold)">Huzurlu Aile</text>
      <text x="223" y="202" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--gold)">ve Toplum</text>

      <rect x="294" y="162" width="122" height="58" rx="9" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.1" />
      <text x="355" y="187" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--success)">Yaşanabilir</text>
      <text x="355" y="202" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--success)">Çevre</text>

      {/* Sağ: SDÖB 3x3 ve OB1-OB9 */}
      <text x="458" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        SDÖB (3×3) &amp; OKURYAZARLIK (OB1–OB9)
      </text>
      <rect x="458" y="32" width="286" height="96" rx="12" fill="var(--bg-soft)" stroke="var(--border)" strokeWidth="1.2" />
      <text x="474" y="53" fontSize="10.5" fontWeight="700" fill="var(--ink)">SDB1 Benlik:</text>
      <text x="556" y="53" fontSize="9.8" fill="var(--ink-secondary)">Tanıma · Düzenleme · Uyarlama</text>
      <line x1="474" y1="64" x2="728" y2="64" stroke="var(--border)" strokeWidth="1" />
      <text x="474" y="83" fontSize="10.5" fontWeight="700" fill="var(--ink)">SDB2 Sosyal:</text>
      <text x="556" y="83" fontSize="9.8" fill="var(--ink-secondary)">İletişim · İş birliği · Farkındalık</text>
      <line x1="474" y1="94" x2="728" y2="94" stroke="var(--border)" strokeWidth="1" />
      <text x="474" y="113" fontSize="10.5" fontWeight="700" fill="var(--accent)">SDB3 Birleşik:</text>
      <text x="556" y="113" fontSize="9.8" fill="var(--ink-secondary)">Uyum · Esneklik · Sorumlu Karar</text>

      <rect x="458" y="140" width="286" height="94" rx="12" fill="var(--bg-soft)" stroke="var(--gold)" strokeWidth="1.2" />
      <text x="601" y="162" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--gold)">
        OB1–OB9 Sarmal İlerleme
      </text>
      {[
        { x: 472, t: 'Farkındalık' },
        { x: 562, t: 'İşlevsellik' },
        { x: 652, t: 'Eylemsellik' },
      ].map((s, idx) => (
        <g key={s.t}>
          <rect x={s.x} y="174" width="78" height="28" rx="7" fill="var(--surface)" stroke="var(--gold)" strokeWidth="1" />
          <text x={s.x + 39} y="192" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--ink)">
            {s.t}
          </text>
          {idx < 2 && <text x={s.x + 84} y="192" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--gold)">→</text>}
        </g>
      ))}
      <text x="601" y="220" textAnchor="middle" fontSize="8.8" fill="var(--muted)">
        Bilgi · Dijital · Finansal · Görsel · Kültür · Vatandaşlık · Veri · Sürd. · Sanat
      </text>
    </svg>
  </VisualCard>
);

/* ==================== ÜNİTE 3.3: YAŞANTILAR AKIŞI & FARKLILAŞTIRMA ==================== */
const TymmImplementationVisual: React.FC = () => (
  <VisualCard
    icon={<Layers className="w-4 h-4" />}
    accentVar="--success"
    title="TYMM Öğrenme-Öğretme Yaşantısı ve Farklılaştırma"
    subtitle="Temel kabullerden öğrenme kanıtlarına ders akışı ve aynı hedef için iki farklılaştırma kolu."
  >
    <svg
      viewBox="0 0 760 220"
      className="w-full h-auto block"
      role="img"
      aria-label="TYMM öğrenme yaşantıları akışı ve destekleme zenginleştirme farklılaştırması"
    >
      <defs>
        <marker id="gd-arr-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--border-strong)" />
        </marker>
      </defs>

      <text x="16" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        ÖĞRENME-ÖĞRETME YAŞANTISI AKIŞI
      </text>
      {[
        { x: 16, t: '1. Temel Kabuller', s: 'Beklenen ön bilgi', fill: '--bg-soft', stroke: '--border-strong' },
        { x: 166, t: '2. Ön Değerlendirme', s: 'Notsuz yoklama', fill: '--gold-soft', stroke: '--gold' },
        { x: 316, t: '3. Köprü Kurma', s: 'Yaşamla bağ', fill: '--accent-soft', stroke: '--accent' },
        { x: 466, t: '4. Uygulama', s: 'KB2/KB3 · SDB', fill: '--success-soft', stroke: '--success' },
        { x: 616, t: '5. Kanıt & Yansıtma', s: 'Rubrik · Öz/Akran', fill: '--bg-soft', stroke: '--border-strong' },
      ].map((step, i) => (
        <g key={step.t}>
          <rect x={step.x} y="32" width="128" height="58" rx="10" fill={`var(${step.fill})`} stroke={`var(${step.stroke})`} strokeWidth="1.2" />
          <text x={step.x + 64} y="56" textAnchor="middle" fontSize="10.4" fontWeight="700" fill="var(--ink)">
            {step.t}
          </text>
          <text x={step.x + 64} y="73" textAnchor="middle" fontSize="9.4" fill="var(--muted)">
            {step.s}
          </text>
          {i < 4 && (
            <line x1={step.x + 129} y1="61" x2={step.x + 148} y2="61" stroke="var(--border-strong)" strokeWidth="1.6" markerEnd="url(#gd-arr-s)" />
          )}
        </g>
      ))}

      {/* Alt: Farklılaştırma */}
      <line x1="16" y1="112" x2="744" y2="112" stroke="var(--border)" strokeWidth="1" />
      <text x="16" y="133" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        AYNI ÖĞRENME ÇIKTISI İÇİN İKİ FARKLILAŞTIRMA KOLU
      </text>

      <rect x="16" y="144" width="280" height="64" rx="11" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="156" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--warn)">
        Destekleme (Zorlanan Öğrenci)
      </text>
      <text x="156" y="186" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">
        Ek yapı iskelesi · Görsel adım kartı · Ek süre
      </text>
      <text x="156" y="199" textAnchor="middle" fontSize="9" fill="var(--muted)">
        Hedef düşürülmez; erişim yolu kolaylaştırılır
      </text>

      <rect x="312" y="152" width="136" height="48" rx="24" fill="var(--accent)" />
      <text x="380" y="173" textAnchor="middle" fontSize="10.2" fontWeight="700" fill="var(--accent-ink)">
        Ortak Hedef
      </text>
      <text x="380" y="187" textAnchor="middle" fontSize="9" fill="var(--accent-ink)">
        İçerik · Süreç · Ürün
      </text>

      <rect x="464" y="144" width="280" height="64" rx="11" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.2" />
      <text x="604" y="168" textAnchor="middle" fontSize="12" fontWeight="700" fill="var(--success)">
        Zenginleştirme (Erken Kavrayan)
      </text>
      <text x="604" y="186" textAnchor="middle" fontSize="9.8" fill="var(--ink-secondary)">
        Açık uçlu problem · Ek veri · Uzantı projesi
      </text>
      <text x="604" y="199" textAnchor="middle" fontSize="9" fill="var(--muted)">
        Daha fazla aynı soru değil; daha derin görev
      </text>
    </svg>
  </VisualCard>
);

/* ==================== ÜNİTE 4.1: AÇIK SİSTEM & MEB TEŞKİLATI ==================== */
const MgmtAndMebVisual: React.FC = () => (
  <VisualCard
    icon={<Landmark className="w-4 h-4" />}
    accentVar="--accent"
    title="Açık Sistem Döngüsü ve MEB Teşkilat Şeması"
    subtitle="Üstte okulun girdi–dönüşüm–çıktı–dönüt döngüsü; altta 1/176 s. CBK ve 7528 s. ÖMK teşkilatı."
  >
    <svg
      viewBox="0 0 760 250"
      className="w-full h-auto block"
      role="img"
      aria-label="Açık sistem döngüsü ve MEB merkez taşra yurt dışı teşkilat şeması"
    >
      <defs>
        <marker id="gd-arr-m" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="var(--accent)" />
        </marker>
      </defs>

      <text x="16" y="20" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        AÇIK SİSTEM OLARAK OKUL (KATZ &amp; KAHN)
      </text>
      <rect x="16" y="32" width="170" height="50" rx="10" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="101" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">Girdi (Input)</text>
      <text x="101" y="69" textAnchor="middle" fontSize="9.5" fill="var(--muted)">Öğrenci · Öğretmen · Bütçe</text>

      <line x1="188" y1="57" x2="246" y2="57" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#gd-arr-m)" />

      <rect x="250" y="32" width="260" height="50" rx="10" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.4" />
      <text x="380" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">Dönüşüm Süreci (Throughput)</text>
      <text x="380" y="69" textAnchor="middle" fontSize="9.5" fill="var(--ink-secondary)">Öğretim · Liderlik · İklim · Kültür</text>

      <line x1="512" y1="57" x2="570" y2="57" stroke="var(--accent)" strokeWidth="1.6" markerEnd="url(#gd-arr-m)" />

      <rect x="574" y="32" width="170" height="50" rx="10" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="659" y="54" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--ink)">Çıktı (Output)</text>
      <text x="659" y="69" textAnchor="middle" fontSize="9.5" fill="var(--muted)">Mezun · Değer · Başarı</text>

      <path d="M 659 82 L 659 102 L 101 102 L 101 86" fill="none" stroke="var(--accent)" strokeWidth="1.4" strokeDasharray="4 3" markerEnd="url(#gd-arr-m)" />
      <rect x="330" y="93" width="100" height="17" rx="8" fill="var(--accent-soft)" />
      <text x="380" y="105" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--accent)">Dönüt (Feedback)</text>

      {/* MEB Teşkilat */}
      <line x1="16" y1="126" x2="744" y2="126" stroke="var(--border)" strokeWidth="1" />
      <text x="16" y="145" fontSize="11" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        MEB TEŞKİLATI (1 SAYILI CBK MD. 303 · 7528 &amp; 176 SAYILI CBK)
      </text>

      <rect x="275" y="155" width="210" height="30" rx="8" fill="var(--accent)" />
      <text x="380" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--accent-ink)">
        Millî Eğitim Bakanı &amp; Yardımcıları
      </text>

      <line x1="380" y1="185" x2="380" y2="196" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="145" y1="196" x2="615" y2="196" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="145" y1="196" x2="145" y2="204" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="380" y1="196" x2="380" y2="204" stroke="var(--border-strong)" strokeWidth="1.4" />
      <line x1="615" y1="196" x2="615" y2="204" stroke="var(--border-strong)" strokeWidth="1.4" />

      <rect x="16" y="204" width="258" height="38" rx="9" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="145" y="220" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">Merkez Teşkilatı</text>
      <text x="145" y="233" textAnchor="middle" fontSize="8.8" fill="var(--muted)">TTKB · ME Akademisi · 11+3 GM · Daireler</text>

      <rect x="286" y="204" width="188" height="38" rx="9" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="380" y="220" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">Taşra Teşkilatı</text>
      <text x="380" y="233" textAnchor="middle" fontSize="8.8" fill="var(--muted)">İl / İlçe MEM → Okul Müdürlükleri</text>

      <rect x="486" y="204" width="258" height="38" rx="9" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <text x="615" y="220" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="var(--ink)">Yurt Dışı Teşkilatı (md. 59)</text>
      <text x="615" y="233" textAnchor="middle" fontSize="8.8" fill="var(--muted)">Eğitim Müşavirlikleri &amp; Ataşelikleri</text>
    </svg>
  </VisualCard>
);

/* ==================== ÜNİTE 4.2: TPACK & ETKİLEŞİMLİ PICRAT ==================== */
const PICRAT_EXAMPLES: Record<string, string> = {
  PR: 'PR (Pasif–Yerine Koyma): Konu videosu izletme veya metni ekrandan okutma.',
  PA: 'PA (Pasif–Artırma): Vurgulu animasyonla daha net görsel anlatım.',
  PT: 'PT (Pasif–Dönüştürme): Başka kıtadaki uzmanı canlı bağlantıyla pasif dinletme.',
  IR: 'IR (Etkileşimli–Yerine Koyma): Kâğıt testin yerine aynı soruları dijital quiz çözme.',
  IA: 'IA (Etkileşimli–Artırma): Değişkenleri değiştirilen simülasyonla anlık dönüt alma.',
  IT: 'IT (Etkileşimli–Dönüştürme): Sanal laboratuvarda ortak keşif deneyi yürütme.',
  CR: 'CR (Yaratıcı–Yerine Koyma): Deney raporunu kelime işlemcide yazma.',
  CA: 'CA (Yaratıcı–Artırma): Fotoğraf ekleyip ortak belgede akran yorumları alma.',
  CT: 'CT (Yaratıcı–Dönüştürme): Farklı okullarla canlı veri birleştirip dijital atlas yayımlama.',
};

const TpackPicratVisual: React.FC = () => {
  const [cell, setCell] = useState<string>('CT');
  const picRows = [
    { key: 'C', label: 'Yaratıcı (C)', sub: 'Bilgi ürünü' },
    { key: 'I', label: 'Etkileşimli (I)', sub: 'Aktif tepki' },
    { key: 'P', label: 'Pasif (P)', sub: 'Alıcı rol' },
  ];
  const ratCols = [
    { key: 'R', label: 'Yerine Koyma (R)' },
    { key: 'A', label: 'Güçlendirme (A)' },
    { key: 'T', label: 'Dönüştürme (T)' },
  ];

  const getStyle = (code: string) => {
    if (cell === code) return { bg: 'var(--accent)', color: 'var(--accent-ink)', border: 'var(--accent)' };
    if (code === 'CT' || code === 'CA' || code === 'IT') return { bg: 'var(--success-soft)', color: 'var(--success)', border: 'var(--border)' };
    if (code === 'PR') return { bg: 'var(--warn-soft)', color: 'var(--warn)', border: 'var(--border)' };
    return { bg: 'var(--bg-soft)', color: 'var(--ink)', border: 'var(--border)' };
  };

  return (
    <VisualCard
      icon={<Cpu className="w-4 h-4" />}
      accentVar="--accent"
      title="TPACK Çerçevesi ve Etkileşimli PICRAT 3×3 Matrisi"
      subtitle="Solda 7 bölgeli öğretmen bilgisi kesişimi; sağda hücreye tıklayarak öğrenci × öğretmen dönüşümünü görün."
    >
      <div className="grid lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-5">
          <svg viewBox="0 0 320 250" className="w-full h-auto block" role="img" aria-label="TPACK üç kesişen çember diyagramı">
            <circle cx="160" cy="92" r="74" fill="var(--accent-soft)" fillOpacity="0.65" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="114" cy="162" r="74" fill="var(--gold-soft)" fillOpacity="0.65" stroke="var(--gold)" strokeWidth="1.5" />
            <circle cx="206" cy="162" r="74" fill="var(--success-soft)" fillOpacity="0.65" stroke="var(--success)" strokeWidth="1.5" />
            <text x="160" y="50" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--accent)">TK</text>
            <text x="160" y="63" textAnchor="middle" fontSize="9.2" fill="var(--ink-secondary)">Teknoloji</text>
            <text x="76" y="182" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--gold)">PK</text>
            <text x="76" y="195" textAnchor="middle" fontSize="9.2" fill="var(--ink-secondary)">Pedagoji</text>
            <text x="244" y="182" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--success)">CK</text>
            <text x="244" y="195" textAnchor="middle" fontSize="9.2" fill="var(--ink-secondary)">İçerik</text>
            <text x="114" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">TPK</text>
            <text x="206" y="116" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">TCK</text>
            <text x="160" y="198" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--ink)">PCK</text>
            <circle cx="160" cy="140" r="24" fill="var(--surface)" stroke="var(--accent)" strokeWidth="1.5" />
            <text x="160" y="144" textAnchor="middle" fontSize="10.2" fontWeight="800" fill="var(--accent)">TPACK</text>
          </svg>
        </div>

        <div className="lg:col-span-7 space-y-2.5">
          <div className="grid grid-cols-[96px_1fr_1fr_1fr] gap-1.5 items-stretch">
            <div />
            {ratCols.map((c) => (
              <div key={c.key} className="text-center text-[10px] font-bold py-1" style={{ color: 'var(--muted)' }}>
                {c.label}
              </div>
            ))}
            {picRows.map((r) => (
              <React.Fragment key={r.key}>
                <div className="flex flex-col justify-center pr-1.5 text-right">
                  <span className="text-[11px] font-bold leading-tight" style={{ color: 'var(--ink)' }}>{r.label}</span>
                  <span className="text-[9.2px]" style={{ color: 'var(--muted)' }}>{r.sub}</span>
                </div>
                {ratCols.map((c) => {
                  const code = `${r.key}${c.key}`;
                  const st = getStyle(code);
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCell(code)}
                      className="rounded-lg border py-2.5 font-mono-code text-xs font-bold transition-colors cursor-pointer"
                      style={{ backgroundColor: st.bg, color: st.color, borderColor: st.border }}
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
            style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)', color: 'var(--ink-secondary)' }}
          >
            {PICRAT_EXAMPLES[cell]}
          </div>
        </div>
      </div>
    </VisualCard>
  );
};

/* ==================== ÜNİTE 4.3: MAYER 12 İLKE & DALE ŞERİDİ ==================== */
const Mayer12Visual: React.FC = () => (
  <VisualCard
    icon={<Sparkles className="w-4 h-4" />}
    accentVar="--gold"
    title="Mayer’in Tam 12 Çoklu Ortam İlkesi ve Somuttan Soyuta Şeridi"
    subtitle="3 bilişsel hedef altında 5 dışsal + 3 asıl + 4 üretici ilke; altta Dale’nin yüzdesiz yaşantı spektrumu."
  >
    <svg
      viewBox="0 0 760 250"
      className="w-full h-auto block"
      role="img"
      aria-label="Mayer 12 çoklu ortam tasarım ilkesi ve Dale somuttan soyuta spektrumu"
    >
      {/* 3 Sütun: 5 + 3 + 4 = 12 */}
      {/* Dışsal (5) */}
      <rect x="16" y="16" width="234" height="156" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" strokeWidth="1.2" />
      <text x="133" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--warn)">
        Dışsal Yükü Azaltma (5)
      </text>
      {['1. Tutarlılık (Süsü çıkar)', '2. İşaretleme (Vurgu/ok)', '3. Gereksizlik (Aynı metin yok)', '4. Uzamsal Yakınlık (Yan yana)', '5. Zamansal Yakınlık (Eşzamanlı)'].map((t, i) => (
        <g key={t}>
          <rect x="28" y={50 + i * 22.5} width="210" height="19" rx="5" fill="var(--surface)" />
          <text x="36" y={63 + i * 22.5} fontSize="9.8" fontWeight="600" fill="var(--ink)">{t}</text>
        </g>
      ))}

      {/* Asıl (3) */}
      <rect x="263" y="16" width="234" height="156" rx="12" fill="var(--gold-soft)" stroke="var(--gold)" strokeWidth="1.2" />
      <text x="380" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--gold)">
        Asıl İşlemeyi Yönetme (3)
      </text>
      {[
        { t: '6. Bölümleme', s: 'Kısa parçalar · Öğrenci hızı' },
        { t: '7. Ön Eğitim', s: 'Temel kavramları önceden tanıt' },
        { t: '8. Biçim / Kanal', s: 'Yazı yerine sesli anlatım' },
      ].map((it, i) => (
        <g key={it.t}>
          <rect x="275" y={56 + i * 35} width="210" height="29" rx="6" fill="var(--surface)" />
          <text x="285" y={69 + i * 35} fontSize="10" fontWeight="700" fill="var(--ink)">{it.t}</text>
          <text x="285" y={81 + i * 35} fontSize="8.8" fill="var(--muted)">{it.s}</text>
        </g>
      ))}

      {/* Üretici (4) */}
      <rect x="510" y="16" width="234" height="156" rx="12" fill="var(--success-soft)" stroke="var(--success)" strokeWidth="1.2" />
      <text x="627" y="39" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="var(--success)">
        Üretici İşlemeyi Destekleme (4)
      </text>
      {['9. Çoklu Ortam (Sözcük + grafik)', '10. Kişiselleştirme (Sohbet dili)', '11. Ses (Doğal insan sesi)', '12. İmaj (Sabit resim şart değil)'].map((t, i) => (
        <g key={t}>
          <rect x="522" y={54 + i * 27.5} width="210" height="23" rx="6" fill="var(--surface)" />
          <text x="530" y={69 + i * 27.5} fontSize="9.8" fontWeight="600" fill="var(--ink)">{t}</text>
        </g>
      ))}

      {/* Alt şerit: Dale Yaşantı Konisi (yüzdesiz) */}
      <text x="16" y="196" fontSize="10.5" fontWeight="700" letterSpacing="0.06em" fill="var(--muted)">
        DALE YAŞANTI KONİSİ (SOMUT → SOYUT · ÖZGÜN MODELDE YÜZDE YOKTUR)
      </text>
      <rect x="16" y="206" width="728" height="30" rx="15" fill="var(--bg-soft)" stroke="var(--border-strong)" strokeWidth="1.2" />
      <rect x="18" y="208" width="242" height="26" rx="13" fill="var(--success-soft)" />
      <text x="139" y="225" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--success)">
        Doğrudan · Model · Dramatize
      </text>
      <rect x="262" y="208" width="236" height="26" rx="0" fill="var(--gold-soft)" />
      <text x="380" y="225" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--gold)">
        Gösteri · Gezi · Sergi · Video
      </text>
      <rect x="500" y="208" width="242" height="26" rx="13" fill="var(--accent-soft)" />
      <text x="621" y="225" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--accent)">
        Görsel Sembol · Sözel Sembol
      </text>
    </svg>
  </VisualCard>
);

export function renderGroupDVisual(unitId: string): React.ReactNode | null {
  switch (unitId) {
    case '3.1':
      return <TymmProfileSkillsVisual />;
    case '3.2':
      return <TymmValuesCrossVisual />;
    case '3.3':
      return <TymmImplementationVisual />;
    case '4.1':
      return <MgmtAndMebVisual />;
    case '4.2':
      return <TpackPicratVisual />;
    case '4.3':
      return <Mayer12Visual />;
    default:
      return null;
  }
}
