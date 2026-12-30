#!/usr/bin/env python3
"""
Unius Libri · Eğitim Bilimleri Akademisi
Kayıpsız Word (.docx) -> Yapılandırılmış JSON içerik dönüştürme hattı.

Tüm 22 üniteyi (1.1–8.3) ve Ana Matris dosyasını okuyarak:
- Başlık, paragraf, liste, vurgu (kalın/italik), tablo ve OMML matematik
  formüllerini (LaTeX/KaTeX) kayıpsız olarak JSON'a aktarır.
- Ünite bazlı lazy-load JSON dosyalarını, manifest'i, Ana Matris & 5 Çapraz
  Köprü'yü, birleşik TR/EN Sözlüğü, Kuramcılar/Modeller/Yasalar dizinini,
  Kaynakça'yı, Türkçe toleranslı Arama İndeksini ve Pekiştirme Testi
  bankasını üretir.
"""

from __future__ import annotations

import csv
import hashlib
import json
import math
import os
import re
import shutil
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path
from typing import Any

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "kaynak-moduller"
LESSONS_DIR = ROOT / "kaynak-dersler"
LESSON_IMAGES_DIR = ROOT / "public" / "images" / "dersler"
OUT_DIR = ROOT / "src" / "data"
UNITS_DIR = OUT_DIR / "units"

NS_W = "http://schemas.openxmlformats.org/wordprocessingml/2006/main"
NS_M = "http://schemas.openxmlformats.org/officeDocument/2006/math"
NS_A = "http://schemas.openxmlformats.org/drawingml/2006/main"
NS_R = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
NS_REL = "http://schemas.openxmlformats.org/package/2006/relationships"
NS_WP = "http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing"
W = f"{{{NS_W}}}"
M = f"{{{NS_M}}}"
A = f"{{{NS_A}}}"
R = f"{{{NS_R}}}"
REL = f"{{{NS_REL}}}"
WP = f"{{{NS_WP}}}"

DOMAINS = [
    {
        "id": "1",
        "code": "I",
        "title": "Eğitimin Temelleri ve Tarihsel Gelişimi",
        "shortTitle": "Temeller & Tarih",
        "description": "Eğitim felsefesi, sosyoloji, ekonomi, politika ve Osmanlı'dan Cumhuriyet'e Türk eğitim tarihinin kırılma noktaları.",
        "color": "#8B2635",
        "unitIds": ["1.1", "1.2", "1.3"],
    },
    {
        "id": "2",
        "code": "II",
        "title": "Gelişim ve Öğrenme Psikolojisi",
        "shortTitle": "Gelişim & Öğrenme",
        "description": "Çok boyutlu gelişim kuramları, davranışçı–sosyal–Gestalt öğrenme, bilgiyi işleme, bilişsel yük ve güdülenme.",
        "color": "#2C5E50",
        "unitIds": ["2.1", "2.2", "2.3"],
    },
    {
        "id": "3",
        "code": "III",
        "title": "Eğitimde Program Geliştirme",
        "shortTitle": "Program Geliştirme",
        "description": "Program türleri, temelleri, geliştirme modelleri, ihtiyaç analizi, Bloom taksonomisi ve içerik düzenleme.",
        "color": "#9A6B26",
        "unitIds": ["3.1", "3.2"],
    },
    {
        "id": "4",
        "code": "IV",
        "title": "Öğretim İlke, Yöntemleri ve Tasarımı",
        "shortTitle": "Öğretim & Tasarım",
        "description": "Öğretim ilkeleri, stratejiler, yöntem–teknikler, çağdaş modeller ve ADDIE, Dick & Carey, Gagné tasarımı.",
        "color": "#34597E",
        "unitIds": ["4.1", "4.2", "4.3"],
    },
    {
        "id": "5",
        "code": "V",
        "title": "Ölçme ve Değerlendirme",
        "shortTitle": "Ölçme & İstatistik",
        "description": "Ölçek türleri, hata, geçerlik, güvenirlik (KR-20/21), madde analizi, z/T standart puanlar ve rubrikler.",
        "color": "#6E4378",
        "unitIds": ["5.1", "5.2"],
    },
    {
        "id": "6",
        "code": "VI",
        "title": "PDR, Sınıf Yönetimi ve Özel Eğitim",
        "shortTitle": "PDR & Özel Eğitim",
        "description": "PDR hizmetleri, bireyi tanıma, sınıf yönetimi, psikolojik danışma kuramları, kapsayıcı eğitim ve BEP.",
        "color": "#A65336",
        "unitIds": ["6.1", "6.2", "6.3"],
    },
    {
        "id": "7",
        "code": "VII",
        "title": "Eğitim Yönetimi ve Türk Eğitim Sistemi",
        "shortTitle": "Yönetim & Mevzuat",
        "description": "Örgüt ve liderlik kuramları, okul kültürü/iklimi, çatışma yönetimi, MEB teşkilatı ve 1739 sayılı Kanun.",
        "color": "#3F5C6E",
        "unitIds": ["7.1", "7.2", "7.3"],
    },
    {
        "id": "8",
        "code": "VIII",
        "title": "Eğitim Teknolojileri ve Araştırma Yöntemleri",
        "shortTitle": "Teknoloji & Araştırma",
        "description": "TPACK, SAMR, PICRAT, CTML, uzaktan eğitim (CoI/TD), öğrenme analitikleri ve Creswell araştırma desenleri.",
        "color": "#5B4E8A",
        "unitIds": ["8.1", "8.2", "8.3"],
    },
]

UNIT_TO_DOMAIN: dict[str, str] = {}
for _d in DOMAINS:
    for _uid in _d["unitIds"]:
        UNIT_TO_DOMAIN[_uid] = _d["id"]

ALL_UNIT_IDS = [uid for d in DOMAINS for uid in d["unitIds"]]
ALL_UNIT_SET = set(ALL_UNIT_IDS)

# --- Turkish normalization ---
TR_LOWER_MAP = str.maketrans({"İ": "i", "I": "ı", "Ş": "ş", "Ğ": "ğ", "Ü": "ü", "Ö": "ö", "Ç": "ç"})
TR_FOLD_MAP = str.maketrans({
    "ı": "i", "ş": "s", "ğ": "g", "ü": "u", "ö": "o", "ç": "c",
    "İ": "i", "I": "i", "Ş": "s", "Ğ": "g", "Ü": "u", "Ö": "o", "Ç": "c",
    "â": "a", "î": "i", "û": "u", "Â": "a", "Î": "i", "Û": "u",
})


def tr_lower(text: str) -> str:
    return text.translate(TR_LOWER_MAP).lower()


def tr_fold(text: str) -> str:
    return tr_lower(text).translate(TR_FOLD_MAP)


def tr_letter(text: str) -> str:
    s = text.strip()
    if not s:
        return "#"
    ch = s[0]
    if ch in ("i", "İ"):
        return "İ"
    if ch in ("ı", "I"):
        return "I"
    return ch.upper()


def slugify(text: str) -> str:
    s = tr_fold(text)
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or "item"


def normalize_latex_text(s: str) -> str:
    s = (
        s.replace("\u2212", "-")
        .replace("\u2013", "-")
        .replace("\u2014", "-")
        .replace("\u00d7", "\\times ")
        .replace("\u00f7", "\\div ")
        .replace("\u00b1", "\\pm ")
        .replace("\u2264", "\\le ")
        .replace("\u2265", "\\ge ")
        .replace("\u2260", "\\ne ")
        .replace("\u2248", "\\approx ")
        .replace("\u2211", "\\sum ")
        .replace("\u221a", "\\sqrt")
        .replace("\u03c3", "\\sigma ")
        .replace("\u03bc", "\\mu ")
        .replace("\u03b1", "\\alpha ")
        .replace("\u03b2", "\\beta ")
        .replace("\u03b7", "\\eta ")
        .replace("\u03c1", "\\rho ")
        .replace("\u03c7", "\\chi ")
        .replace("\u0394", "\\Delta ")
        .replace("\u2032", "'")
        .replace("\u00b2", "^2")
        .replace("\u00b3", "^3")
    )
    # Keep Turkish/common text words crisp in formulas when they are lowercase words >= 3 chars
    return s


