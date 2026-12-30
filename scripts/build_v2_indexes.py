#!/usr/bin/env python3
"""
Unius Libri · Eğitim Bilimleri Akademisi v2.0
Deterministik Dizin, Matris, Sözlük, Kuramcılar, Kaynakça, Arama ve Soru Bankası Derleyicisi.

24 adet `src/data/units/unit-*.json` ve 4 adet `src/data/questions/questions-group-*.json`
dosyasını okuyarak:
- Her `unit-*.json` içindeki `wordCount`, `readingMinutes`, `tableCount`, `mathCount`,
  `glossaryCount`, `distinctionCount`, `scenarioCount`, `lesson.*` ve `lesson.toc` alanlarını
  gerçek içerikten yeniden hesaplar ve günceller.
- `manifest.json`, `matrix.json`, `glossary.json`, `thinkers.json`, `references.json`,
  `search-index.json` ve `quiz-bank.json` dosyalarını deterministik olarak üretir.
- Ham `$` (unit JSON içinde), dengesiz `$` (sorularda), boş LaTeX ve `"külliyat"` ihlallerini denetler.
"""

from __future__ import annotations

import json
import math
import re
from collections import Counter
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
DATA_DIR = ROOT / "src" / "data"
UNITS_DIR = DATA_DIR / "units"
QUESTIONS_DIR = DATA_DIR / "questions"

FOLD_MAP = str.maketrans({
    "\u0131": "i", "\u0130": "i", "I": "i",
    "\u015f": "s", "\u015e": "s",
    "\u011f": "g", "\u011e": "g",
    "\u00fc": "u", "\u00dc": "u",
    "\u00f6": "o", "\u00d6": "o",
    "\u00e7": "c", "\u00c7": "c",
    "\u00e2": "a", "\u00c2": "a",
    "\u00ee": "i", "\u00ce": "i",
    "\u00fb": "u", "\u00db": "u",
})

DOMAINS: list[dict[str, Any]] = [
    {
        "id": "1",
        "code": "I",
        "title": "Eğitimin Temel Kavramları ve Türk Millî Eğitim Sistemi",
        "shortTitle": "Temel Kavramlar & TMES",
        "description": "Eğitim, kültür, sistem ve işlev kavramları; 1739 s. Kanun'un 14 ilkesi, TMES yapısı ve program temelleri.",
        "color": "#8B2635",
        "unitIds": ["1.1", "1.2"],
    },
    {
        "id": "2",
        "code": "II",
        "title": "Eğitimin Temelleri",
        "shortTitle": "Eğitimin Temelleri",
        "description": "Felsefi, toplumsal, ekonomik, tarihsel, hukuki, politik, teknolojik ve psikolojik temeller.",
        "color": "#6B3A4A",
        "unitIds": ["2.1", "2.2"],
    },
    {
        "id": "3",
        "code": "III",
        "title": "Türkiye Yüzyılı Maarif Modeli (TYMM)",
        "shortTitle": "Maarif Modeli (TYMM)",
        "description": "Öğrenci profili, kavramsal beceriler, eğilimler, SDÖB, Erdem–Değer–Eylem, okuryazarlık, öğrenme kanıtları ve değer öğretimi.",
        "color": "#9A6B26",
        "unitIds": ["3.1", "3.2", "3.3"],
    },
    {
        "id": "4",
        "code": "IV",
        "title": "Eğitim Yönetimi, Öğretmenlik ve Eğitim Teknolojileri",
        "shortTitle": "Yönetim & EdTech",
        "description": "Kurumlar, 7528 s. ÖMK, örgüt ve liderlik kuramları, TPACK/SAMR/PICRAT, CoI/TD, öğrenme analitikleri ve Mayer'in 12 ilkesi.",
        "color": "#3F5C6E",
        "unitIds": ["4.1", "4.2", "4.3"],
    },
    {
        "id": "5",
        "code": "V",
        "title": "Öğretim Yöntem ve Teknikleri",
        "shortTitle": "ÖYT & Tasarım",
        "description": "Öğretim ilkeleri, üst düzey düşünme becerileri, çağdaş öğrenme-öğretme kuramları, stratejiler, 25+ teknik ve öğretim tasarımı.",
        "color": "#34597E",
        "unitIds": ["5.1", "5.2"],
    },
    {
        "id": "6",
        "code": "VI",
        "title": "Sınıf Yönetimi",
        "shortTitle": "Sınıf Yönetimi",
        "description": "Doyle'un 6 yapısal özelliği, öğretmen rolleri/tipleri, liderlik, yönetim ve disiplin modelleri ile zaman yönetimi.",
        "color": "#A65336",
        "unitIds": ["6.1", "6.2"],
    },
    {
        "id": "7",
        "code": "VII",
        "title": "Gelişim Psikolojisi",
        "shortTitle": "Gelişim Psikolojisi",
        "description": "Temel kavramlar ve ilkeler; fiziksel, bilişsel, dil, kişilik ve ahlak gelişimi; psikoloji ekolleri ve araştırma desenleri.",
        "color": "#2C5E50",
        "unitIds": ["7.1", "7.2"],
    },
    {
        "id": "8",
        "code": "VIII",
        "title": "Öğrenme Psikolojisi",
        "shortTitle": "Öğrenme Psikolojisi",
        "description": "Klasik/edimsel koşullanma alt ilkeleri, pekiştirme tarifeleri, Thorndike, Guthrie, Bandura, Tolman, Gestalt ve bilgiyi işleme.",
        "color": "#2F6F5E",
        "unitIds": ["8.1", "8.2"],
    },
    {
        "id": "9",
        "code": "IX",
        "title": "Rehberlik, İletişim ve Özel Eğitim",
        "shortTitle": "PDR, İletişim & Özel Eğ.",
        "description": "Rehberlik ilkeleri, hizmetleri, türleri, bireyi tanıma, etkili iletişim, 2020 RPD örgütü, danışma kuramları ve özel eğitim/BEP/BİLSEM.",
        "color": "#8E4B3B",
        "unitIds": ["9.1", "9.2"],
    },
    {
        "id": "10",
        "code": "X",
        "title": "Ölçme ve Değerlendirme",
        "shortTitle": "Ölçme & İstatistik",
        "description": "Ölçek türleri, hata, değerlendirme türleri, geçerlik/güvenirlik, değişkenler/korelasyon, z/T, madde analizi ve ölçme araçları.",
        "color": "#6E4378",
        "unitIds": ["10.1", "10.2"],
    },
    {
        "id": "11",
        "code": "XI",
        "title": "Program Okuryazarlığı ve Tasarımı",
        "shortTitle": "Program Tasarımı",
        "description": "Program öğeleri, hedef özellikleri, Bloom/Krathwohl/Simpson taksonomileri, içerik ilkeleri, eğitim durumları ve tasarım modelleri.",
        "color": "#5B4E8A",
        "unitIds": ["11.1", "11.2"],
    },
]

EXPECTED_UNITS = [uid for d in DOMAINS for uid in d["unitIds"]]
UNIT_TO_DOMAIN = {uid: d["id"] for d in DOMAINS for uid in d["unitIds"]}

