import React, { useState, useMemo } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  Compass,
  Feather,
  Landmark,
  LayoutGrid,
  Sparkles,
  Table2,
  Sigma,
} from 'lucide-react';
import manifestRaw from '../data/manifest.json';
import type { ManifestData, ViewName } from '../types/content';
import { formatNumber } from '../utils/turkish';

const manifest = manifestRaw as ManifestData;

type HomeViewProps = {
  completedUnits: string[];
  lastUnitId: string;
  onOpenUnit: (unitId: string) => void;
  onNavigate: (view: ViewName) => void;
};

export const HomeView: React.FC<HomeViewProps> = ({
  completedUnits,
  lastUnitId,
  onOpenUnit,
  onNavigate,
}) => {
  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'todo' | 'done'>('all');

  const completedSet = useMemo(() => new Set(completedUnits), [completedUnits]);
  const lastUnit = manifest.units.find((u) => u.id === lastUnitId) ?? manifest.units[0];
  const progressPct = Math.round((completedUnits.length / manifest.units.length) * 100);

  const filteredUnits = useMemo(() => {
    return manifest.units.filter((u) => {
      if (selectedDomain !== 'all' && u.domainId !== selectedDomain) return false;
      if (statusFilter === 'todo' && completedSet.has(u.id)) return false;
      if (statusFilter === 'done' && !completedSet.has(u.id)) return false;
      return true;
    });
  }, [selectedDomain, statusFilter, completedSet]);

  const scrollToManifesto = () => {
    document.getElementById('manifesto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full">
      {/* ========== HERO SECTION ========== */}
      <section className="relative overflow-hidden border-b archival-grid" style={{ borderColor: 'var(--border)' }}>
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-20 sm:pb-22">
          <div className="max-w-4xl mx-auto text-center">
            {/* Eyebrow */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border text-[11px] font-semibold tracking-[0.14em] uppercase mb-7"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-strong)',
                color: 'var(--accent)',
              }}
            >
              <Landmark className="w-3.5 h-3.5" />
              <span>Hacettepe Üniversitesi Beytepe · İnsanın Yükselişi</span>
            </div>

            {/* Classical engraved Latin motto */}
            <h1
              className="font-display engraved-heading text-3xl sm:text-5xl lg:text-[3.5rem] font-bold leading-[1.16] tracking-[0.06em]"
              style={{ color: 'var(--ink)' }}
            >
              TIMEO HOMINEM
              <br />
              <span style={{ color: 'var(--accent)' }}>UNIUS LIBRI</span>
            </h1>

            {/* Exact requested Turkish translation */}
            <p
              className="font-editorial italic text-xl sm:text-2xl lg:text-[1.75rem] mt-4"
              style={{ color: 'var(--ink-secondary)' }}
            >
              “Tek kitaplı insandan korkarım.”
            </p>

            {/* Brand & Irony Hook */}
            <div className="mt-6 flex items-center justify-center gap-3">
              <span className="h-px w-10" style={{ backgroundColor: 'var(--gold)' }} />
              <span className="font-display text-xs sm:text-sm tracking-[0.2em] uppercase" style={{ color: 'var(--gold)' }}>
                Unius Libri · Eğitim Bilimleri Akademisi
              </span>
              <span className="h-px w-10" style={{ backgroundColor: 'var(--gold)' }} />
            </div>

            <p
              className="mt-5 max-w-2xl mx-auto text-[15.5px] sm:text-[16.5px] leading-relaxed"
              style={{ color: 'var(--muted)' }}
            >
              Eğitim bilimlerinin {manifest.totals.domains} ana alanı ve {manifest.totals.units} ünitesi tek bir yerde — bir son durak değil, bir başlangıç noktası olarak.
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => onOpenUnit('1.1')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-transform hover:-translate-y-0.5 cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent)',
                  color: 'var(--accent-ink)',
                  boxShadow: 'var(--shadow-md)',
                }}
              >
                <BookOpen className="w-4 h-4" />
                <span>Öğrenmeye Başla</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('matrix')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: 'var(--surface)',
                  borderColor: 'var(--border-strong)',
                  color: 'var(--ink)',
                }}
              >
                <LayoutGrid className="w-4 h-4" style={{ color: 'var(--gold)' }} />
                <span>Ana Matris & {manifest.totals.bridges} Köprü</span>
              </button>

              <button
                type="button"
                onClick={scrollToManifesto}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-medium transition-colors cursor-pointer"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <Feather className="w-4 h-4" />
                <span>Sözün Hikâyesi</span>
              </button>
            </div>
          </div>

          {/* Corpus Stats Bar */}
          <div
            className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-5xl mx-auto"
          >
            {[
              { label: 'Ana Alan', value: manifest.totals.domains },
              { label: 'Ünite', value: manifest.totals.units },
              { label: 'Kelime', value: formatNumber(manifest.totals.words) },
              { label: 'Karşılaştırma Tablosu', value: manifest.totals.tables },
              { label: 'Matematik Formülü', value: manifest.totals.formulas },
              { label: 'Temel Kavram', value: manifest.totals.glossaryTerms },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border px-4 py-3.5 text-center"
                style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)' }}
              >
                <div className="font-display text-xl sm:text-2xl font-bold" style={{ color: 'var(--ink)' }}>
                  {stat.value}
                </div>
                <div className="text-[11.5px] mt-0.5 font-medium" style={{ color: 'var(--muted)' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========== HACETTEPE MANIFESTO & MONUMENT PHOTO ========== */}
      <section
        id="manifesto"
        className="border-b py-16 sm:py-22"
        style={{ backgroundColor: 'var(--bg-soft)', borderColor: 'var(--border)' }}
      >
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-[380px_1fr] xl:grid-cols-[410px_1fr] gap-8 lg:gap-12 items-start">
            {/* Left: Authentic Monument Photograph */}
            <figure
              className="rounded-2xl overflow-hidden border lg:sticky lg:top-24"
              style={{
                backgroundColor: 'var(--surface)',
                borderColor: 'var(--border-strong)',
                boxShadow: 'var(--shadow-md)',
              }}
            >
              <img
                src="./images/beytepe-aniti.jpg"
                alt="Hacettepe Üniversitesi Beytepe Yerleşkesi girişindeki İnsanın Yükselişi heykeli ve kaidesinde 2012 öncesinde yer alan Timeo hominem unius libri yazısı"
                className="w-full h-auto block object-cover"
              />
              <figcaption
                className="px-4 py-3 text-xs border-t text-center"
                style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
              >
                İnsanın Yükselişi heykeli · Hacettepe Üniversitesi Beytepe Yerleşkesi (2012 öncesi)
              </figcaption>
            </figure>

            {/* Right: Cohesive Essay */}
            <div>
              <p
                className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-2"
                style={{ color: 'var(--accent)' }}
              >
                Hacettepe Hafızası
              </p>
              <h2
                className="font-editorial text-3xl sm:text-4xl font-semibold tracking-tight mb-7"
                style={{ color: 'var(--ink)' }}
              >
                İnsanın Yükselişi ve Bir Sözün Hikâyesi
              </h2>

              <div
                className="space-y-5 font-editorial text-[17.5px] sm:text-[18.5px] leading-[1.82]"
                style={{ color: 'var(--ink-secondary)' }}
              >
                <p>
                  <em>“Timeo hominem unius libri”</em> — Türkçede en yaygın karşılığıyla{' '}
                  <em>“Tek kitaplı insandan korkarım.”</em> 17. yüzyılda piskopos Jeremy Taylor
                  tarafından Thomas Aquinas’a atfedilerek kayda geçirilen (kimi kaynaklarda Seneca,
                  Quintilianus ya da Augustinus’a da yakıştırılan) bu Latince söz, tarih boyunca üç
                  farklı katmanda yorumlandı. İlk anlamıyla yüzeysel dağınıklığa karşı seçtiği tek
                  bir alanda derinleşip ustalaşmış çetin bir muhataba duyulan çekinceyi anlatıyordu.
                  Zamanla anlam tersine döndü: Edward Everett’in{' '}
                  <em>“orantı duygusunu yitirmiş, yalnızca görmek istediğini gören tek fikirli insan”</em>{' '}
                  ve Joseph Needham’ın{' '}
                  <em>“az okuduğu için elindeki tek kitabın insafına kalmış kişi”</em> tariflerinde
                  olduğu gibi, zihnini tek bir kaynağa kapatan dar görüşlülüğün uyarısına dönüştü.
                  Edebiyat dünyasında ise Samuel Butler’ın aktardığı biçimiyle, tek bir eserle
                  yetinip orada takılı kalmanın sınırına işaret etti.
                </p>

                <p>
                  Bu söz, uzun yıllar Ankara’da, Hacettepe Üniversitesi Beytepe Yerleşkesi’nin
                  girişinde bulunan ve tasarımı Prof. Dr. Hamiye Çolakoğlu’na ait olan{' '}
                  <strong style={{ color: 'var(--ink)' }}>İnsanın Yükselişi</strong> heykelinin
                  kaidesinde yer aldı. Kampüse adım atan öğrencileri ve akademisyenleri daha
                  girişte karşılayan bu ifade; üniversitenin ezberleten değil sorgulatan, tek bir
                  doğruya değil çok kaynaklı düşünmeye çağıran anlayışının simgesi olarak hafızalara
                  yerleşti.
                </p>

                <p>
                  2012 yılında heykel yerinde kalırken, kaidesindeki bu Latince yazı kaldırıldı.
                  Dönemin rektörü Prof. Dr. Murat Tuncer, basına yansıyan açıklamasında sözün
                  atfedildiği Thomas Aquinas’ı işaret ederek ifadeyi{' '}
                  <em>“skolastik, bağnaz birisinin sözü”</em> şeklinde niteledi ve kaidede bunun
                  yerine Mustafa Kemal Atatürk, Mevlana ile Yunus Emre’nin sözlerine yer verilmesini
                  savundu; kimi muhafazakâr çevrelerde de ifadenin din karşıtı bir gönderme taşıdığı
                  öne sürüldü. Buna karşılık akademisyenler, öğrenciler ve basın çevrelerinden pek
                  çok ses, bu değişikliği yerel bir tercihten çok çoğulcu düşüncenin ve eleştirel
                  kuşkunun simgesine yönelen bir sansür ve zihniyet kırılması olarak değerlendirdi.
                  İşin çarpıcı yanı ise şu: <em>“skolastik ve bağnaz birinin sözü”</em> gerekçesiyle
                  kaideden indirilen bu cümlenin Thomas Aquinas’ın kendi eserlerinde geçtiğine dair
                  birincil bir kanıt dahi bulunmuyor — 17. yüzyılda Jeremy Taylor’ın atfıyla
                  yaygınlaşmış ve çağdaş kullanımda tam tersine bağnazlığa ve dogmatizme karşı bir
                  uyarı olarak yer edinmiştir. Aynı cümlenin bir bakışta bağnazlık, bir diğer
                  bakışta ise bağnazlığa karşı uyarı sayılması bile, bu sözün neden hâlâ diri
                  kaldığını gösterir.
                </p>

                <p>
                  Eğitim bilimlerinin on bir ana alanını ve yirmi dört ünitesini bir araya getiren bu
                  sitenin adı da o kaideden geliyor:{' '}
                  <strong style={{ color: 'var(--ink)' }}>Unius Libri</strong>. İlk anlamıyla, bir
                  disiplini yüzeysel geçmeden bütünlüğüyle kavrayacak kadar derinleşmek; ikinci
                  anlamıyla, buradaki derleme dahil hiçbir metnin insafına kalmadan birincil
                  kaynaklara ve karşıt kuramlara açılmak; üçüncü anlamıyla da bu sayfaları
                  tamamlanıp kapanacak tek bir eser saymadan yeni sorularla büyütmek için.
                </p>
              </div>

              <p
                className="mt-6 pt-4 border-t text-[11.5px] leading-relaxed"
                style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
              >
                Kaynakça notu: Jeremy Taylor (1613–1667), Robert Southey, Edward Everett, Joseph
                Needham ve Samuel Butler aktarımları; Eugene H. Ehrlich,{' '}
                <em>Amo Amas Amat and More</em> (s. 279); Sabri Kaliç,{' '}
                <em>Ortak Kültür Kavramları Sözlüğü</em> (2006, s. 244); Latince varyantlar (
                <em>caveo</em>, <em>virum</em>, <em>lectorem</em>). 2012 süreci:{' '}
                <a
                  href="https://www.milliyet.com.tr/gundem/rektor-mevlana-nin-sozlerini-yazacagiz-1551986"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-2"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Milliyet (11.06.2012, Radikal aktarımı)
                </a>{' '}
                ·{' '}
                <a
                  href="https://tr.wikipedia.org/wiki/Timeo_hominem_unius_libri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-2"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  Wikipedia (TR)
                </a>{' '}
                ·{' '}
                <a
                  href="https://en.wikipedia.org/wiki/Homo_unius_libri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-2"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  EN
                </a>{' '}
                ·{' '}
                <a
                  href="https://es.wikipedia.org/wiki/Homo_unius_libri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-2"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  ES
                </a>{' '}
                ·{' '}
                <a
                  href="https://it.wikipedia.org/wiki/Timeo_hominem_unius_libri"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:underline underline-offset-2"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  IT
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ========== CONTINUE + ATLAS (DOMAINS / UNITS) ========== */}
      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 py-16 sm:py-20">
        {/* Progress / Continue card */}
        <div
          className="rounded-2xl border p-5 sm:p-6 mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border)',
            boxShadow: 'var(--shadow-sm)',
          }}
        >
          <div className="space-y-1.5 min-w-0">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--accent)' }}>
              <Compass className="w-3.5 h-3.5" />
              <span>İlerlemen · %{progressPct}</span>
            </div>
            <h3 className="font-editorial text-xl sm:text-2xl font-semibold truncate" style={{ color: 'var(--ink)' }}>
              Ünite {lastUnit.id}: {lastUnit.title}
            </h3>
            <p className="text-sm line-clamp-1" style={{ color: 'var(--muted)' }}>
              {lastUnit.coreQuestion}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 shrink-0">
            <div className="w-full sm:w-44">
              <div className="flex justify-between text-xs font-mono-code mb-1.5" style={{ color: 'var(--muted)' }}>
                <span>{completedUnits.length} / {manifest.units.length} ünite</span>
                <span>%{progressPct}</span>
              </div>
              <div className="h-2 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-soft)' }}>
                <div
                  className="h-full rounded-full transition-all duration-300"
                  style={{ width: `${progressPct}%`, backgroundColor: 'var(--accent)' }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => onOpenUnit(lastUnit.id)}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
              style={{ backgroundColor: 'var(--accent)', color: 'var(--accent-ink)' }}
            >
              <span>Okumaya Dön</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Section Heading & Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-6">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.16em] mb-1.5" style={{ color: 'var(--gold)' }}>
              Eğitim Bilimleri Atlası
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl font-semibold" style={{ color: 'var(--ink)' }}>
              {manifest.totals.domains} Ana Alan · {manifest.totals.units} Ünite
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: 'Tümü' },
                { id: 'todo', label: 'Okunacaklar' },
                { id: 'done', label: 'Tamamlananlar' },
              ] as const
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setStatusFilter(f.id)}
                className="px-3 py-1.5 rounded-lg border text-xs font-semibold cursor-pointer"
                style={{
                  backgroundColor: statusFilter === f.id ? 'var(--accent-soft)' : 'var(--surface)',
                  borderColor: statusFilter === f.id ? 'var(--accent)' : 'var(--border)',
                  color: statusFilter === f.id ? 'var(--accent)' : 'var(--ink-secondary)',
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Domain Filter Pills */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            type="button"
            onClick={() => setSelectedDomain('all')}
            className="px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer"
            style={{
              backgroundColor: selectedDomain === 'all' ? 'var(--ink)' : 'var(--surface)',
              borderColor: selectedDomain === 'all' ? 'var(--ink)' : 'var(--border)',
              color: selectedDomain === 'all' ? 'var(--bg)' : 'var(--ink-secondary)',
            }}
          >
            Tüm Alanlar ({manifest.totals.units})
          </button>
          {manifest.domains.map((d) => {
            const active = selectedDomain === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => setSelectedDomain(d.id)}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer"
                style={{
                  backgroundColor: active ? d.color : 'var(--surface)',
                  borderColor: active ? d.color : 'var(--border)',
                  color: active ? '#fff' : 'var(--ink-secondary)',
                }}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: active ? '#fff' : d.color }} />
                <span>{d.code}. {d.shortTitle}</span>
              </button>
            );
          })}
        </div>

        {/* Unit Cards Grid */}
        {filteredUnits.length === 0 ? (
          <div
            className="rounded-2xl border p-12 text-center"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--muted)' }}
          >
            Bu filtreye uyan ünite bulunamadı.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredUnits.map((unit) => {
              const domain = manifest.domains.find((d) => d.id === unit.domainId)!;
              const isDone = completedSet.has(unit.id);
              return (
                <button
                  key={unit.id}
                  type="button"
                  onClick={() => onOpenUnit(unit.id)}
                  className="group text-left rounded-2xl border p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 cursor-pointer"
                  style={{
                    backgroundColor: 'var(--surface)',
                    borderColor: isDone ? 'color-mix(in srgb, var(--success) 45%, var(--border))' : 'var(--border)',
                    boxShadow: 'var(--shadow-sm)',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span
                        className="inline-flex items-center gap-1.5 text-[11px] font-bold font-mono-code px-2.5 py-1 rounded-md"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${domain.color} 14%, transparent)`,
                          color: domain.color,
                        }}
                      >
                        <span>{unit.id}</span>
                        <span className="opacity-60">·</span>
                        <span className="font-sans font-semibold">{domain.shortTitle}</span>
                      </span>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {unit.hasLesson &&
                          (manifest.totals.lessonsWithNarrative ?? 0) < manifest.totals.units && (
                            <span
                              className="text-[10px] font-semibold px-2 py-0.5 rounded-full"
                              style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                            >
                              Ders
                            </span>
                          )}
                        {isDone && (
                          <CheckCircle2 className="w-4.5 h-4.5 shrink-0" style={{ color: 'var(--success)' }} />
                        )}
                      </div>
                    </div>

                    <h3
                      className="font-editorial text-[19px] font-semibold leading-snug group-hover:underline decoration-1 underline-offset-4"
                      style={{ color: 'var(--ink)' }}
                    >
                      {unit.title}
                    </h3>

                    {unit.coreQuestion && (
                      <p className="mt-2.5 text-[13.5px] italic leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                        {unit.coreQuestion}
                      </p>
                    )}
                  </div>

                  <div
                    className="mt-5 pt-3.5 border-t flex items-center justify-between gap-2 text-[11.5px] font-medium"
                    style={{ borderColor: 'var(--border)', color: 'var(--muted)' }}
                  >
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {unit.readingMinutes} dk
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Table2 className="w-3.5 h-3.5" />
                        {unit.tableCount}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        {unit.glossaryCount} kavram
                      </span>
                      {unit.mathCount > 0 && (
                        <span className="inline-flex items-center gap-0.5" style={{ color: 'var(--accent)' }}>
                          <Sigma className="w-3.5 h-3.5" />
                          {unit.mathCount}
                        </span>
                      )}
                    </div>
                    <ArrowRight
                      className="w-4 h-4 transition-transform group-hover:translate-x-1 shrink-0"
                      style={{ color: 'var(--accent)' }}
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