def omml_to_latex(el: ET.Element) -> str:
    tag = el.tag.split("}")[-1] if "}" in el.tag else el.tag

    if tag in ("oMath", "oMathPara", "e", "num", "den", "sub", "sup"):
        parts = [omml_to_latex(child) for child in el]
        return "".join(parts)

    if tag == "r":
        texts = []
        for child in el:
            ctag = child.tag.split("}")[-1] if "}" in child.tag else child.tag
            if ctag == "t" and child.text:
                texts.append(child.text)
        raw = "".join(texts)
        if not raw:
            return ""
        # Check for subscripted text chunks like "maks" / "min" / "üst" / "alt"
        return normalize_latex_text(raw)

    if tag == "t":
        return normalize_latex_text(el.text or "")

    if tag == "acc":
        acc_pr = el.find(f"{M}accPr")
        chr_val = ""
        if acc_pr is not None:
            chr_el = acc_pr.find(f"{M}chr")
            if chr_el is not None:
                chr_val = chr_el.attrib.get(f"{M}val", "")
        inner = ""
        e_el = el.find(f"{M}e")
        if e_el is not None:
            inner = omml_to_latex(e_el).strip()
        if chr_val in ("^", "\u0302", "\u02c6"):
            return f"\\hat{{{inner}}}"
        if chr_val in ("~", "\u0303"):
            return f"\\tilde{{{inner}}}"
        if chr_val in ("˙", "\u0307"):
            return f"\\dot{{{inner}}}"
        # Default Word OMML accent without explicit chr is macron / bar (X̄)
        return f"\\bar{{{inner}}}"

    if tag == "sSub":
        e_el = el.find(f"{M}e")
        s_el = el.find(f"{M}sub")
        base = omml_to_latex(e_el).strip() if e_el is not None else ""
        sub = omml_to_latex(s_el).strip() if s_el is not None else ""
        if sub.isalpha() and len(sub) >= 3 and sub not in ("max", "min"):
            sub_latex = f"\\text{{{sub}}}"
        elif sub == "max":
            sub_latex = "\\max"
        elif sub == "min":
            sub_latex = "\\min"
        else:
            sub_latex = sub
        return f"{{{base}}}_{{{sub_latex}}}"

    if tag == "sSup":
        e_el = el.find(f"{M}e")
        s_el = el.find(f"{M}sup")
        base = omml_to_latex(e_el).strip() if e_el is not None else ""
        sup = omml_to_latex(s_el).strip() if s_el is not None else ""
        return f"{{{base}}}^{{{sup}}}"

    if tag == "sSubSup":
        e_el = el.find(f"{M}e")
        sub_el = el.find(f"{M}sub")
        sup_el = el.find(f"{M}sup")
        base = omml_to_latex(e_el).strip() if e_el is not None else ""
        sub = omml_to_latex(sub_el).strip() if sub_el is not None else ""
        sup = omml_to_latex(sup_el).strip() if sup_el is not None else ""
        return f"{{{base}}}_{{{sub}}}^{{{sup}}}"

    if tag == "f":
        num_el = el.find(f"{M}num")
        den_el = el.find(f"{M}den")
        num = omml_to_latex(num_el).strip() if num_el is not None else ""
        den = omml_to_latex(den_el).strip() if den_el is not None else ""
        return f"\\frac{{{num}}}{{{den}}}"

    if tag == "rad":
        deg_el = el.find(f"{M}deg")
        e_el = el.find(f"{M}e")
        inner = omml_to_latex(e_el).strip() if e_el is not None else ""
        deg = omml_to_latex(deg_el).strip() if deg_el is not None else ""
        if deg:
            return f"\\sqrt[{deg}]{{{inner}}}"
        return f"\\sqrt{{{inner}}}"

    if tag == "d":
        d_pr = el.find(f"{M}dPr")
        beg_c = "("
        end_c = ")"
        if d_pr is not None:
            bc = d_pr.find(f"{M}begChr")
            ec = d_pr.find(f"{M}endChr")
            if bc is not None:
                beg_c = bc.attrib.get(f"{M}val", "(")
            if ec is not None:
                end_c = ec.attrib.get(f"{M}val", ")")
        inner = ", ".join(omml_to_latex(e) for e in el.findall(f"{M}e"))
        return f"{beg_c}{inner}{end_c}"

    if tag in ("accPr", "sSubPr", "sSupPr", "sSubSupPr", "fPr", "radPr", "dPr", "rPr", "ctrlPr"):
        return ""

    return "".join(omml_to_latex(child) for child in el)


def extract_bool_prop(rpr: ET.Element | None, prop_name: str) -> bool:
    if rpr is None:
        return False
    el = rpr.find(f"{W}{prop_name}")
    if el is None:
        return False
    val = el.attrib.get(f"{W}val")
    if val is None:
        return True
    return val.lower() not in ("0", "false", "off", "none")