BRIDGES_DEF = [
    {
        "id": "bridge-1",
        "number": 1,
        "title": "Felsefeden Öğrenci Profiline ve Programa",
        "description": "Eğitimin amaç ve felsefi temellerinin (2.1), Türkiye Yüzyılı Maarif Modeli'nin öğrenci profili ve değerler çerçevesiyle (3.1–3.2) birleşip program öğeleri ve tasarım yaklaşımlarına (11.1–11.2) dönüşüm hattı.",
        "unitIds": ["1.1", "2.1", "3.1", "3.2", "11.1", "11.2"],
    },
    {
        "id": "bridge-2",
        "number": 2,
        "title": "Gelişimden Öğrenmeye ve Öğretim Tasarımına",
        "description": "Öğrenenin gelişimsel hazırbulunuşluk ve bilişsel sınırlarını (7.1–7.2) öğrenme psikolojisi mekanizmalarıyla (8.1–8.2) birleştirerek strateji, yöntem, teknik ve öğretim tasarımına (5.1–5.2) aktaran çekirdek eksen.",
        "unitIds": ["7.1", "7.2", "8.1", "8.2", "5.1", "5.2"],
    },
    {
        "id": "bridge-3",
        "number": 3,
        "title": "Kanıta Dayalı Ölçme, Öğrenme Kanıtları ve Geri Bildirim",
        "description": "Hedef ve belirtke tablosu kurgusunun (11.1), TYMM öğrenme kanıtları (3.3), psikometrik nitelikler ve madde/istatistik çözümlemesi (10.1–10.2) ile dijital öğrenme analitiklerine (4.2) uzanan veri zinciri.",
        "unitIds": ["11.1", "3.3", "10.1", "10.2", "4.2"],
    },
    {
        "id": "bridge-4",
        "number": 4,
        "title": "Yönetim, Sınıf İklimi, İletişim ve Psikososyal Destek",
        "description": "Örgüt/liderlik ve okul kültüründen (4.1) sınıfın yapısal özellikleri ve disiplin modellerine (6.1–6.2), oradan rehberlik hizmetleri, etkili iletişim ve kapsayıcı özel eğitime (9.1–9.2) inen insan ve iklim hattı.",
        "unitIds": ["4.1", "6.1", "6.2", "9.1", "9.2"],
    },
    {
        "id": "bridge-5",
        "number": 5,
        "title": "Bilişsel Yükten Çoklu Ortama ve Dijital Okuryazarlığa",
        "description": "Bilgiyi işleme ve bilişsel yük kuramlarının (8.2) teknoloji entegrasyonu (4.2), Mayer'in 12 çoklu ortam ilkesi ve okuryazarlık becerileriyle (4.3) TYMM sistem/okuryazarlık çerçevesine (3.2) bağlanması.",
        "unitIds": ["8.2", "4.2", "4.3", "3.2"],
    },
    {
        "id": "bridge-6",
        "number": 6,
        "title": "Tarihsel Mirastan Mevzuata ve Öğretmenlik Mesleğine",
        "description": "Osmanlı'dan Cumhuriyet'e eğitim kırılmaları ve hukuki temellerin (2.2), 1739 s. Kanun ilkeleri (1.2), 7528 s. ÖMK ve güncel kurum yapısıyla (4.1) bugünün sınıf uygulamasına (3.3) uzanan kurumsal eksen.",
        "unitIds": ["2.2", "1.2", "4.1", "3.3"],
    },
]

YASA_KEYWORDS = (
    "kanun", "yasa", "yönetmelik", "nizamname", "cbk", "anayasa", "khk",
    "tevhid", "maarif-i", "şûra", "sura", "bep", "bilsem", "tymm", "meb ",
    "1739", "222", "430", "637", "3803", "6234", "4306", "6287", "7528", "573",
)
MODEL_KEYWORDS = (
    "model", "kuram", "yaklaşım", "ilke", "taksonomi", "teori", "çerçeve",
    "matris", "strateji", "desen", "yöntem", "şema", "sistemi", "ekol",
    "tpack", "samr", "picrat", "rat", "assure", "addie", "cipp", "coi",
    "ctml", "riasec", "wdep", "5e", "7e", "kr-20", "kr-21", "mayer",
)


def tr_fold(s: str) -> str:
    return s.replace("\u0130", "i").replace("I", "i").lower().translate(FOLD_MAP)


def tr_letter(s: str) -> str:
    if not s:
        return "#"
    ch = s.strip()[0]
    if ch in ("i", "İ"):
        return "İ"
    if ch in ("ı", "I"):
        return "I"
    return ch.upper()


def unit_sort_key(uid: str) -> tuple[int, ...]:
    return tuple(int(p) for p in uid.split("."))


def slug_from_id(uid: str) -> str:
    return uid.replace(".", "-")


def count_runs_math(runs: list[dict[str, Any]]) -> tuple[int, int]:
    math_c = 0
    empty_c = 0
    for r in runs:
        if r.get("type") == "math":
            math_c += 1
            if not str(r.get("latex", "")).strip():
                empty_c += 1
    return math_c, empty_c


def check_text_hygiene(obj: Any, ctx: str, errors: list[str], allow_dollar: bool = False) -> None:
    if isinstance(obj, str):
        if "külliyat" in obj.lower():
            errors.append(f"{ctx}: forbidden word 'külliyat'")
        if allow_dollar:
            if obj.count("$") % 2 != 0:
                errors.append(f"{ctx}: odd '$' count")
        elif "$" in obj:
            errors.append(f"{ctx}: raw '$' found in unit JSON string ({obj[:80]!r})")
    elif isinstance(obj, list):
        for i, item in enumerate(obj):
            check_text_hygiene(item, f"{ctx}[{i}]", errors, allow_dollar=allow_dollar)
    elif isinstance(obj, dict):
        for k, v in obj.items():
            # Allow latex fields to hold anything KaTeX needs (but still disallow külliyat)
            if k == "latex":
                if isinstance(v, str) and "külliyat" in v.lower():
                    errors.append(f"{ctx}.latex: forbidden word 'külliyat'")
                continue
            check_text_hygiene(v, f"{ctx}.{k}", errors, allow_dollar=allow_dollar)


def recompute_unit_metrics(u: dict[str, Any]) -> tuple[int, int]:
    """Recompute unit & lesson counts/toc directly from blocks and return (empty_math, total_unit_words)."""
    empty_math = 0
    sec_words = 0
    sec_tables = 0
    sec_math = 0

    for sec in u.get("sections", []):
        for b in sec.get("blocks", []):
            bt = b.get("type")
            if bt == "paragraph":
                sec_words += len(b.get("text", "").split())
                mc, ec = count_runs_math(b.get("runs", []))
                sec_math += mc
                empty_math += ec
            elif bt == "table":
                sec_tables += 1
                rows = b.get("rows", [])
                headers = b.get("headers", [])
                b["rowCount"] = len(rows)
                b["colCount"] = len(headers)
                for row in [headers] + rows:
                    for c in row:
                        sec_words += len(c.get("text", "").split())
                        mc, ec = count_runs_math(c.get("runs", []))
                        sec_math += mc
                        empty_math += ec

    u["wordCount"] = sec_words
    u["readingMinutes"] = max(2, math.ceil(sec_words / 200))
    u["tableCount"] = sec_tables
    u["mathCount"] = sec_math
    u["glossaryCount"] = len(u.get("glossaryTerms", []))
    u["distinctionCount"] = len(u.get("distinctions", []))
    u["scenarioCount"] = len(u.get("scenarios", []))

    lesson = u.get("lesson")
    lesson_words = 0
    if lesson:
        l_words = 0
        l_tables = 0
        l_math = 0
        l_imgs = 0
        h_seq = 0
        toc: list[dict[str, Any]] = []
        slug = u["slug"]

        for b in lesson.get("blocks", []):
            bt = b.get("type")
            if bt == "heading":
                h_seq += 1
                lvl = int(b.get("level", 2))
                if not b.get("id"):
                    b["id"] = f"lesson-{slug}-h-{h_seq}"
                text = b.get("text", "")
                l_words += len(text.split())
                mc, ec = count_runs_math(b.get("runs", []))
                l_math += mc
                empty_math += ec
                if lvl <= 3:
                    toc.append({"id": b["id"], "level": lvl, "text": text})
            elif bt in ("paragraph", "quote"):
                l_words += len(b.get("text", "").split())
                mc, ec = count_runs_math(b.get("runs", []))
                l_math += mc
                empty_math += ec
            elif bt == "list":
                for it in b.get("items", []):
                    l_words += len(it.get("text", "").split())
                    mc, ec = count_runs_math(it.get("runs", []))
                    l_math += mc
                    empty_math += ec
            elif bt == "table":
                l_tables += 1
                rows = b.get("rows", [])
                headers = b.get("headers", [])
                b["rowCount"] = len(rows)
                b["colCount"] = len(headers)
                for row in [headers] + rows:
                    for c in row:
                        l_words += len(c.get("text", "").split())
                        mc, ec = count_runs_math(c.get("runs", []))
                        l_math += mc
                        empty_math += ec
            elif bt == "image":
                l_imgs += 1

        lesson["wordCount"] = l_words
        lesson["readingMinutes"] = max(3, math.ceil(l_words / 200))
        lesson["headingCount"] = h_seq
        lesson["tableCount"] = l_tables
        lesson["mathCount"] = l_math
        lesson["imageCount"] = l_imgs
        lesson["toc"] = toc
        lesson_words = l_words

    return empty_math, sec_words + lesson_words


# Curated, strictly typed reference registry for `thinkers.json`
# Each entry: (id, name, category, aliases_tuple, clean_note)
# Automatically filtered so ONLY entries matching >= 1 unit via strict whole-word regex appear.
THINKERS_REGISTRY: list[tuple[str, str, str, tuple[str, ...], str]] = [
    # --- KURAMCILAR (gerçek kişiler) ---
    ("piaget", "Jean Piaget", "kuramci", ("piaget",), "Bilişsel gelişim evreleri, şema/dengeleme ve özerk–dışa bağlı ahlak."),
    ("vygotsky", "Lev Vygotsky", "kuramci", ("vygotsky",), "Sosyokültürel gelişim, ZPD, yapı iskelesi ve içsel konuşma."),
    ("bruner", "Jerome Bruner", "kuramci", ("bruner",), "Buluş yoluyla öğretim, sarmal program ve üç temsil biçimi."),
    ("freud", "Sigmund Freud", "kuramci", ("freud",), "Psikanalitik kuram, 5 psikoseksüel evre ve savunma mekanizmaları."),
    ("erikson", "Erik Erikson", "kuramci", ("erikson",), "Yaşam boyu 8 evreli psikososyal gelişim kuramı."),
    ("marcia", "James Marcia", "kuramci", ("marcia",), "Ergenlikte 4 kimlik statüsü (başarılı, moratoryum, ipotekli, dağınık)."),
    ("kohlberg", "Lawrence Kohlberg", "kuramci", ("kohlberg",), "3 düzey / 6 evreli ahlak gelişimi ve ahlaki ikilem yaklaşımı."),
    ("gilligan", "Carol Gilligan", "kuramci", ("gilligan",), "Bakım etiği perspektifiyle Kohlberg’in ahlak kuramına eleştiri."),
    ("bowlby", "John Bowlby", "kuramci", ("bowlby",), "Bağlanma kuramı ve içsel çalışma modelleri."),
    ("ainsworth", "Mary Ainsworth", "kuramci", ("ainsworth",), "Yabancı Durum deneyi ve bağlanma örüntüleri sınıflaması."),
    ("bronfenbrenner", "Urie Bronfenbrenner", "kuramci", ("bronfenbrenner",), "5 katmanlı ekolojik sistemler kuramı."),
    ("gallahue", "David L. Gallahue", "kuramci", ("gallahue",), "Kum saati motor gelişim modeli ve 4 motor dönem."),
    ("chomsky", "Noam Chomsky", "kuramci", ("chomsky",), "Doğuştancı dil edinim aygıtı (LAD) ve evrensel dilbilgisi."),
    ("pavlov", "Ivan P. Pavlov", "kuramci", ("pavlov",), "Klasik koşullanma, sönme, genelleme ve ayırt etme."),
    ("watson", "John B. Watson", "kuramci", ("watson",), "Klasik davranışçılık ve Küçük Albert deneyi."),
    ("thorndike", "Edward L. Thorndike", "kuramci", ("thorndike",), "Bağlaşımcılık kuramı; 3 birincil ve 6 ikincil öğrenme yasası."),
    ("guthrie", "Edwin R. Guthrie", "kuramci", ("guthrie",), "Bitişiklik kuramı ve alışkanlık kırma yöntemleri (eşik, bıktırma, zıt tepki)."),
    ("skinner", "B. F. Skinner", "kuramci", ("skinner",), "Edimsel koşullanma, pekiştirme tarifeleri ve programlı öğretim."),
    ("ferster", "Charles B. Ferster", "kuramci", ("ferster",), "Skinner ile pekiştirme tarifelerinin deneysel sınıflaması (1957)."),
    ("garcia", "John Garcia", "kuramci", ("garcia",), "Olumsuz tat kaçınması ve biyolojik hazırlıklılık (Garcia etkisi)."),
    ("bandura", "Albert Bandura", "kuramci", ("bandura",), "Sosyal bilişsel kuram, model alma, öz-yeterlik ve karşılıklı belirleyicilik."),
    ("tolman", "Edward C. Tolman", "kuramci", ("tolman",), "Amaçlı davranışçılık, gizil öğrenme ve bilişsel harita."),
    ("wertheimer", "Max Wertheimer", "kuramci", ("wertheimer",), "Gestalt psikolojisinin kurucusu ve phi fenomeni."),
    ("kohler", "Wolfgang Köhler", "kuramci", ("köhler", "kohler"), "Sultan deneyi ve içgörüsel (kavrayarak) öğrenme."),
    ("koffka", "Kurt Koffka", "kuramci", ("koffka",), "Gestalt kuramı ve algısal örgütleme ilkelerinin sistematikleştirilmesi."),
    ("dewey", "John Dewey", "kuramci", ("dewey",), "Pragmatizm, ilerlemecilik, yaşayarak öğrenme ve araştırma–inceleme."),
    ("ausubel", "David P. Ausubel", "kuramci", ("ausubel",), "Anlamlı öğrenme, sunuş yoluyla öğretim ve ön düzenleyiciler."),
    ("gagne", "Robert M. Gagné", "kuramci", ("gagné", "gagne"), "9 öğretim durumu ve 5 öğrenme ürünü sınıflaması."),
    ("bloom", "Benjamin S. Bloom", "kuramci", ("bloom",), "Bilişsel alan taksonomisi (1956) ve Tam Öğrenme modeli."),
    ("krathwohl", "David R. Krathwohl", "kuramci", ("krathwohl",), "Duyuşsal alan taksonomisi (1964) ve Yenilenmiş Bloom (2001)."),
    ("anderson", "Lorin W. Anderson", "kuramci", ("lorin anderson", "lorin w. anderson", "anderson ve krathwohl", "anderson & krathwohl"), "Yenilenmiş Bloom Taksonomisi (2001) eş editörü."),
    ("simpson", "Elizabeth J. Simpson", "kuramci", ("simpson",), "7 basamaklı psikomotor alan taksonomisi (1972)."),
    ("harrow", "Anita J. Harrow", "kuramci", ("harrow",), "Psikomotor alan taksonomisi (1972) alternatifi."),
    ("semerci", "Çetin Semerci", "kuramci", ("semerci",), "Eleştirel Düşünme Taksonomisi (EDTAKS)."),
    ("carroll", "John B. Carroll", "kuramci", ("carroll",), "Okulda öğrenme modeli (zaman ve yetenek dengesi)."),
    ("gardner", "Howard Gardner", "kuramci", ("gardner",), "Çoklu zekâ kuramı (8 zekâ alanı)."),
    ("keller", "Fred S. Keller", "kuramci", ("keller",), "Keller Planı (bireyselleştirilmiş öğretim sistemi — PSI)."),
    ("tomlinson", "Carol Ann Tomlinson", "kuramci", ("tomlinson",), "Farklılaştırılmış öğretim (içerik, süreç, ürün, ortam)."),
    ("nunley", "Kathie F. Nunley", "kuramci", ("nunley",), "Basamaklı öğretim programı (C–B–A basamakları)."),
    ("deporter", "Bobbi DePorter", "kuramci", ("deporter",), "Kuantum öğrenme yaklaşımı."),
    ("caine", "Renate & Geoffrey Caine", "kuramci", ("caine",), "Beyin temelli öğrenme ilkeleri."),
    ("de-bono", "Edward de Bono", "kuramci", ("de bono",), "Altı Şapkalı Düşünme ve yanal düşünme tekniği."),
    ("osborn", "Alex F. Osborn", "kuramci", ("osborn",), "Beyin fırtınası tekniği ve yargıyı erteleme kuralı."),
    ("aronson", "Elliot Aronson", "kuramci", ("aronson",), "Jigsaw (Ayrılıp Birleşme) işbirlikli öğrenme tekniği."),
    ("slavin", "Robert E. Slavin", "kuramci", ("slavin",), "ÖTBB (STAD) ve TOT işbirlikli öğrenme teknikleri."),
    ("atkinson-shiffrin", "Richard Atkinson & Richard Shiffrin", "kuramci", ("atkinson", "shiffrin"), "Üç depolu bilgiyi işleme modeli (duyusal, kısa süreli, uzun süreli)."),
    ("baddeley", "Alan D. Baddeley", "kuramci", ("baddeley",), "Çalışma belleği modeli (1974 üç bileşen; 2000 olaysal tampon)."),
    ("tulving", "Endel Tulving", "kuramci", ("tulving",), "Anlamsal, anısal ve işlemsel uzun süreli bellek ayrımı."),
    ("paivio", "Allan Paivio", "kuramci", ("paivio",), "İkili kodlama kuramı (sözel ve görsel kanallar)."),
    ("sweller", "John Sweller", "kuramci", ("sweller",), "Bilişsel Yük Kuramı (asıl, dışsal ve etkili yük)."),
    ("kalyuga", "Slava Kalyuga", "kuramci", ("kalyuga",), "Uzmanlık tersine dönme etkisi (expertise reversal effect)."),
    ("weiner", "Bernard Weiner", "kuramci", ("weiner",), "Yükleme kuramı (denetim odağı, değişmezlik, kontrol edilebilirlik)."),
    ("mayer", "Richard E. Mayer", "kuramci", ("mayer",), "Bilişsel Çoklu Ortam Öğrenme Kuramı ve 12 tasarım ilkesi."),
    ("dale", "Edgar Dale", "kuramci", ("dale",), "Yaşantı Konisi (somuttan soyuta öğrenme yaşantıları)."),
    ("tyler", "Ralph W. Tyler", "kuramci", ("tyler",), "Hedefe dayalı rasyonel program geliştirme ve değerlendirme modeli."),
    ("taba", "Hilda Taba", "kuramci", ("taba",), "Tümevarımcı, öğretmenden yukarıya program geliştirme modeli."),
    ("stufflebeam", "Daniel L. Stufflebeam", "kuramci", ("stufflebeam",), "CIPP (Bağlam–Girdi–Süreç–Ürün) değerlendirme modeli."),
    ("stake", "Robert E. Stake", "kuramci", ("stake",), "Uygunluk–Olasılık ve İhtiyaca Cevap Verici değerlendirme modelleri."),
    ("metfessel-michael", "Newton Metfessel & William Michael", "kuramci", ("metfessel",), "Paydaş katılımlı 8 adımlı program değerlendirme modeli."),
    ("provus", "Malcolm Provus", "kuramci", ("provus",), "Farklar (Discrepancy) program değerlendirme yaklaşımı."),
    ("eisner", "Elliot W. Eisner", "kuramci", ("eisner",), "İhmal edilen program ve eğitsel eleştiri/uzmanlık değerlendirme modeli."),
    ("posner", "George J. Posner", "kuramci", ("posner",), "5 eşzamanlı program türü sınıflaması (1992)."),
    ("jackson", "Philip W. Jackson", "kuramci", ("jackson",), "Örtük program (hidden curriculum) kavramını literatüre kazandıran eğitimci."),
    ("vallance", "Elizabeth Vallance", "kuramci", ("vallance",), "Örtük programın toplumsallaştırıcı işlev analizi."),
    ("demirel", "Özcan Demirel", "kuramci", ("demirel",), "Türkiye’de sistemli program geliştirme modeli ve terminolojisi."),
    ("erturk", "Selahattin Ertürk", "kuramci", ("ertürk", "erturk"), "Eğitimde istendik davranış değişikliği tanımı ve program geliştirme."),
    ("oliva", "Peter F. Oliva", "kuramci", ("oliva",), "12 bileşenli bütünleşik program geliştirme modeli."),
    ("wheeler", "D. K. Wheeler", "kuramci", ("wheeler",), "Dairesel ve geri bildirimli program geliştirme modeli."),
    ("hunkins", "Francis P. Hunkins", "kuramci", ("hunkins",), "Karar verme odaklı program geliştirme modeli."),
    ("doyle", "Walter Doyle", "kuramci", ("doyle",), "Sınıf ekolojisinin 6 yapısal özelliği."),
    ("basar", "Hüseyin Başar", "kuramci", ("başar", "basar"), "Sınıf yönetimi modelleri (tepkisel, önlemsel, gelişimsel, bütünsel)."),
    ("canter", "Lee Canter", "kuramci", ("canter",), "Güvengen (assertive) disiplin modeli."),
    ("kounin", "Jacob S. Kounin", "kuramci", ("kounin",), "Dalga etkisi, gözü açık olma (withitness) ve sınıf akışı."),
    ("gordon", "Thomas Gordon", "kuramci", ("gordon",), "Etkili Öğretmenlik Eğitimi (EÖE), ben dili ve 12 iletişim engeli."),
    ("glasser", "William Glasser", "kuramci", ("glasser",), "Seçim kuramı, Gerçeklik Terapisi (WDEP) ve nitelikli okul."),
    ("dreikurs", "Rudolf Dreikurs", "kuramci", ("dreikurs",), "Mantıksal sonuçlar ve öğrencinin 4 hatalı hedefi."),
    ("ginott", "Haim G. Ginott", "kuramci", ("ginott",), "Uyumlu iletişim ve davranışı yargılamadan yönlendirme."),
    ("jones", "Fred Jones", "kuramci", ("fred jones", "jones"), "Pozitif sınıf disiplini, beden dili ve tercihli etkinlik zamanı."),
    ("redl-wattenberg", "Fritz Redl & William Wattenberg", "kuramci", ("redl", "wattenberg"), "Grup dinamikleri ve sınıf içi destekleyici disiplin teknikleri."),
    ("curwin-mendler", "Richard Curwin & Allen Mendler", "kuramci", ("curwin", "mendler"), "Onuru koruyarak disiplin (Discipline with Dignity)."),
    ("dokmen", "Üstün Dökmen", "kuramci", ("dökmen", "dokmen"), "İletişim çatışmaları ve 3 basamaklı empati modeli."),
    ("rogers", "Carl R. Rogers", "kuramci", ("rogers",), "Birey merkezli (hümanistik) danışma ve koşulsuz olumlu kabul."),
    ("beck", "Aaron T. Beck", "kuramci", ("beck",), "Bilişsel Terapi (BDT), otomatik düşünceler ve bilişsel üçlü."),
    ("ellis", "Albert Ellis", "kuramci", ("ellis",), "Akılcı Duygusal Davranışçı Terapi (ADDT / ABCDE)."),
    ("perls", "Fritz Perls", "kuramci", ("perls",), "Gestalt psikolojik danışma, şimdi ve burada ve tamamlanmamış işler."),
    ("wolpe", "Joseph Wolpe", "kuramci", ("wolpe",), "Sistematik duyarsızlaştırma ve karşıt koşullanma."),
    ("frankl", "Viktor E. Frankl", "kuramci", ("frankl",), "Logoterapi ve varoluşçu anlam arayışı."),
    ("parsons", "Frank Parsons", "kuramci", ("parsons",), "Özellik–Faktör mesleki rehberlik kuramının kurucusu."),
    ("holland", "John L. Holland", "kuramci", ("holland",), "RIASEC 6 kişilik ve çalışma ortamı tipolojisi."),
    ("super", "Donald E. Super", "kuramci", ("donald super", "super"), "Yaşam boyu–yaşam alanı kariyer gelişim kuramı ve benlik kavramı."),
    ("ginzberg", "Eli Ginzberg", "kuramci", ("ginzberg",), "Gelişimsel meslek seçimi dönemleri (fantezi, deneme, gerçekçi)."),
    ("roe", "Anne Roe", "kuramci", ("anne roe", "roe"), "Erken çocukluk ve temel gereksinimlere dayalı meslek seçimi kuramı."),
    ("bourdieu", "Pierre Bourdieu", "kuramci", ("bourdieu",), "Kültürel sermaye, habitus ve toplumsal yeniden üretim."),
    ("althusser", "Louis Althusser", "kuramci", ("althusser",), "Devletin ideolojik aygıtları (DİA) ve okulun yeniden üretim rolü."),
    ("gokalp", "Ziya Gökalp", "kuramci", ("gökalp", "gokalp"), "Milli kültür (hars) ve uygarlık (medeniyet) ayrımıyla eğitim sosyolojisi."),
    ("prens-sabahattin", "Prens Sabahattin", "kuramci", ("sabahattin",), "Bireyci eğitim, teşebbüs-i şahsi ve ademi merkeziyet."),
    ("baltacioglu", "İsmail Hakkı Baltacıoğlu", "kuramci", ("baltacıoğlu", "baltacioglu"), "İçtimai mektep ve üretim temelli eğitim anlayışı."),
    ("brameld", "Theodore Brameld", "kuramci", ("brameld",), "Yeniden kurmacılık (reconstructionism) eğitim felsefesi."),
    ("berkson", "Isaac Berkson", "kuramci", ("berkson",), "Toplumsal reform ve kültürel devamlılık vurgulu yeniden kurmacılık."),
    ("bagley", "William C. Bagley", "kuramci", ("bagley",), "Esasicilik (essentialism) akımının başlıca savunucusu."),
    ("becker", "Gary S. Becker", "kuramci", ("becker",), "İnsan (beşeri) sermayesi kuramı ve eğitimin getiri oranı."),
    ("schultz", "Theodore W. Schultz", "kuramci", ("schultz",), "Ekonomik büyümede beşeri sermaye yatırımı yaklaşımı."),
    ("spence", "Michael Spence", "kuramci", ("spence",), "İşgücü piyasasında sinyal/eleme kuramı."),
    ("marx", "Karl Marx", "kuramci", ("marx",), "Tarihsel materyalizm, çatışmacı bakış ve politeknik eğitim temeli."),
    ("weber", "Max Weber", "kuramci", ("weber",), "Bürokrasi kuramı ve statü/tabakalaşma çözümlemesi."),
    ("fayol", "Henri Fayol", "kuramci", ("fayol",), "Yönetim süreci yaklaşımı ve 14 yönetim ilkesi."),
    ("taylor", "Frederick W. Taylor", "kuramci", ("taylor",), "Bilimsel yönetim yaklaşımı ve iş bölümü/verimlilik ilkeleri."),
    ("mayo", "Elton Mayo", "kuramci", ("mayo",), "Hawthorne araştırmaları ve insan ilişkileri yaklaşımı."),
    ("lewin", "Kurt Lewin", "kuramci", ("lewin",), "Otokratik, demokratik ve serbest liderlik stilleri ile alan kuramı."),
    ("schein", "Edgar H. Schein", "kuramci", ("schein",), "3 katmanlı örgütsel kültür buzdağı modeli."),
    ("hoy-miskel", "Wayne K. Hoy & Cecil G. Miskel", "kuramci", ("hoy", "miskel"), "Açık sosyal sistem olarak okul ve örgüt iklimi."),
    ("bush", "Tony Bush", "kuramci", ("bush",), "Eğitim yönetimi kuramları ve liderlik modelleri sınıflaması."),
    ("papert", "Seymour Papert", "kuramci", ("papert",), "Teknosentrizm eleştirisi ve yapısalcı (constructionist) öğrenme."),
    ("cuban", "Larry Cuban", "kuramci", ("cuban",), "Okullarda teknoloji entegrasyonu ve değişim direnci analizi."),
    ("puentedura", "Ruben R. Puentedura", "kuramci", ("puentedura",), "SAMR teknoloji entegrasyonu modeli."),
    ("hughes", "Joan E. Hughes", "kuramci", ("hughes",), "RAT (Yerine Koyma–Artırma–Dönüştürme) çerçevesi (2006)."),
    ("kimmons", "Royce Kimmons", "kuramci", ("kimmons",), "PICRAT öğrenci–teknoloji etkileşim matrisi (2020)."),
    ("moore", "Michael G. Moore", "kuramci", ("moore",), "Etkileşimsel Uzaklık Kuramı (diyalog, yapı, özerklik)."),
    ("garrison-anderson-archer", "Randy Garrison, Terry Anderson & Walter Archer", "kuramci", ("garrison", "archer"), "Sorgulama Topluluğu (CoI) 3 buradalık çerçevesi."),
    ("creswell", "John W. Creswell", "kuramci", ("creswell",), "Nicel, nitel ve karma yöntem araştırma desenleri."),
    ("stevens", "S. S. Stevens", "kuramci", ("stevens",), "Dört ölçme ölçeği düzeyi (sınıflama, sıralama, eşit aralıklı, oranlı)."),
    ("cronbach", "Lee J. Cronbach", "kuramci", ("cronbach",), "Cronbach alfa iç tutarlılık katsayısı ve yapı geçerliği."),
    ("raths", "Louis E. Raths", "kuramci", ("raths",), "Değer açıklama (values clarification) yaklaşımı."),
    ("lickona", "Thomas Lickona", "kuramci", ("lickona",), "Karakter eğitimi ve bütüncül değer geliştirme."),
    ("nizamulmulk", "Nizamülmülk", "kuramci", ("nizamülmülk", "nizamulmulk"), "Büyük Selçuklu Nizamiye Medreselerinin kurucusu."),
    ("ahi-evran", "Ahi Evran", "kuramci", ("ahi evran",), "Ahilik mesleki ve ahlaki eğitim teşkilatı."),
    ("yucel-tonguc", "Hasan Âli Yücel & İsmail Hakkı Tonguç", "kuramci", ("yücel", "tonguç", "tonguc"), "Köy Enstitülerinin kurumsal ve pedagojik öncüleri."),
    ("akyuz", "Yahya Akyüz", "kuramci", ("akyüz", "akyuz"), "Türk eğitim tarihi alanında temel başvuru kaynağı yazarı."),
    # --- MODELLER, KURAMLAR VE ÇERÇEVELER ---
    ("tymm", "Türkiye Yüzyılı Maarif Modeli (TYMM)", "model", ("tymm", "maarif modeli"), "2024 beceri, değer, eğilim ve okuryazarlık temelli bütüncül program çerçevesi."),
    ("erdem-deger-eylem", "Erdem–Değer–Eylem Çerçevesi", "model", ("erdem–değer–eylem", "erdem-değer-eylem", "erdem deger eylem"), "TYMM’nin 3 çatı değer, 20 değer ve 3 nihai hedef mimarisi."),
    ("tpack", "TPACK Çerçevesi", "model", ("tpack",), "Teknolojik Pedagojik Alan Bilgisi (7 kesişim bölgesi)."),
    ("samr", "SAMR Modeli", "model", ("samr",), "Yerine Koyma, Artırma, Değiştirme, Yeniden Tanımlama basamakları."),
    ("rat", "RAT Çerçevesi", "model", ("rat çerçevesi", "rat modeli", "samr, rat"), "Teknolojinin görevdeki rolü: Replacement, Amplification, Transformation."),
    ("picrat", "PICRAT Matrisi", "model", ("picrat",), "Öğrenci rolü (P/I/C) × öğretmen teknoloji kullanımı (R/A/T) 3×3 matrisi."),
    ("assure", "ASSURE Modeli", "model", ("assure",), "6 adımlı öğretim medyası ve teknoloji tasarım döngüsü."),
    ("addie", "ADDIE Modeli", "model", ("addie",), "Analiz, Tasarım, Geliştirme, Uygulama ve Değerlendirme şemsiyesi."),
    ("dick-carey", "Dick & Carey Öğretim Tasarımı Modeli", "model", ("dick & carey", "dick ve carey"), "10 bağlantılı bileşenli sistem yaklaşımı modeli."),
    ("cipp", "CIPP Değerlendirme Modeli", "model", ("cipp",), "Bağlam, Girdi, Süreç ve Ürün temelli program değerlendirme."),
    ("coi", "Sorgulama Topluluğu (CoI)", "model", ("coi", "sorgulama topluluğu"), "Öğretimsel, sosyal ve bilişsel buradalık kesişimi."),
    ("td", "Etkileşimsel Uzaklık Kuramı (TD)", "model", ("etkileşimsel uzaklık", "transaksiyonel uzaklık"), "Diyalog, yapı ve öğrenen özerkliği dengesi."),
    ("ctml", "Çoklu Ortam Öğrenme Kuramı (CTML)", "model", ("ctml", "çoklu ortam öğrenme"), "Çift kanal, sınırlı kapasite ve Mayer’in 12 tasarım ilkesi."),
    ("clt", "Bilişsel Yük Kuramı (CLT)", "model", ("clt", "bilişsel yük kuramı"), "Asıl, dışsal ve etkili bilişsel yük yönetimi."),
    ("5e-7e", "5E / 7E Öğrenme Döngüsü", "model", ("5e", "7e"), "Yapılandırmacı sorgulama ve fen öğretimi aşamaları."),
    ("kirkpatrick", "Kirkpatrick Dört Düzey Değerlendirme", "model", ("kirkpatrick",), "Tepki, Öğrenme, Davranış ve Sonuç düzeyleri."),
    ("tki", "Thomas–Kilmann Çatışma Modeli (TKI)", "model", ("thomas–kilmann", "thomas-kilmann", "tki"), "Atılganlık × işbirliği ekseninde 5 çatışma yönetimi stratejisi."),
    ("ohio-michigan", "Ohio State & Michigan Liderlik Çalışmaları", "model", ("ohio state", "michigan"), "Görev/yapı ve insan/ilişki odaklı davranışsal liderlik boyutları."),
    ("blake-mouton", "Blake–Mouton Yönetim Izgarası", "model", ("blake", "mouton"), "Üretime ve insana ilgi ekseninde 5 liderlik stili."),
    ("hersey-blanchard", "Hersey–Blanchard Durumsal Liderlik", "model", ("hersey", "blanchard"), "Çalışan hazırbulunuşluğuna göre yönlendirme–yetki devri."),
    ("riasec", "Holland RIASEC Tipolojisi", "model", ("riasec",), "6 kişilik ve mesleki çevre tipi altıgeni."),
    ("wdep", "WDEP Gerçeklik Terapisi Modeli", "model", ("wdep",), "İstekler, eylemler, değerlendirme ve planlama adımları."),
    ("edtaks", "EDTAKS (Eleştirel Düşünme Taksonomisi)", "model", ("edtaks",), "Bilişsel ve duyuşsal boyutlu eleştirel düşünme sınıflaması."),
    ("kapsamli-pdr", "Kapsamlı PDR Programı Modeli", "model", ("kapsamlı pdr", "kapsamlı rehberlik"), "Gelişimsel, önleyici ve tüm öğrencilere açık okul PDR çatısı."),
    ("kr-20-21", "KR-20 / KR-21 Güvenirlik Formülleri", "model", ("kr-20", "kr-21"), "İkili puanlanan testlerde iç tutarlılık kestirimi."),
    ("spearman-brown", "Spearman–Brown Formülü", "model", ("spearman–brown", "spearman-brown"), "Test uzunluğu değiştiğinde güvenirlik kestirimi."),
    ("ktk", "Klasik Test Kuramı", "model", ("klasik test kuramı", "gerçek puan kuramı"), "Gözlenen puan = gerçek puan + hata puanı (X = T + E)."),
    ("bep", "Bireyselleştirilmiş Eğitim Programı (BEP)", "model", ("bep",), "Özel gereksinimli öğrenciler için yıllık uyarlama ve izleme planı."),
    ("bilsem", "Bilim ve Sanat Merkezleri (BİLSEM)", "model", ("bilsem",), "Özel yetenekli öğrenciler için 5 aşamalı destek eğitim programı."),
    ("sosyometri", "Sosyometri & Kimdir Bu?", "model", ("sosyometri", "kimdir bu"), "Sınıf içi akran kabulü, liderlik ve sosyal dışlanma teknikleri."),
    ("tda-grid", "Yapılandırılmış Grid & Tanılayıcı Dallanmış Ağaç", "model", ("yapılandırılmış grid", "tanılayıcı dallanmış ağaç", "tda"), "Kavram yanılgılarını teşhis eden tamamlayıcı ölçme araçları."),
    ("keller-plani", "Keller Planı (PSI)", "model", ("keller planı", "keller plani"), "Kendi hızında ilerleme ve tam öğrenmeye dayalı bireysel sistem."),
    ("dale-konisi", "Dale Yaşantı Konisi", "model", ("yaşantı konisi", "yasanti konisi"), "Doğrudan yaşantıdan sözel sembole somutluk sırası."),
    # --- ANAYASA, KANUNLAR, YÖNETMELİKLER VE TARİHSEL BELGELER ---
    ("anayasa-1982", "1982 Türkiye Cumhuriyeti Anayasası", "yasa", ("1982 anayasası", "anayasa md. 42", "anayasası md. 42", "anayasa md. 24"), "md. 42 eğitim-öğrenim hakkı/ödevi ve md. 24 din eğitimi çerçevesi."),
    ("kanun-1739", "1739 Sayılı Millî Eğitim Temel Kanunu", "yasa", ("1739",), "Genel amaçlar, 14 temel ilke ve Türk millî eğitim sistemi kademeleri (1973)."),
    ("kanun-222", "222 Sayılı İlköğretim ve Eğitim Kanunu", "yasa", ("222 sayılı", "222 s."), "Zorunlu ilköğretim çağı, okul türleri, devam takibi ve gelir kaynakları (1961)."),
    ("kanun-7528", "7528 Sayılı Öğretmenlik Mesleği Kanunu", "yasa", ("7528",), "Millî Eğitim Akademisi, sözleşmeli/kadrolu geçiş, kariyer basamakları ve md. 5 (2024)."),
    ("kanun-7180", "7180 Sayılı Kanun", "yasa", ("7180",), "İlkokula başlama yaşının 31 Aralık 72 ay olarak düzenlenmesi (2019)."),
    ("cbk-1", "1 Sayılı Cumhurbaşkanlığı Kararnamesi", "yasa", ("1 sayılı cbk", "1 s. cbk"), "MEB merkez, taşra ve yurt dışı teşkilat yapısı (md. 301–333)."),
    ("cbk-176", "176 Sayılı Cumhurbaşkanlığı Kararnamesi", "yasa", ("176 sayılı cbk", "176 s. cbk"), "Öğretmen Yetiştirme GM’nin kaldırılıp görevlerin Akademiye devri (2024)."),
    ("yon-rpd-2020", "2020 MEB RPD Hizmetleri Yönetmeliği", "yasa", ("2020 meb rpd", "rpd yönetmeliği", "rpd hizmetleri yönetmeliği"), "Okul rehberlik örgütü ve müdür/danışman/sınıf öğretmeni görevleri (m. 18, 21, 23)."),
    ("yon-ozel-2018", "2018 Özel Eğitim Hizmetleri Yönetmeliği", "yasa", ("2018 özel eğitim", "özel eğitim hizmetleri yönetmeliği"), "RAM, BEP geliştirme birimi, aile eğitimi (m. 18) ve destek eğitim odası (m. 25)."),
    ("maarif-1869", "1869 Maarif-i Umumiye Nizamnamesi", "yasa", ("1869", "maarif-i umumiye"), "Kademeli modern Osmanlı okul sisteminin ilk hukuki düzenlemesi."),
    ("kanun-430", "430 Sayılı Tevhid-i Tedrisat Kanunu", "yasa", ("430 sayılı", "430 s.", "tevhid-i tedrisat"), "Tüm öğretim kurumlarının MEB çatısı altında birleştirilmesi (1924)."),
    ("kanun-637", "637 Sayılı Kanun", "yasa", ("637 sayılı", "637 s."), "Askerî okulların Tevhid-i Tedrisat kapsamındaki statü düzenlemesi (1925)."),
    ("kanun-3803", "3803 Sayılı Köy Enstitüleri Kanunu", "yasa", ("3803",), "Köy Enstitülerinin kuruluş yasası (17 Nisan 1940)."),
    ("kanun-6234", "6234 Sayılı Kanun", "yasa", ("6234",), "Köy Enstitülerinin İlköğretmen Okullarına dönüştürülmesi (1954)."),
    ("kanun-4306", "4306 Sayılı Kanun", "yasa", ("4306",), "Sekiz yıllık kesintisiz zorunlu ilköğretime geçiş (1997)."),
    ("kanun-6287", "6287 Sayılı Kanun", "yasa", ("6287",), "4+4+4 kademeli 12 yıllık zorunlu eğitime geçiş (2012)."),
    ("khk-573", "573 Sayılı Özel Eğitim KHK’si", "yasa", ("573 sayılı", "573 khk"), "Özel eğitim ve kaynaştırmanın temel kanun hükmünde kararnamesi (1997)."),
    ("tymm-ortak-metin", "MEB TYMM Ortak Metni (2024)", "yasa", ("ortak metin", "tymm ortak metni"), "Türkiye Yüzyılı Maarif Modeli’nin resmî birincil çerçeve belgesi."),
]