def clean_text_merge(runs: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Merge adjacent text runs with identical bold/italic flags."""
    merged: list[dict[str, Any]] = []
    for run in runs:
        if run["type"] == "text":
            txt = run["text"]
            if not txt:
                continue
            b = bool(run.get("bold"))
            it = bool(run.get("italic"))
            if (
                merged
                and merged[-1]["type"] == "text"
                and bool(merged[-1].get("bold")) == b
                and bool(merged[-1].get("italic")) == it
            ):
                merged[-1]["text"] += txt
            else:
                item: dict[str, Any] = {"type": "text", "text": txt}
                if b:
                    item["bold"] = True
                if it:
                    item["italic"] = True
                merged.append(item)
        else:
            merged.append(run)
    return merged


def parse_inline_runs(container: ET.Element, math_counter: list[int] | None = None) -> list[dict[str, Any]]:
    runs: list[dict[str, Any]] = []

    def walk(node: ET.Element) -> None:
        for child in node:
            tag = child.tag
            if tag == f"{W}r":
                rpr = child.find(f"{W}rPr")
                is_bold = extract_bool_prop(rpr, "b")
                is_italic = extract_bool_prop(rpr, "i")
                buf = []
                for sub in child:
                    if sub.tag == f"{W}t" and sub.text:
                        buf.append(sub.text)
                    elif sub.tag == f"{W}tab":
                        buf.append(" ")
                    elif sub.tag == f"{W}br":
                        buf.append("\n")
                if buf:
                    item: dict[str, Any] = {"type": "text", "text": "".join(buf)}
                    if is_bold:
                        item["bold"] = True
                    if is_italic:
                        item["italic"] = True
                    runs.append(item)
            elif tag == f"{M}oMath" or tag == f"{M}oMathPara":
                latex = omml_to_latex(child).strip()
                if latex:
                    if math_counter is not None:
                        math_counter[0] += 1
                    runs.append({"type": "math", "latex": latex})
            elif tag in (f"{W}hyperlink", f"{W}smartTag", f"{W}ins", f"{W}sdt", f"{W}sdtContent"):
                walk(child)

    walk(container)
    return clean_text_merge(runs)


def runs_to_plain(runs: list[dict[str, Any]]) -> str:
    parts = []
    for r in runs:
        if r["type"] == "text":
            parts.append(r["text"])
        elif r["type"] == "math":
            lx = r["latex"]
            # Readable plain fallback for search & previews
            plain = (
                lx.replace("\\bar{", "")
                .replace("\\hat{", "")
                .replace("\\frac{", "(")
                .replace("}{", "/")
                .replace("\\text{", "")
                .replace("\\max", "max")
                .replace("\\min", "min")
                .replace("\\times", "×")
                .replace("\\pm", "±")
                .replace("\\le", "≤")
                .replace("\\ge", "≥")
                .replace("\\ne", "≠")
                .replace("\\sigma", "σ")
                .replace("\\mu", "μ")
                .replace("\\alpha", "α")
                .replace("\\beta", "β")
                .replace("}", "")
                .replace("{", "")
            )
            parts.append(plain)
    return re.sub(r"\s+", " ", "".join(parts)).strip()


def trim_leading_colon_space(runs: list[dict[str, Any]]) -> list[dict[str, Any]]:
    out = [dict(r) for r in runs]
    while out and out[0]["type"] == "text":
        cleaned = re.sub(r"^[\s:–—\-]+", "", out[0]["text"])
        if cleaned:
            out[0]["text"] = cleaned
            break
        out.pop(0)
    return out


def parse_paragraph(p: ET.Element, math_counter: list[int]) -> dict[str, Any]:
    ppr = p.find(f"{W}pPr")
    style = "Normal"
    is_list = False
    if ppr is not None:
        ps = ppr.find(f"{W}pStyle")
        if ps is not None:
            style = ps.attrib.get(f"{W}val", "Normal")
        if ppr.find(f"{W}numPr") is not None:
            is_list = True
    runs = parse_inline_runs(p, math_counter)
    text = runs_to_plain(runs)
    return {
        "type": "paragraph",
        "style": style,
        "isList": is_list,
        "runs": runs,
        "text": text,
    }


def parse_table(tbl: ET.Element, math_counter: list[int]) -> dict[str, Any]:
    rows_out = []
    for tr in tbl.findall(f"{W}tr"):
        cells_out = []
        for tc in tr.findall(f"{W}tc"):
            # Preserve multiple paragraphs in a cell separated nicely
            p_runs: list[dict[str, Any]] = []
            paras = tc.findall(f"{W}p")
            for idx, p in enumerate(paras):
                pr = parse_inline_runs(p, math_counter)
                if not pr:
                    continue
                if p_runs and idx > 0:
                    p_runs.append({"type": "text", "text": " "})
                p_runs.extend(pr)
            p_runs = clean_text_merge(p_runs)
            cells_out.append({"runs": p_runs, "text": runs_to_plain(p_runs)})
        if any(c["text"] for c in cells_out):
            rows_out.append(cells_out)
    headers = rows_out[0] if rows_out else []
    body_rows = rows_out[1:] if len(rows_out) > 1 else []
    return {
        "type": "table",
        "headers": headers,
        "rows": body_rows,
        "rowCount": len(body_rows),
        "colCount": len(headers),
    }


def extract_unit_refs(text: str, exclude_id: str | None = None) -> list[str]:
    """Extract real unit IDs (1.1..8.3), including ranges like 4.1–4.2 or 6.1–6.2."""
    found: list[str] = []
    seen: set[str] = set()

    def add(uid: str) -> None:
        if uid in ALL_UNIT_SET and uid != exclude_id and uid not in seen:
            seen.add(uid)
            found.append(uid)

    # First handle ranges like 4.1-4.2 or 4.1–4.3
    for m in re.finditer(r"\b([1-8])\.([1-3])\s*[–\-]\s*(?:([1-8])\.)?([1-3])\b", text):
        d1, u1 = int(m.group(1)), int(m.group(2))
        d2 = int(m.group(3)) if m.group(3) else d1
        u2 = int(m.group(4))
        if d1 == d2 and u1 <= u2:
            for u in range(u1, u2 + 1):
                add(f"{d1}.{u}")
        else:
            add(f"{d1}.{u1}")
            add(f"{d2}.{u2}")

    # Individual unit IDs
    for m in re.finditer(r"\b([1-8]\.[1-3])\b", text):
        add(m.group(1))

    return found


def classify_section_kind(title: str, idx: int) -> str:
    tl = tr_lower(title)
    if tl.startswith("1.") or "ünite özü" in tl:
        return "summary"
    if tl.startswith("2.") or "kavramlar sözlüğü" in tl:
        return "glossary"
    if tl.startswith("3.") or "tablo" in tl:
        return "tables"
    if tl.startswith("4.") or "kritik ayrım" in tl:
        return "distinctions"
    if tl.startswith("5.") or "senaryo" in tl:
        return "scenarios"
    if tl.startswith("6.") or "alanlar arası bağlantı" in tl:
        return "connections"
    if tl.startswith("7.") or "kaynak" in tl:
        return "references"
    kinds = ["summary", "glossary", "tables", "distinctions", "scenarios", "connections", "references"]
    return kinds[idx] if idx < len(kinds) else "generic"


def split_runs_at_colon(runs: list[dict[str, Any]]) -> tuple[str, list[dict[str, Any]]]:
    """Split InlineRuns at the first ':' into (labelText, bodyRuns)."""
    label_parts: list[str] = []
    body_runs: list[dict[str, Any]] = []
    found = False
    for r in runs:
        if found:
            body_runs.append(dict(r))
            continue
        if r["type"] == "text" and ":" in r["text"]:
            before, after = r["text"].split(":", 1)
            label_parts.append(before)
            if after:
                nr = dict(r)
                nr["text"] = after
                body_runs.append(nr)
            found = True
        else:
            if r["type"] == "text":
                label_parts.append(r["text"])
            else:
                label_parts.append(runs_to_plain([r]))
    if not found:
        return "", runs
    return "".join(label_parts).strip(), trim_leading_colon_space(body_runs)


def parse_glossary_block(para: dict[str, Any], unit_id: str, unit_title: str, domain_id: str, seq: int) -> dict[str, Any] | None:
    text = para["text"].strip()
    if not text:
        return None
    label, body_runs = split_runs_at_colon(para["runs"])
    if not label:
        return None
    # Strip trailing notes or bullet symbols
    label = re.sub(r"^[•\-\*]\s*", "", label).strip()
    tr_term = label
    en_term = ""
    # Extract last parenthetical as English equivalent if it looks like Latin/English
    m = re.match(r"^(.*?)\s*\(([^()]+)\)\s*$", label)
    if m:
        candidate_tr = m.group(1).strip()
        candidate_en = m.group(2).strip()
        # Verify it's not just a year/abbreviation or keep as EN
        if candidate_tr:
            tr_term = candidate_tr
            en_term = candidate_en
    def_runs = body_runs if body_runs else para["runs"]
    def_text = runs_to_plain(def_runs)
    return {
        "id": f"{unit_id}-g-{seq}",
        "tr": tr_term,
        "en": en_term,
        "definitionRuns": def_runs,
        "definitionText": def_text,
        "unitId": unit_id,
        "unitTitle": unit_title,
        "domainId": domain_id,
        "letter": tr_letter(tr_term),
    }


def parse_pair_item(para: dict[str, Any]) -> dict[str, Any] | None:
    text = para["text"].strip()
    if not text:
        return None
    label, body_runs = split_runs_at_colon(para["runs"])
    if not label:
        return {"label": "", "runs": para["runs"], "text": text}
    return {
        "label": label,
        "runs": body_runs,
        "text": runs_to_plain(body_runs),
    }


def parse_master_matrix(path: Path) -> tuple[dict[str, Any], dict[str, dict[str, Any]]]:
    math_counter = [0]
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    body = root.find(f"{W}body")
    if body is None:
        raise ValueError(f"Missing w:body in {path}")

    intro_runs: list[dict[str, Any]] = []
    matrix_table: dict[str, Any] | None = None
    bridges: list[dict[str, Any]] = []
    in_bridges = False

    for child in body:
        tag = child.tag.split("}")[-1]
        if tag == "p":
            para = parse_paragraph(child, math_counter)
            if not para["text"]:
                continue
            if "2. alanlar arası" in tr_lower(para["text"]) or "çapraz köprü" in tr_lower(para["text"]):
                in_bridges = True
                continue
            if "1. eğitim bilimleri ana matrisi" in tr_lower(para["text"]):
                continue
            if in_bridges:
                label, body_runs = split_runs_at_colon(para["runs"])
                plain_body = runs_to_plain(body_runs) if body_runs else para["text"]
                unit_ids = extract_unit_refs(plain_body)
                bridges.append({
                    "id": f"bridge-{len(bridges) + 1}",
                    "number": len(bridges) + 1,
                    "title": label or f"Çapraz Köprü {len(bridges) + 1}",
                    "descriptionRuns": body_runs if body_runs else para["runs"],
                    "descriptionText": plain_body,
                    "unitIds": unit_ids,
                })
            else:
                if not intro_runs:
                    intro_runs = para["runs"]
        elif tag == "tbl" and matrix_table is None:
            matrix_table = parse_table(child, math_counter)

    if matrix_table is None:
        raise ValueError("Master matrix table not found!")

    matrix_rows: list[dict[str, Any]] = []
    matrix_by_unit: dict[str, dict[str, Any]] = {}

    for row in matrix_table["rows"]:
        if len(row) < 5:
            continue
        unit_col_text = row[0]["text"]
        m = re.match(r"^([1-8]\.[1-3])\s*(.*)$", unit_col_text)
        if not m:
            continue
        uid = m.group(1)
        short_title = m.group(2).strip()
        linked_ids = extract_unit_refs(row[4]["text"], exclude_id=uid)
        entry = {
            "unitId": uid,
            "domainId": UNIT_TO_DOMAIN.get(uid, uid.split(".")[0]),
            "shortTitle": short_title,
            "unitCell": row[0],
            "coreQuestion": row[1],
            "theorists": row[2],
            "criticalConcepts": row[3],
            "connections": row[4],
            "linkedUnitIds": linked_ids,
        }
        matrix_rows.append(entry)
        matrix_by_unit[uid] = entry

    matrix_data = {
        "title": "Eğitim Bilimleri Ana Matrisi",
        "subtitle": "8 Ana Modül · 22 Ünite · 5 Alanlar Arası Çapraz Köprü",
        "introRuns": intro_runs,
        "introText": runs_to_plain(intro_runs),
        "headers": [h["text"] for h in matrix_table["headers"]],
        "rows": matrix_rows,
        "bridges": bridges,
        "mathCount": math_counter[0],
    }
    return matrix_data, matrix_by_unit


def parse_unit_file(path: Path, matrix_by_unit: dict[str, dict[str, Any]]) -> dict[str, Any]:
    m = re.match(r"^\[MODÜL-(\d\.\d)\]\s*(.+)\.docx$", path.name)
    if not m:
        raise ValueError(f"Unexpected unit filename format: {path.name}")
    unit_id = m.group(1)
    slug = unit_id.replace(".", "-")
    domain_id = UNIT_TO_DOMAIN[unit_id]

    math_counter = [0]
    with zipfile.ZipFile(path) as z:
        root = ET.fromstring(z.read("word/document.xml"))
    body = root.find(f"{W}body")
    if body is None:
        raise ValueError(f"Missing w:body in {path}")

    title_runs: list[dict[str, Any]] = []
    title_text = ""
    sections: list[dict[str, Any]] = []
    current_sec: dict[str, Any] | None = None
    table_count = 0
    total_words = 0

    for child in body:
        tag = child.tag.split("}")[-1]
        if tag == "p":
            para = parse_paragraph(child, math_counter)
            if not para["text"]:
                continue
            if para["style"] == "Heading1" and not title_text:
                title_runs = para["runs"]
                title_text = para["text"]
                continue
            if para["style"] in ("Heading2", "Heading3"):
                kind = classify_section_kind(para["text"], len(sections))
                current_sec = {
                    "id": f"{slug}-{kind}-{len(sections) + 1}",
                    "kind": kind,
                    "title": para["text"],
                    "titleRuns": para["runs"],
                    "blocks": [],
                }
                sections.append(current_sec)
                continue
            if current_sec is None:
                current_sec = {
                    "id": f"{slug}-summary-1",
                    "kind": "summary",
                    "title": "1. Ünite Özü",
                    "titleRuns": [{"type": "text", "text": "1. Ünite Özü"}],
                    "blocks": [],
                }
                sections.append(current_sec)
            current_sec["blocks"].append(para)
            total_words += len(para["text"].split())
        elif tag == "tbl":
            tbl = parse_table(child, math_counter)
            table_count += 1
            for r in tbl["rows"]:
                for c in r:
                    total_words += len(c["text"].split())
            if current_sec is None:
                current_sec = {
                    "id": f"{slug}-tables-3",
                    "kind": "tables",
                    "title": "3. Karşılaştırma Tablosu",
                    "titleRuns": [{"type": "text", "text": "3. Karşılaştırma Tablosu"}],
                    "blocks": [],
                }
                sections.append(current_sec)
            current_sec["blocks"].append(tbl)

    # Clean display title (strip leading "Ünite X.Y: ")
    display_title = re.sub(rf"^Ünite\s+{re.escape(unit_id)}\s*:\s*", "", title_text).strip()
    if not display_title:
        display_title = m.group(2).strip()

    # Build structured helpers from sections while preserving ALL raw blocks intact
    glossary_terms: list[dict[str, Any]] = []
    distinctions: list[dict[str, Any]] = []
    scenarios: list[dict[str, Any]] = []
    connections: list[dict[str, Any]] = []
    references: list[dict[str, Any]] = []
    related_set: set[str] = set()

    for sec in sections:
        kind = sec["kind"]
        if kind == "glossary":
            for b in sec["blocks"]:
                if b["type"] == "paragraph":
                    g = parse_glossary_block(b, unit_id, display_title, domain_id, len(glossary_terms) + 1)
                    if g:
                        glossary_terms.append(g)
        elif kind == "distinctions":
            for b in sec["blocks"]:
                if b["type"] == "paragraph":
                    item = parse_pair_item(b)
                    if item:
                        distinctions.append(item)
        elif kind == "scenarios":
            for b in sec["blocks"]:
                if b["type"] == "paragraph":
                    item = parse_pair_item(b)
                    if item:
                        scenarios.append(item)
        elif kind == "connections":
            for b in sec["blocks"]:
                if b["type"] == "paragraph":
                    item = parse_pair_item(b)
                    if item:
                        linked = extract_unit_refs(b["text"], exclude_id=unit_id)
                        for u in linked:
                            related_set.add(u)
                        item["linkedUnitIds"] = linked
                        connections.append(item)
        elif kind == "references":
            for b in sec["blocks"]:
                if b["type"] == "paragraph":
                    references.append(b)

    matrix_row = matrix_by_unit.get(unit_id, {})
    for u in matrix_row.get("linkedUnitIds", []):
        related_set.add(u)

    reading_minutes = max(4, math.ceil(total_words / 200))

    # Build summary excerpt (first summary paragraph)
    summary_text = ""
    for sec in sections:
        if sec["kind"] == "summary":
            for b in sec["blocks"]:
                if b["type"] == "paragraph" and b["text"]:
                    summary_text = b["text"]
                    break
        if summary_text:
            break

    return {
        "id": unit_id,
        "slug": slug,
        "domainId": domain_id,
        "sourceFile": path.name,
        "fullTitle": title_text,
        "titleRuns": title_runs,
        "title": display_title,
        "shortTitle": matrix_row.get("shortTitle") or display_title,
        "coreQuestion": matrix_row.get("coreQuestion", {}).get("text", ""),
        "matrixTheorists": matrix_row.get("theorists", {}).get("text", ""),
        "matrixCriticalConcepts": matrix_row.get("criticalConcepts", {}).get("text", ""),
        "summaryExcerpt": summary_text[:280].rsplit(" ", 1)[0] + ("…" if len(summary_text) > 280 else ""),
        "wordCount": total_words,
        "readingMinutes": reading_minutes,
        "tableCount": table_count,
        "mathCount": math_counter[0],
        "glossaryCount": len(glossary_terms),
        "distinctionCount": len(distinctions),
        "scenarioCount": len(scenarios),
        "relatedUnitIds": sorted(related_set, key=lambda x: tuple(int(p) for p in x.split("."))),
        "sections": sections,
        "glossaryTerms": glossary_terms,
        "distinctions": distinctions,
        "scenarios": scenarios,
        "connections": connections,
        "references": references,
    }


def split_top_level_commas(text: str) -> list[str]:
    items = []
    buf = []
    depth = 0
    for ch in text:
        if ch == "(":
            depth += 1
        elif ch == ")" and depth > 0:
            depth -= 1
        if ch in (",", ";") and depth == 0:
            item = "".join(buf).strip()
            if item:
                items.append(item)
            buf = []
        else:
            buf.append(ch)
    tail = "".join(buf).strip()
    if tail:
        items.append(tail)
    return items


LAW_KEYWORDS = ("kanun", "nizamname", "anayasa", "tevhid", "cbk", "mevzuat", "yönetmelik", "şura", "programı")
MODEL_KEYWORDS = (
    "model", "kuram", "taksonomi", "yaklaşım", "ilkeleri", "strateji", "öğrenme",
    "aşamaları", "durumları", "ölçek", "örgütsel", "test", "rubrik", "liste",
    "kontrol", "puan", "medyan", "mod", "ranj", "karma", "nicel", "nitel",
    "desen", "tpack", "samr", "picrat", "assure", "addie", "coi", "ctml",
    "kapsayıcı", "bep", "öög", "dehb", "osb", "ram", "pdr", "işlevselcilik",
    "çatışmacı", "marksist", "daimicilik", "esasicilik", "ilerlemecilik",
    "yeniden", "doğrudan", "dolaylı", "sınıflama", "sıralama", "aralıklı", "oranlı",
    "uzaklık", "analitik", "öğretim", "harmanlanmış", "iletişim", "iklim",
    "kültür", "bilişsel", "etkinlik", "öğrenen", "soru", "sosyometri", "enstitü",
    "tanzimat", "kız", "mektep", "medrese",
)


def classify_thinker_entry(name: str) -> str:
    nl = tr_lower(name)
    if any(k in nl for k in LAW_KEYWORDS) or re.search(r"\b1[89]\d{2}\b|\b20[012]\d\b|\b1739\b", nl):
        if any(k in nl for k in ("kanun", "anayasa", "nizamname", "tevhid", "cbk", "1739", "1869", "1924", "1982", "2018", "2024", "şura", "enstitü", "tanzimat")):
            return "yasa"
    if any(k in nl for k in MODEL_KEYWORDS):
        return "model"
    # Names containing capitalized surnames / initials typically indicate theorists
    words = [w for w in re.split(r"[\s&–\-]+", name.split("(")[0].strip()) if w]
    if 1 <= len(words) <= 4 and all(w[0].isupper() for w in words if w):
        return "kuramci"
    return "model"


def build_thinkers(matrix_data: dict[str, Any], units: list[dict[str, Any]]) -> list[dict[str, Any]]:
    # Build searchable unit text cache
    unit_text_fold: dict[str, str] = {}
    for u in units:
        chunks = [u["title"], u["coreQuestion"], u["matrixTheorists"]]
        for s in u["sections"]:
            for b in s["blocks"]:
                if b["type"] == "paragraph":
                    chunks.append(b["text"])
                else:
                    for r in b["rows"]:
                        for c in r:
                            chunks.append(c["text"])
        unit_text_fold[u["id"]] = tr_fold(" ".join(chunks))

    by_key: dict[str, dict[str, Any]] = {}
    for row in matrix_data["rows"]:
        uid = row["unitId"]
        raw = row["theorists"]["text"]
        if not raw:
            continue
        parts = split_top_level_commas(raw)
        for p in parts:
            cleaned = re.sub(r"\s+", " ", p).strip(" .;:")
            if len(cleaned) < 2:
                continue
            # Filter pure formula tokens from Unit 5.2
            if re.match(r"^[zTQSQqXx/\s]+$", cleaned):
                continue
            if cleaned.lower() in ("ve", "vb.", "puanları"):
                continue
            # Strip trailing "puanları" artifact
            cleaned = re.sub(r"\s+puanları$", "", cleaned).strip()
            base_name = re.sub(r"\s*\(.*?\)\s*$", "", cleaned).strip()
            note_m = re.search(r"\((.+)\)\s*$", cleaned)
            note = note_m.group(1).strip() if note_m else ""
            if len(base_name) < 2:
                continue
            key = tr_fold(base_name)
            cat = classify_thinker_entry(cleaned)
            if key not in by_key:
                by_key[key] = {
                    "id": f"th-{slugify(base_name)}",
                    "name": base_name,
                    "displayLabel": cleaned,
                    "category": cat,
                    "primaryUnitIds": [uid],
                    "mentionedUnitIds": [uid],
                    "contextNotes": [note] if note else [],
                }
            else:
                if uid not in by_key[key]["primaryUnitIds"]:
                    by_key[key]["primaryUnitIds"].append(uid)
                if uid not in by_key[key]["mentionedUnitIds"]:
                    by_key[key]["mentionedUnitIds"].append(uid)
                if note and note not in by_key[key]["contextNotes"]:
                    by_key[key]["contextNotes"].append(note)

    # Cross-reference across all 22 units by folded distinctive token
    for item in by_key.values():
        probe = tr_fold(item["name"])
        if len(probe) >= 5 and probe not in ("model", "kuram", "egitim", "sinif", "temel", "genel"):
            for uid, txt in unit_text_fold.items():
                if uid in item["mentionedUnitIds"]:
                    continue
                if re.search(rf"\b{re.escape(probe)}\b", txt):
                    item["mentionedUnitIds"].append(uid)
        item["mentionedUnitIds"] = sorted(
            item["mentionedUnitIds"],
            key=lambda x: tuple(int(p) for p in x.split(".")),
        )
        item["primaryUnitIds"] = sorted(
            item["primaryUnitIds"],
            key=lambda x: tuple(int(p) for p in x.split(".")),
        )
        item["unitCount"] = len(item["mentionedUnitIds"])

    result = sorted(by_key.values(), key=lambda x: tr_fold(x["name"]))
    return result


def deterministic_shuffle(items: list[Any], seed_str: str) -> list[Any]:
    return sorted(items, key=lambda x: hashlib.md5(f"{seed_str}:{x}".encode("utf-8")).hexdigest())


def build_quiz_bank(units: list[dict[str, Any]], matrix_data: dict[str, Any]) -> list[dict[str, Any]]:
    questions: list[dict[str, Any]] = []
    unit_map = {u["id"]: u for u in units}
    all_glossary = [g for u in units for g in u["glossaryTerms"] if len(g["definitionText"]) >= 30]

    # 1. Per-unit bilingual concept definition questions (3 per unit where available)
    for u in units:
        uid = u["id"]
        own_terms = [g for g in u["glossaryTerms"] if len(g["definitionText"]) >= 30]
        if len(own_terms) < 2:
            continue
        chosen = own_terms[:3]
        for idx, g in enumerate(chosen):
            pool = [x for x in own_terms if x["id"] != g["id"]]
            if len(pool) < 3:
                pool.extend([x for x in all_glossary if x["unitId"] != uid and x["tr"] != g["tr"]])
            distractors = deterministic_shuffle(
                [x["tr"] for x in pool if tr_fold(x["tr"]) != tr_fold(g["tr"])],
                f"q-{uid}-{idx}",
            )
            # Deduplicate distractors
            uniq_dist = []
            seen_d = {tr_fold(g["tr"])}
            for d in distractors:
                fd = tr_fold(d)
                if fd not in seen_d:
                    seen_d.add(fd)
                    uniq_dist.append(d)
                if len(uniq_dist) == 3:
                    break
            if len(uniq_dist) < 3:
                continue
            opts = deterministic_shuffle(uniq_dist + [g["tr"]], f"opt-{uid}-{idx}")
            correct_idx = opts.index(g["tr"])
            def_prompt = g["definitionText"]
            if len(def_prompt) > 260:
                def_prompt = def_prompt[:260].rsplit(" ", 1)[0] + "…"
            questions.append({
                "id": f"quiz-{uid}-gl-{idx + 1}",
                "unitId": uid,
                "domainId": u["domainId"],
                "type": "kavram",
                "question": f"Aşağıdaki tanım hangi temel kavrama aittir?\n“{def_prompt}”",
                "options": opts,
                "correctIndex": correct_idx,
                "explanation": f"{g['tr']}" + (f" ({g['en']})" if g["en"] else "") + f" — Ünite {uid} Temel Kavramlar Sözlüğü: {g['definitionText']}",
                "sourceLabel": f"Ünite {uid} · Sözlük",
            })

    # 2. Core question -> unit mapping from Master Matrix (1 per unit)
    matrix_rows = matrix_data["rows"]
    for idx, row in enumerate(matrix_rows):
        uid = row["unitId"]
        q_text = row["coreQuestion"]["text"].strip()
        if not q_text:
            continue
        other_rows = [r for r in matrix_rows if r["unitId"] != uid]
        dist_rows = deterministic_shuffle(
            [f"{r['unitId']} {r['shortTitle']}" for r in other_rows],
            f"mx-{uid}",
        )[:3]
        correct_label = f"{uid} {row['shortTitle']}"
        opts = deterministic_shuffle(dist_rows + [correct_label], f"mxopt-{uid}")
        questions.append({
            "id": f"quiz-{uid}-mx-1",
            "unitId": uid,
            "domainId": row["domainId"],
            "type": "matris",
            "question": f"Ana Matris'e göre {q_text} çekirdek sorusu doğrudan hangi ünitenin merkezindedir?",
            "options": opts,
            "correctIndex": opts.index(correct_label),
            "explanation": f"Ünite {uid} ({unit_map[uid]['title']}) bu soruyu merkezine alır. Ana kuramcılar/modeller: {row['theorists']['text']}",
            "sourceLabel": f"Ana Matris · Ünite {uid}",
        })

    # 3. Distinction recall questions (1 per unit where Section 4 has >= 1 labeled item)
    for u in units:
        uid = u["id"]
        labeled = [d for d in u["distinctions"] if d.get("label") and len(d.get("text", "")) >= 35]
        if not labeled:
            continue
        d = labeled[0]
        other_dist = [
            f"{od['label']}"
            for ou in units
            if ou["id"] != uid
            for od in ou["distinctions"]
            if od.get("label") and len(od["label"]) >= 8 and tr_fold(od["label"]) != tr_fold(d["label"])
        ]
        dist_picks = deterministic_shuffle(list(dict.fromkeys(other_dist)), f"dst-{uid}")[:3]
        if len(dist_picks) < 3:
            continue
        excerpt = d["text"]
        if len(excerpt) > 250:
            excerpt = excerpt[:250].rsplit(" ", 1)[0] + "…"
        opts = deterministic_shuffle(dist_picks + [d["label"]], f"dstopt-{uid}")
        questions.append({
            "id": f"quiz-{uid}-dst-1",
            "unitId": uid,
            "domainId": u["domainId"],
            "type": "ayrim",
            "question": f"Aşağıdaki kritik ayrım notu hangi başlığa aittir?\n“{excerpt}”",
            "options": opts,
            "correctIndex": opts.index(d["label"]),
            "explanation": f"{d['label']}: {d['text']}",
            "sourceLabel": f"Ünite {uid} · Kritik Ayrımlar",
        })

    return questions


def build_search_index(
    units: list[dict[str, Any]],
    glossary: list[dict[str, Any]],
    thinkers: list[dict[str, Any]],
    matrix_data: dict[str, Any],
) -> list[dict[str, Any]]:
    records: list[dict[str, Any]] = []

    for u in units:
        # Unit overview record
        records.append({
            "id": f"u-{u['id']}",
            "kind": "unit",
            "title": f"Ünite {u['id']}: {u['title']}",
            "subtitle": u["coreQuestion"] or u["summaryExcerpt"],
            "unitId": u["id"],
            "domainId": u["domainId"],
            "folded": tr_fold(f"{u['id']} {u['title']} {u['shortTitle']} {u['coreQuestion']} {u['summaryExcerpt']} {u['matrixTheorists']}"),
        })
        # Distinctions
        for idx, d in enumerate(u["distinctions"]):
            if not d.get("text"):
                continue
            label = d.get("label") or f"Kritik Ayrım {idx + 1}"
            records.append({
                "id": f"d-{u['id']}-{idx}",
                "kind": "distinction",
                "title": label,
                "subtitle": d["text"][:160],
                "unitId": u["id"],
                "domainId": u["domainId"],
                "folded": tr_fold(f"{label} {d['text']}"),
            })
        # Table titles/headers/content snippet
        for s in u["sections"]:
            if s["kind"] == "tables":
                for tidx, b in enumerate(s["blocks"]):
                    if b["type"] == "table":
                        hdr = " · ".join(h["text"] for h in b["headers"][:5])
                        all_cells = " ".join(c["text"] for r in b["rows"] for c in r)
                        records.append({
                            "id": f"tbl-{u['id']}-{tidx}",
                            "kind": "table",
                            "title": f"Tablo ({u['id']}): {hdr[:90]}",
                            "subtitle": f"{b['rowCount']} satır · {u['title']}",
                            "unitId": u["id"],
                            "domainId": u["domainId"],
                            "folded": tr_fold(f"{hdr} {all_cells[:2500]}"),
                        })

        # Lesson H2/H3 sections (if narrative lesson exists)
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
                        records.append({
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
                records.append({
                    "id": f"ls-{u['id']}-{cur_id}",
                    "kind": "lesson",
                    "title": f"{cur_title} (Ünite {u['id']})",
                    "subtitle": body_txt[:160],
                    "unitId": u["id"],
                    "domainId": u["domainId"],
                    "folded": tr_fold(f"{cur_title} {body_txt[:3500]}"),
                })

    # Glossary entries
    for g in glossary:
        en_part = f" ({g['en']})" if g["en"] else ""
        records.append({
            "id": f"gl-{g['id']}",
            "kind": "glossary",
            "title": f"{g['tr']}{en_part}",
            "subtitle": g["definitionText"][:160],
            "unitId": g["unitId"],
            "domainId": g["domainId"],
            "folded": tr_fold(f"{g['tr']} {g['en']} {g['definitionText']}"),
        })

    # Thinkers
    for t in thinkers:
        records.append({
            "id": f"th-{t['id']}",
            "kind": "thinker",
            "title": t["name"],
            "subtitle": f"{len(t['mentionedUnitIds'])} ünitede geçiyor ({', '.join(t['mentionedUnitIds'][:6])})",
            "unitId": t["primaryUnitIds"][0] if t["primaryUnitIds"] else "1.1",
            "domainId": UNIT_TO_DOMAIN.get(t["primaryUnitIds"][0], "1") if t["primaryUnitIds"] else "1",
            "folded": tr_fold(f"{t['displayLabel']} {' '.join(t['contextNotes'])}"),
        })

    # Bridges
    for br in matrix_data["bridges"]:
        records.append({
            "id": f"br-{br['id']}",
            "kind": "bridge",
            "title": br["title"],
            "subtitle": br["descriptionText"][:160],
            "unitId": br["unitIds"][0] if br["unitIds"] else "1.1",
            "domainId": "1",
            "folded": tr_fold(f"{br['title']} {br['descriptionText']}"),
        })

    return records


def match_lesson_unit_id(filename: str) -> str | None:
    """Match a unit ID (1.1..8.3) from a narrative lesson docx filename."""
    m = re.search(r"(?<!\d)([1-8]\.[1-3])(?!\d)", filename)
    if m and m.group(1) in ALL_UNIT_SET:
        return m.group(1)
    m2 = re.search(r"(?:^|[^\d])([1-8])[-_]([1-3])(?:[^\d]|$)", filename)
    if m2:
        cand = f"{m2.group(1)}.{m2.group(2)}"
        if cand in ALL_UNIT_SET:
            return cand
    return None


def _load_style_map(z: zipfile.ZipFile) -> dict[str, dict[str, Any]]:
    """Map Word styleId -> { name, outlineLevel (0-based), isQuote }."""
    styles: dict[str, dict[str, Any]] = {}
    if "word/styles.xml" not in z.namelist():
        return styles
    root = ET.fromstring(z.read("word/styles.xml"))
    for st in root.findall(f"{W}style"):
        sid = st.attrib.get(f"{W}styleId", "")
        if not sid:
            continue
        name_el = st.find(f"{W}name")
        name_val = name_el.attrib.get(f"{W}val", "") if name_el is not None else sid
        outline_el = st.find(f"{W}pPr/{W}outlineLvl")
        outline_lvl: int | None = None
        if outline_el is not None:
            raw_lvl = outline_el.attrib.get(f"{W}val")
            if raw_lvl is not None and raw_lvl.isdigit():
                outline_lvl = int(raw_lvl)
        nl = tr_fold(f"{sid} {name_val}")
        is_quote = any(k in nl for k in ("quote", "alinti", "blockquote", "callout"))
        styles[sid] = {"name": name_val, "outlineLvl": outline_lvl, "isQuote": is_quote}
    return styles


def _load_numbering_map(z: zipfile.ZipFile) -> dict[str, bool]:
    """Map numId -> ordered (True if decimal/roman/letter list, False if bullet)."""
    result: dict[str, bool] = {}
    if "word/numbering.xml" not in z.namelist():
        return result
    root = ET.fromstring(z.read("word/numbering.xml"))
    abs_ordered: dict[str, bool] = {}
    for ab in root.findall(f"{W}abstractNum"):
        aid = ab.attrib.get(f"{W}abstractNumId", "")
        lvl0 = ab.find(f"{W}lvl[@{W}ilvl='0']")
        if lvl0 is None:
            lvl0 = ab.find(f"{W}lvl")
        fmt_val = "bullet"
        if lvl0 is not None:
            nf = lvl0.find(f"{W}numFmt")
            if nf is not None:
                fmt_val = nf.attrib.get(f"{W}val", "bullet")
        abs_ordered[aid] = fmt_val not in ("bullet", "none")
    for nm in root.findall(f"{W}num"):
        nid = nm.attrib.get(f"{W}numId", "")
        ab_ref = nm.find(f"{W}abstractNumId")
        if nid and ab_ref is not None:
            aid = ab_ref.attrib.get(f"{W}val", "")
            result[nid] = abs_ordered.get(aid, False)
    return result


def _load_image_rels(z: zipfile.ZipFile) -> dict[str, str]:
    """Map rId -> archive target path inside word/."""
    rels: dict[str, str] = {}
    rels_path = "word/_rels/document.xml.rels"
    if rels_path not in z.namelist():
        return rels
    root = ET.fromstring(z.read(rels_path))
    for rel in root.findall(f"{REL}Relationship"):
        rid = rel.attrib.get("Id", "")
        target = rel.attrib.get("Target", "")
        rtype = rel.attrib.get("Type", "")
        if "image" in rtype and rid and target:
            norm = target.lstrip("/")
            if not norm.startswith("word/"):
                norm = f"word/{norm}"
            rels[rid] = norm
    return rels


def _detect_heading_level(style_id: str, ppr: ET.Element | None, style_map: dict[str, dict[str, Any]]) -> int | None:
    # Check direct paragraph outlineLvl first
    if ppr is not None:
        ol = ppr.find(f"{W}outlineLvl")
        if ol is not None:
            v = ol.attrib.get(f"{W}val", "")
            if v.isdigit() and int(v) <= 5:
                return int(v) + 1
    meta = style_map.get(style_id)
    if meta and meta["outlineLvl"] is not None and meta["outlineLvl"] <= 5:
        return meta["outlineLvl"] + 1
    combined = tr_fold(f"{style_id} {meta['name'] if meta else ''}")
    if combined in ("title", "baslik", "documenttitle") or "title" == style_id.lower():
        return 1
    m = re.search(r"(?:heading|baslik)\s*([1-6])", combined)
    if m:
        return int(m.group(1))
    return None


def _is_quote_para(style_id: str, ppr: ET.Element | None, style_map: dict[str, dict[str, Any]]) -> bool:
    meta = style_map.get(style_id)
    if meta and meta["isQuote"]:
        return True
    if "quote" in tr_fold(style_id) or "alinti" in tr_fold(style_id):
        return True
    if ppr is not None:
        p_bdr = ppr.find(f"{W}pBdr/{W}left")
        if p_bdr is not None and p_bdr.attrib.get(f"{W}val", "none") != "none":
            return True
        shd = ppr.find(f"{W}shd")
        if shd is not None:
            fill = shd.attrib.get(f"{W}fill", "auto").lower()
            if fill not in ("auto", "ffffff", "none", ""):
                return True
    return False


def _clean_spacing_text(s: str) -> str:
    s = re.sub(r" {2,}", " ", s)
    s = re.sub(r" +([,.;:!?])", r"\1", s)
    s = re.sub(r"\(\s+", "(", s)
    s = re.sub(r"\s+\)", ")", s)
    return s


def process_text_runs_for_lesson(runs: list[dict[str, Any]], math_counter: list[int]) -> list[dict[str, Any]]:
    """Convert raw $$...$$, $...$, and **bold** across run boundaries and tidy spacing."""
    # First tokenize on the concatenated text of contiguous text-run segments so formulas
    # split across Word <w:r> formatting runs (e.g. '$', italic('X'), '$') are caught intact!
    token_re = re.compile(
        r"(\$\$(.+?)\$\$)|((?<!\$)\$(?!\$)([^\$]+?)\$(?!\$))|(\*\*([^\*]+?)\*\*)",
        re.DOTALL,
    )

    def process_text_segment(seg_runs: list[dict[str, Any]]) -> list[dict[str, Any]]:
        full_text = "".join(r["text"] for r in seg_runs)
        if not full_text:
            return []
        # Map each character index to its original (bold, italic) tuple
        styles: list[tuple[bool, bool]] = []
        for r in seg_runs:
            b = bool(r.get("bold"))
            it = bool(r.get("italic"))
            styles.extend([(b, it)] * len(r["text"]))

        def emit_styled(start: int, end: int, force_bold: bool = False) -> list[dict[str, Any]]:
            res: list[dict[str, Any]] = []
            i = start
            while i < end:
                sb, si = styles[i]
                nb = sb or force_bold
                j = i + 1
                while j < end and ((styles[j][0] or force_bold) == nb and styles[j][1] == si):
                    j += 1
                chunk = full_text[i:j]
                if chunk:
                    item: dict[str, Any] = {"type": "text", "text": chunk}
                    if nb:
                        item["bold"] = True
                    if si:
                        item["italic"] = True
                    res.append(item)
                i = j
            return res

        built: list[dict[str, Any]] = []
        pos = 0
        for m in token_re.finditer(full_text):
            if m.start() > pos:
                built.extend(emit_styled(pos, m.start()))
            if m.group(1) is not None:
                latex = m.group(2).strip()
                if latex:
                    math_counter[0] += 1
                    built.append({"type": "math", "latex": latex, "display": True})
            elif m.group(3) is not None:
                latex = m.group(4).strip()
                if latex:
                    math_counter[0] += 1
                    built.append({"type": "math", "latex": latex})
            elif m.group(5) is not None:
                built.extend(emit_styled(m.start(6), m.end(6), force_bold=True))
            pos = m.end()
        if pos < len(full_text):
            built.extend(emit_styled(pos, len(full_text)))
        return built

    out: list[dict[str, Any]] = []
    seg: list[dict[str, Any]] = []
    for run in runs:
        if run["type"] == "text":
            seg.append(run)
        else:
            if seg:
                out.extend(process_text_segment(seg))
                seg = []
            out.append(run)
    if seg:
        out.extend(process_text_segment(seg))

    # Merge adjacent identical text runs first
    out = clean_text_merge(out)

    # Intra-run spacing cleanup
    for r in out:
        if r["type"] == "text":
            r["text"] = _clean_spacing_text(r["text"])

    # Inter-run boundary cleanup: strip trailing space before punctuation or ')',
    # and leading space after '('
    for i in range(len(out) - 1):
        cur = out[i]
        nxt = out[i + 1]
        if cur["type"] == "text" and nxt["type"] == "text":
            if nxt["text"] and nxt["text"][0] in ",.;:!?)":
                cur["text"] = cur["text"].rstrip(" ")
            if cur["text"] and cur["text"].endswith("("):
                nxt["text"] = nxt["text"].lstrip(" ")
            if cur["text"].endswith(" ") and nxt["text"].startswith(" "):
                nxt["text"] = nxt["text"].lstrip(" ")

    cleaned = [r for r in out if r["type"] != "text" or r["text"] != ""]
    return clean_text_merge(cleaned)


def _strip_heading_numbering(runs: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Strip leading outline numbers like '1. ' or '2.1. ' while keeping '1. Adım:'."""
    out = [dict(r) for r in runs]
    if out and out[0]["type"] == "text":
        new_t = re.sub(r"^\s*\d+(?:\.\d+)*\.\s+(?!Adım\b)", "", out[0]["text"])
        out[0]["text"] = new_t
    return [r for r in out if r["type"] != "text" or r["text"] != ""]


def _try_parse_csv_row(text: str) -> list[str] | None:
    """Detect whether a plain paragraph represents an RFC-4180 CSV table row."""
    s = text.strip()
    if not s or s.count(",") < 2:
        return None
    # Require a strong CSV delimiter signal (avoids matching ordinary prose with commas)
    if not (re.search(r",[^\s\d]", s) or ",," in s or s.endswith(",") or ',"' in s):
        return None
    # Avoid matching ordinary long prose sentences ending with a period unless quoted CSV
    if s.endswith(".") and ',"' not in s and not re.search(r",[^\s]", s):
        return None
    try:
        cells = next(csv.reader([s]))
    except Exception:
        return None
    if len(cells) < 3:
        return None
    # Sanity check: header/data cells shouldn't be gigantic prose blobs
    if any(len(c) > 220 for c in cells):
        return None
    return [c.strip() for c in cells]


def _build_table_from_csv_rows(rows_cells: list[list[str]], math_counter: list[int]) -> dict[str, Any]:
    parsed_rows = []
    for row in rows_cells:
        c_list = []
        for cell_txt in row:
            c_runs = process_text_runs_for_lesson([{"type": "text", "text": cell_txt}], math_counter) if cell_txt else []
            c_list.append({"runs": c_runs, "text": runs_to_plain(c_runs)})
        parsed_rows.append(c_list)
    headers = parsed_rows[0] if parsed_rows else []
    body_rows = parsed_rows[1:] if len(parsed_rows) > 1 else []
    return {
        "type": "table",
        "headers": headers,
        "rows": body_rows,
        "rowCount": len(body_rows),
        "colCount": len(headers),
    }


def parse_lesson_file(path: Path, unit_id: str) -> dict[str, Any]:
    """Losslessly parse a narrative lesson .docx into structured blocks & media."""
    slug = unit_id.replace(".", "-")
    math_counter = [0]
    blocks: list[dict[str, Any]] = []
    toc: list[dict[str, Any]] = []
    lesson_title = ""
    word_count = 0
    table_count = 0
    heading_seq = 0
    img_seq = 0

    unit_img_dir = LESSON_IMAGES_DIR / f"unit-{slug}"
    if unit_img_dir.exists():
        shutil.rmtree(unit_img_dir)

    with zipfile.ZipFile(path) as z:
        style_map = _load_style_map(z)
        num_map = _load_numbering_map(z)
        img_rels = _load_image_rels(z)
        root = ET.fromstring(z.read("word/document.xml"))
        body = root.find(f"{W}body")
        if body is None:
            raise ValueError(f"Missing w:body in lesson {path}")

        def flush_image_runs(p_el: ET.Element) -> list[dict[str, Any]]:
            nonlocal img_seq
            found_imgs: list[dict[str, Any]] = []
            blips = p_el.findall(f".//{A}blip")
            if not blips:
                return found_imgs
            doc_prs = p_el.findall(f".//{WP}docPr")
            for idx, blip in enumerate(blips):
                rid = blip.attrib.get(f"{R}embed", "")
                if not rid or rid not in img_rels:
                    continue
                arc_path = img_rels[rid]
                if arc_path not in z.namelist():
                    continue
                ext = Path(arc_path).suffix.lower() or ".png"
                if ext not in (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"):
                    ext = ".png"
                img_seq += 1
                unit_img_dir.mkdir(parents=True, exist_ok=True)
                fname = f"img-{img_seq}{ext}"
                out_path = unit_img_dir / fname
                with open(out_path, "wb") as f_out:
                    f_out.write(z.read(arc_path))
                alt = ""
                if idx < len(doc_prs):
                    alt = doc_prs[idx].attrib.get("descr") or doc_prs[idx].attrib.get("title") or ""
                if not alt:
                    alt = f"Ünite {unit_id} ders görseli {img_seq}"
                found_imgs.append({
                    "type": "image",
                    "src": f"./images/dersler/unit-{slug}/{fname}",
                    "alt": alt.strip(),
                })
            return found_imgs

        # First pass: find minimum heading level in this document for exact normalization
        detected_levels: list[int] = []
        for child in body:
            if child.tag.split("}")[-1] != "p":
                continue
            ppr = child.find(f"{W}pPr")
            sid = "Normal"
            if ppr is not None:
                ps = ppr.find(f"{W}pStyle")
                if ps is not None:
                    sid = ps.attrib.get(f"{W}val", "Normal")
            txt = "".join(t.text or "" for t in child.findall(f".//{W}t")).strip()
            if not txt:
                continue
            hl = _detect_heading_level(sid, ppr, style_map)
            if hl is not None:
                detected_levels.append(hl)
        min_heading_lvl = min(detected_levels) if detected_levels else 1

        # Second pass: collect raw entries so consecutive CSV rows can be grouped into TableBlocks
        csv_buffer: list[tuple[list[str], str]] = []

        def flush_csv_buffer() -> None:
            nonlocal table_count, word_count
            if not csv_buffer:
                return
            if len(csv_buffer) >= 2:
                col_counts = [len(r[0]) for r in csv_buffer]
                # Group contiguous runs with identical column count
                i = 0
                while i < len(csv_buffer):
                    j = i + 1
                    while j < len(csv_buffer) and col_counts[j] == col_counts[i]:
                        j += 1
                    if j - i >= 2:
                        tbl = _build_table_from_csv_rows([csv_buffer[k][0] for k in range(i, j)], math_counter)
                        table_count += 1
                        for r in [tbl["headers"]] + tbl["rows"]:
                            for c in r:
                                word_count += len(c["text"].split())
                        blocks.append(tbl)
                    else:
                        raw_txt = csv_buffer[i][1]
                        c_runs = process_text_runs_for_lesson([{"type": "text", "text": raw_txt}], math_counter)
                        p_txt = runs_to_plain(c_runs)
                        blocks.append({"type": "paragraph", "runs": c_runs, "text": p_txt})
                        word_count += len(p_txt.split())
                    i = j
            else:
                raw_txt = csv_buffer[0][1]
                c_runs = process_text_runs_for_lesson([{"type": "text", "text": raw_txt}], math_counter)
                p_txt = runs_to_plain(c_runs)
                blocks.append({"type": "paragraph", "runs": c_runs, "text": p_txt})
                word_count += len(p_txt.split())
            csv_buffer.clear()

        for child in body:
            tag = child.tag.split("}")[-1]
            if tag == "p":
                ppr = child.find(f"{W}pPr")
                style_id = "Normal"
                if ppr is not None:
                    ps = ppr.find(f"{W}pStyle")
                    if ps is not None:
                        style_id = ps.attrib.get(f"{W}val", "Normal")

                imgs = flush_image_runs(child)
                raw_runs = parse_inline_runs(child, math_counter)
                raw_plain = runs_to_plain(raw_runs)

                h_lvl = _detect_heading_level(style_id, ppr, style_map) if raw_plain else None
                num_pr = ppr.find(f"{W}numPr") if ppr is not None else None

                # Buffer consecutive plain CSV-like paragraphs
                if raw_plain and h_lvl is None and num_pr is None and not imgs:
                    csv_cells = _try_parse_csv_row(raw_plain)
                    if csv_cells is not None:
                        csv_buffer.append((csv_cells, raw_plain))
                        continue

                flush_csv_buffer()

                if raw_plain:
                    runs = process_text_runs_for_lesson(raw_runs, math_counter)
                    text = runs_to_plain(runs)

                    if h_lvl is not None:
                        norm = h_lvl - min_heading_lvl + 1
                        if norm == 1 and not lesson_title:
                            lesson_title = text
                            for im in imgs:
                                blocks.append(im)
                            continue
                        runs = _strip_heading_numbering(runs)
                        text = runs_to_plain(runs)
                        heading_seq += 1
                        norm_lvl = min(4, max(2, norm))
                        hid = f"lesson-{slug}-h-{heading_seq}"
                        blocks.append({
                            "type": "heading",
                            "level": norm_lvl,
                            "id": hid,
                            "runs": runs,
                            "text": text,
                        })
                        toc.append({"id": hid, "level": norm_lvl, "text": text})
                        word_count += len(text.split())
                        for im in imgs:
                            blocks.append(im)
                        continue

                    if num_pr is not None:
                        nid_el = num_pr.find(f"{W}numId")
                        ilvl_el = num_pr.find(f"{W}ilvl")
                        nid = nid_el.attrib.get(f"{W}val", "") if nid_el is not None else ""
                        ilvl = int(ilvl_el.attrib.get(f"{W}val", "0")) if ilvl_el is not None and ilvl_el.attrib.get(f"{W}val", "").isdigit() else 0
                        ordered = num_map.get(nid, False)
                        item_obj = {"runs": runs, "text": text, "level": ilvl}
                        if blocks and blocks[-1]["type"] == "list" and blocks[-1]["ordered"] == ordered:
                            blocks[-1]["items"].append(item_obj)
                        else:
                            blocks.append({"type": "list", "ordered": ordered, "items": [item_obj]})
                        word_count += len(text.split())
                    elif _is_quote_para(style_id, ppr, style_map):
                        blocks.append({"type": "quote", "runs": runs, "text": text})
                        word_count += len(text.split())
                    else:
                        blocks.append({"type": "paragraph", "runs": runs, "text": text})
                        word_count += len(text.split())

                for im in imgs:
                    blocks.append(im)

            elif tag == "tbl":
                flush_csv_buffer()
                tbl = parse_table(child, math_counter)
                # Also convert any raw $...$ inside Word table cells
                for row in [tbl["headers"]] + tbl["rows"]:
                    for c in row:
                        c["runs"] = process_text_runs_for_lesson(c["runs"], math_counter)
                        c["text"] = runs_to_plain(c["runs"])
                        word_count += len(c["text"].split())
                table_count += 1
                blocks.append(tbl)

        flush_csv_buffer()

    return {
        "sourceFile": path.name,
        "title": lesson_title,
        "wordCount": word_count,
        "readingMinutes": max(3, math.ceil(word_count / 200)),
        "headingCount": heading_seq,
        "tableCount": table_count,
        "mathCount": math_counter[0],
        "imageCount": img_seq,
        "toc": toc,
        "blocks": blocks,
    }


def write_json(path: Path, data: Any) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)


def main() -> None:
    if not SRC_DIR.exists():
        raise FileNotFoundError(f"Source directory not found: {SRC_DIR}")

    UNITS_DIR.mkdir(parents=True, exist_ok=True)
    LESSONS_DIR.mkdir(parents=True, exist_ok=True)

    files = sorted(
        f for f in SRC_DIR.iterdir()
        if f.suffix.lower() == ".docx" and not f.name.startswith("~$")
    )
    matrix_files = [f for f in files if "ANA-MATRİS" in f.name or "ANA-MATRIS" in f.name]
    unit_files = [f for f in files if f not in matrix_files]

    if not matrix_files:
        raise FileNotFoundError("Master matrix .docx not found in kaynak-moduller/")

    # Scan optional narrative lessons in kaynak-dersler/
    lesson_file_map: dict[str, Path] = {}
    for lf in sorted(LESSONS_DIR.iterdir()):
        if lf.suffix.lower() == ".docx" and not lf.name.startswith("~$"):
            uid = match_lesson_unit_id(lf.name)
            if uid:
                lesson_file_map[uid] = lf
            else:
                print(f"  [WARN] Ders dosyasından ünite kodu çıkarılamadı: {lf.name}")

    matrix_data, matrix_by_unit = parse_master_matrix(matrix_files[0])

    units: list[dict[str, Any]] = []
    for uf in unit_files:
        unit_obj = parse_unit_file(uf, matrix_by_unit)
        uid = unit_obj["id"]
        if uid in lesson_file_map:
            unit_obj["lesson"] = parse_lesson_file(lesson_file_map[uid], uid)
        else:
            unit_obj["lesson"] = None
            # Clean any stale lesson images if file was removed
            stale_dir = LESSON_IMAGES_DIR / f"unit-{unit_obj['slug']}"
            if stale_dir.exists():
                shutil.rmtree(stale_dir)
        units.append(unit_obj)

    units.sort(key=lambda u: tuple(int(p) for p in u["id"].split(".")))

    # Write lazy-loaded per-unit files
    for u in units:
        write_json(UNITS_DIR / f"unit-{u['slug']}.json", u)

    # Aggregated Glossary
    glossary = [g for u in units for g in u["glossaryTerms"]]
    glossary.sort(key=lambda g: tr_fold(g["tr"]))

    # Thinkers / Models / Laws
    thinkers = build_thinkers(matrix_data, units)

    # Aggregated References
    references = [
        {
            "unitId": u["id"],
            "domainId": u["domainId"],
            "title": u["title"],
            "items": u["references"],
        }
        for u in units
    ]

    # Quiz Bank
    quiz_bank = build_quiz_bank(units, matrix_data)

    # Search Index
    search_index = build_search_index(units, glossary, thinkers, matrix_data)

    # Compute grand totals & manifest
    total_words = sum(u["wordCount"] + (u["lesson"]["wordCount"] if u["lesson"] else 0) for u in units)
    total_tables = sum(u["tableCount"] + (u["lesson"]["tableCount"] if u["lesson"] else 0) for u in units) + 1  # +1 matrix table
    total_math = sum(u["mathCount"] + (u["lesson"]["mathCount"] if u["lesson"] else 0) for u in units) + matrix_data["mathCount"]
    lessons_with_narrative = sum(1 for u in units if u["lesson"] is not None)
    total_empty_math = 0
    for u in units:
        for s in u["sections"]:
            for b in s["blocks"]:
                if b["type"] == "paragraph":
                    for r in b["runs"]:
                        if r["type"] == "math" and not r["latex"].strip():
                            total_empty_math += 1
                elif b["type"] == "table":
                    for row in b["rows"] + [b["headers"]]:
                        for c in row:
                            for r in c["runs"]:
                                if r["type"] == "math" and not r["latex"].strip():
                                    total_empty_math += 1

    unit_summaries = [
        {
            "id": u["id"],
            "slug": u["slug"],
            "domainId": u["domainId"],
            "title": u["title"],
            "shortTitle": u["shortTitle"],
            "coreQuestion": u["coreQuestion"],
            "summaryExcerpt": u["summaryExcerpt"],
            "wordCount": u["wordCount"],
            "readingMinutes": u["lesson"]["readingMinutes"] if u["lesson"] else u["readingMinutes"],
            "tableCount": u["tableCount"],
            "mathCount": u["mathCount"],
            "glossaryCount": u["glossaryCount"],
            "distinctionCount": u["distinctionCount"],
            "scenarioCount": u["scenarioCount"],
            "relatedUnitIds": u["relatedUnitIds"],
            "hasLesson": u["lesson"] is not None,
            "lessonWordCount": u["lesson"]["wordCount"] if u["lesson"] else 0,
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
            "bridges": len(matrix_data["bridges"]),
            "quizQuestions": len(quiz_bank),
            "searchRecords": len(search_index),
            "lessonsWithNarrative": lessons_with_narrative,
        },
    }

    write_json(OUT_DIR / "manifest.json", manifest)
    write_json(OUT_DIR / "matrix.json", matrix_data)
    write_json(OUT_DIR / "glossary.json", glossary)
    write_json(OUT_DIR / "thinkers.json", thinkers)
    write_json(OUT_DIR / "references.json", references)
    write_json(OUT_DIR / "quiz-bank.json", quiz_bank)
    write_json(OUT_DIR / "search-index.json", search_index)

    print("=== UNIUS LIBRI CONTENT SYNC SUMMARY ===")
    for k, v in manifest["totals"].items():
        print(f"  {k}: {v}")
    print(f"  units generated: {len(units)}")
    for u in units:
        l_tag = f", lesson={u['lesson']['wordCount']}w/{u['lesson']['imageCount']}img" if u["lesson"] else ""
        print(f"    - {u['id']} ({u['slug']}): {u['wordCount']}w, {u['tableCount']}tbl, {u['mathCount']}math, {u['glossaryCount']}gl, {len(u['sections'])}sec{l_tag}")
    if total_empty_math > 0:
        raise RuntimeError(f"Detected {total_empty_math} empty LaTeX formulas!")


if __name__ == "__main__":
    main()