def _alias_matches(folded_text: str, alias: str) -> bool:
    pat = r"(?<![a-z0-9çğıöşü])" + re.escape(tr_fold(alias)) + r"(?![a-z0-9çğıöşü])"
    return re.search(pat, folded_text) is not None


def classify_thinker(label: str) -> str:
    low = tr_fold(label)
    if any(k in low for k in YASA_KEYWORDS):
        return "yasa"
    if any(k in low for k in MODEL_KEYWORDS):
        return "model"
    return "kuramci"


def unit_full_text(u: dict[str, Any]) -> str:
    parts = [u.get("title", ""), u.get("matrixTheorists", ""), u.get("matrixCriticalConcepts", "")]
    for g in u.get("glossaryTerms", []):
        parts.append(f"{g.get('tr', '')} {g.get('en', '')} {g.get('definitionText', '')}")
    lesson = u.get("lesson")
    if lesson:
        for b in lesson.get("blocks", []):
            bt = b.get("type")
            if bt in ("heading", "paragraph", "quote"):
                parts.append(b.get("text", ""))
            elif bt == "list":
                for it in b.get("items", []):
                    parts.append(it.get("text", ""))
            elif bt == "table":
                for row in [b.get("headers", [])] + b.get("rows", []):
                    for c in row:
                        parts.append(c.get("text", ""))
    return tr_fold(" ".join(parts))


def write_json(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")


def main() -> None:
    hygiene_errors: list[str] = []
    units: list[dict[str, Any]] = []

    for uid in EXPECTED_UNITS:
        p = UNITS_DIR / f"unit-{slug_from_id(uid)}.json"
        if not p.exists():
            raise FileNotFoundError(f"Missing unit JSON: {p}")
        u = json.loads(p.read_text(encoding="utf-8"))
        assert u["id"] == uid, f"{p.name}: id mismatch ({u['id']} != {uid})"
        assert u["domainId"] == UNIT_TO_DOMAIN[uid], f"{p.name}: domainId mismatch"
        check_text_hygiene(u, p.name, hygiene_errors, allow_dollar=False)
        units.append(u)

    units.sort(key=lambda u: unit_sort_key(u["id"]))

    # Recompute and persist updated metrics/toc inside each unit JSON
    total_empty_math = 0
    total_words = 0
    for u in units:
        canonical_slug = slug_from_id(u["id"])
        u["slug"] = canonical_slug
        em, uw = recompute_unit_metrics(u)
        total_empty_math += em
        total_words += uw
        write_json(UNITS_DIR / f"unit-{canonical_slug}.json", u)

    # Build unit full-text lookup for cross-unit thinker scanning
    unit_folded_map = {u["id"]: unit_full_text(u) for u in units}

    # Build Glossary (Turkish alphabetical order)
    glossary: list[dict[str, Any]] = []
    for u in units:
        for g in u.get("glossaryTerms", []):
            g_copy = dict(g)
            g_copy.setdefault("unitId", u["id"])
            g_copy.setdefault("unitTitle", u["title"])
            g_copy.setdefault("domainId", u["domainId"])
            g_copy["letter"] = tr_letter(g_copy.get("tr", ""))
            glossary.append(g_copy)
    glossary.sort(key=lambda g: tr_fold(g.get("tr", "")))

    # Build Matrix (24 rows + 6 cross-bridges)
    matrix_rows: list[dict[str, Any]] = []
    for u in units:
        linked = [rid for rid in u.get("relatedUnitIds", []) if rid in UNIT_TO_DOMAIN and rid != u["id"]]
        conn_text = ", ".join(f"Ünite {rid}" for rid in linked)
        matrix_rows.append({
            "unitId": u["id"],
            "domainId": u["domainId"],
            "shortTitle": u["shortTitle"],
            "unitCell": {
                "runs": [{"type": "text", "text": f"{u['id']} {u['shortTitle']}", "bold": True}],
                "text": f"{u['id']} {u['shortTitle']}",
            },
            "coreQuestion": {
                "runs": [{"type": "text", "text": u.get("coreQuestion", ""), "italic": True}],
                "text": u.get("coreQuestion", ""),
            },
            "theorists": {
                "runs": [{"type": "text", "text": u.get("matrixTheorists", "")}],
                "text": u.get("matrixTheorists", ""),
            },
            "criticalConcepts": {
                "runs": [{"type": "text", "text": u.get("matrixCriticalConcepts", "")}],
                "text": u.get("matrixCriticalConcepts", ""),
            },
            "connections": {
                "runs": [{"type": "text", "text": conn_text}],
                "text": conn_text,
            },
            "linkedUnitIds": linked,
        })

    bridges = [
        {
            "id": b["id"],
            "number": b["number"],
            "title": b["title"],
            "descriptionRuns": [{"type": "text", "text": b["description"]}],
            "descriptionText": b["description"],
            "unitIds": b["unitIds"],
        }
        for b in BRIDGES_DEF
    ]

    matrix_data = {
        "title": "Eğitim Bilimleri Ana Matrisi",
        "subtitle": "11 Alan · 24 Ünite · 6 Disiplinlerarası Çapraz Köprü",
        "introRuns": [
            {
                "type": "text",
                "text": "On bir ana alandaki 24 üniteyi çekirdek soru, kuramcı/model/yasa, kritik kavramlar ve alanlar arası bağlantılarla tek tabloda karşılaştırın.",
            }
        ],
        "introText": "On bir ana alandaki 24 üniteyi çekirdek soru, kuramcı/model/yasa, kritik kavramlar ve alanlar arası bağlantılarla tek tabloda karşılaştırın.",
        "headers": ["Ünite", "Çekirdek Soru", "Kuramcılar / Modeller / Yasalar", "Kritik Kavramlar", "Bağlantılı Üniteler"],
        "rows": matrix_rows,
        "bridges": bridges,
        "mathCount": 0,
    }

    # Build Thinkers / Models / Laws index from curated strict whole-word registry
    unit_matrix_folded = {u["id"]: tr_fold(u.get("matrixTheorists", "")) for u in units}
    thinkers: list[dict[str, Any]] = []
    for tid, name, category, aliases, note in THINKERS_REGISTRY:
        primary: list[str] = []
        mentioned: list[str] = []
        for u in units:
            uid = u["id"]
            if any(_alias_matches(unit_matrix_folded[uid], a) for a in aliases):
                primary.append(uid)
            if any(_alias_matches(unit_folded_map[uid], a) for a in aliases):
                mentioned.append(uid)
        if not mentioned:
            # Automatically exclude any registry entry that matches 0 units
            continue
        primary.sort(key=unit_sort_key)
        mentioned.sort(key=unit_sort_key)
        if not primary:
            primary = [mentioned[0]]
        thinkers.append({
            "id": tid,
            "name": name,
            "displayLabel": name,
            "category": category,
            "primaryUnitIds": primary,
            "mentionedUnitIds": mentioned,
            "contextNotes": [note],
            "unitCount": len(mentioned),
        })
    thinkers.sort(key=lambda t: (-t["unitCount"], tr_fold(t["name"])))

    # Build References
    references = [
        {
            "unitId": u["id"],
            "domainId": u["domainId"],
            "title": u["title"],
            "items": u.get("references", []),
        }
        for u in units
    ]

    # Build Quiz Bank (from questions-group-{a,b,c,d}.json, or fallback to existing quiz-bank.json)
    q_files = sorted(QUESTIONS_DIR.glob("questions-group-*.json")) if QUESTIONS_DIR.exists() else []
    quiz_bank: list[dict[str, Any]] = []
    if len(q_files) == 4:
        for qf in q_files:
            qlist = json.loads(qf.read_text(encoding="utf-8"))
            assert isinstance(qlist, list), f"{qf.name} must be a JSON array"
            check_text_hygiene(qlist, qf.name, hygiene_errors, allow_dollar=True)
            quiz_bank.extend(qlist)
    elif (DATA_DIR / "quiz-bank.json").exists():
        quiz_bank = json.loads((DATA_DIR / "quiz-bank.json").read_text(encoding="utf-8"))
        assert isinstance(quiz_bank, list), "quiz-bank.json must be a JSON array"
        check_text_hygiene(quiz_bank, "quiz-bank.json", hygiene_errors, allow_dollar=True)
    else:
        raise FileNotFoundError("Neither 4 questions-group-*.json files nor src/data/quiz-bank.json found")

    quiz_bank.sort(key=lambda q: (unit_sort_key(q["unitId"]), int(q["id"].split("-")[-1])))
    assert len(quiz_bank) == 120, f"Expected 120 quiz questions, got {len(quiz_bank)}"
    q_by_unit = Counter(q["unitId"] for q in quiz_bank)
    for uid in EXPECTED_UNITS:
        assert q_by_unit[uid] == 5, f"Unit {uid} has {q_by_unit[uid]} questions (expected 5)"

    # Build Search Index
    search_index: list[dict[str, Any]] = []
    for u in units:
        search_index.append({
            "id": f"u-{u['id']}",
            "kind": "unit",
            "title": f"Ünite {u['id']}: {u['title']}",
            "subtitle": u.get("coreQuestion") or u.get("summaryExcerpt", ""),
            "unitId": u["id"],
            "domainId": u["domainId"],
            "folded": tr_fold(f"{u['id']} {u['title']} {u['shortTitle']} {u.get('coreQuestion','')} {u.get('summaryExcerpt','')} {u.get('matrixTheorists','')}"),
        })
        for idx, d in enumerate(u.get("distinctions", [])):
            if not d.get("text"):
                continue
            label = d.get("label") or f"Kritik Ayrım {idx + 1}"
            search_index.append({
                "id": f"d-{u['id']}-{idx}",
                "kind": "distinction",
                "title": label,
                "subtitle": d["text"][:160],
                "unitId": u["id"],
                "domainId": u["domainId"],
                "folded": tr_fold(f"{label} {d['text']}"),
            })
        for s in u.get("sections", []):
            if s.get("kind") == "tables":
                for tidx, b in enumerate(s.get("blocks", [])):
                    if b.get("type") == "table":
                        hdr = " · ".join(h["text"] for h in b.get("headers", [])[:5])
                        cells = " ".join(c["text"] for r in b.get("rows", []) for c in r)
                        search_index.append({
                            "id": f"tbl-{u['id']}-{tidx}",
                            "kind": "table",
                            "title": f"Tablo ({u['id']}): {hdr[:90]}",
                            "subtitle": f"{b.get('rowCount', 0)} satır · {u['title']}",
                            "unitId": u["id"],
                            "domainId": u["domainId"],
                            "folded": tr_fold(f"{hdr} {cells[:2500]}"),
                        })
        lesson = u.get("lesson")
        if lesson:
            cur_id = f"lesson-{u['slug']}-top"
            cur_title = f"Ders: {lesson.get('title') or u['title']}"
            cur_buf: list[str] = []
            for blk in lesson.get("blocks", []):
                bt = blk.get("type")
                if bt == "heading" and blk.get("level", 2) <= 3:
                    if cur_buf:
                        body_txt = " ".join(cur_buf)
                        search_index.append({
                            "id": f"ls-{u['id']}-{cur_id}",
                            "kind": "lesson",
                            "title": f"{cur_title} (Ünite {u['id']})",
                            "subtitle": body_txt[:160],
                            "unitId": u["id"],
                            "domainId": u["domainId"],
                            "folded": tr_fold(f"{cur_title} {body_txt[:3500]}"),
                        })
                    cur_id = blk.get("id", cur_id)
                    cur_title = blk.get("text", cur_title)
                    cur_buf = []
                elif bt in ("paragraph", "quote"):
                    if blk.get("text"):
                        cur_buf.append(blk["text"])
                elif bt == "list":
                    for it in blk.get("items", []):
                        if it.get("text"):
                            cur_buf.append(it["text"])
                elif bt == "table":
                    for r in blk.get("rows", []):
                        for c in r:
                            if c.get("text"):
                                cur_buf.append(c["text"])
            if cur_buf:
                body_txt = " ".join(cur_buf)
                search_index.append({
                    "id": f"ls-{u['id']}-{cur_id}",
                    "kind": "lesson",
                    "title": f"{cur_title} (Ünite {u['id']})",
                    "subtitle": body_txt[:160],
                    "unitId": u["id"],
                    "domainId": u["domainId"],
                    "folded": tr_fold(f"{cur_title} {body_txt[:3500]}"),
                })

    for g in glossary:
        en_part = f" ({g['en']})" if g.get("en") else ""
        search_index.append({
            "id": f"gl-{g['id']}",
            "kind": "glossary",
            "title": f"{g['tr']}{en_part}",
            "subtitle": g.get("definitionText", "")[:160],
            "unitId": g["unitId"],
            "domainId": g["domainId"],
            "folded": tr_fold(f"{g.get('tr','')} {g.get('en','')} {g.get('definitionText','')}"),
        })

    for t in thinkers:
        first_u = t["primaryUnitIds"][0] if t["primaryUnitIds"] else "1.1"
        search_index.append({
            "id": f"th-{t['id']}",
            "kind": "thinker",
            "title": t["name"],
            "subtitle": f"{len(t['mentionedUnitIds'])} ünitede geçiyor ({', '.join(t['mentionedUnitIds'][:6])})",
            "unitId": first_u,
            "domainId": UNIT_TO_DOMAIN.get(first_u, "1"),
            "folded": tr_fold(f"{t['displayLabel']} {' '.join(t['contextNotes'])}"),
        })

    for br in bridges:
        first_u = br["unitIds"][0] if br["unitIds"] else "1.1"
        search_index.append({
            "id": f"br-{br['id']}",
            "kind": "bridge",
            "title": br["title"],
            "subtitle": br["descriptionText"][:160],
            "unitId": first_u,
            "domainId": UNIT_TO_DOMAIN.get(first_u, "1"),
            "folded": tr_fold(f"{br['title']} {br['descriptionText']}"),
        })

    # Compute Manifest totals
    total_tables = sum(u["tableCount"] + (u["lesson"]["tableCount"] if u.get("lesson") else 0) for u in units) + 1
    total_math = sum(u["mathCount"] + (u["lesson"]["mathCount"] if u.get("lesson") else 0) for u in units)
    lessons_with_narrative = sum(1 for u in units if u.get("lesson") is not None)

    unit_summaries = [
        {
            "id": u["id"],
            "slug": u["slug"],
            "domainId": u["domainId"],
            "title": u["title"],
            "shortTitle": u["shortTitle"],
            "coreQuestion": u.get("coreQuestion", ""),
            "summaryExcerpt": u.get("summaryExcerpt", ""),
            "wordCount": u["wordCount"],
            "readingMinutes": u["lesson"]["readingMinutes"] if u.get("lesson") else u["readingMinutes"],
            "tableCount": u["tableCount"] + (u["lesson"]["tableCount"] if u.get("lesson") else 0),
            "mathCount": u["mathCount"] + (u["lesson"]["mathCount"] if u.get("lesson") else 0),
            "glossaryCount": u["glossaryCount"],
            "distinctionCount": u["distinctionCount"],
            "scenarioCount": u["scenarioCount"],
            "relatedUnitIds": u.get("relatedUnitIds", []),
            "hasLesson": u.get("lesson") is not None,
            "lessonWordCount": u["lesson"]["wordCount"] if u.get("lesson") else 0,
        }
        for u in units
    ]

    manifest = {
        "domains": DOMAINS,
        "units": unit_summaries,
        "totals": {
            "domains": len(DOMAINS),
            "units": len(units),
            "words": total_words,
            "tables": total_tables,
            "formulas": total_math,
            "emptyFormulas": total_empty_math,
            "glossaryTerms": len(glossary),
            "thinkers": len(thinkers),
            "bridges": len(bridges),
            "quizQuestions": len(quiz_bank),
            "searchRecords": len(search_index),
            "lessonsWithNarrative": lessons_with_narrative,
        },
    }

    write_json(DATA_DIR / "manifest.json", manifest)
    write_json(DATA_DIR / "matrix.json", matrix_data)
    write_json(DATA_DIR / "glossary.json", glossary)
    write_json(DATA_DIR / "thinkers.json", thinkers)
    write_json(DATA_DIR / "references.json", references)
    write_json(DATA_DIR / "search-index.json", search_index)
    write_json(DATA_DIR / "quiz-bank.json", quiz_bank)

    print("=== UNIUS LIBRI v2.0 INDEX BUILD SUMMARY ===")
    for k, v in manifest["totals"].items():
        print(f"  {k}: {v}")
    print(f"  quiz correctIndex dist: {dict(sorted(Counter(q['correctIndex'] for q in quiz_bank).items()))}")
    if total_empty_math > 0:
        raise RuntimeError(f"Detected {total_empty_math} empty LaTeX formulas!")
    if hygiene_errors:
        print(f"  [HYGIENE WARNINGS/ERRORS]: {len(hygiene_errors)}")
        for e in hygiene_errors[:30]:
            print(f"    - {e}")
        raise RuntimeError(f"Hygiene validation failed with {len(hygiene_errors)} error(s)!")
    print("  hygiene: 0 errors")


if __name__ == "__main__":
    main()
