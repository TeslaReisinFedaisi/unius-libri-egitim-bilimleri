import React, { useState, useEffect, useRef } from 'react';
import katex from 'katex';
import { X } from 'lucide-react';
import type { GlossaryTerm, InlineRun } from '../types/content';
import manifestRaw from '../data/manifest.json';
import { trLower } from '../utils/turkish';

const VALID_UNITS = new Set((manifestRaw as { units: { id: string }[] }).units.map((u) => u.id));

function renderMathHtml(latex: string, displayMode = false): string {
  try {
    return katex.renderToString(latex, {
      throwOnError: false,
      strict: false,
      displayMode,
      output: 'htmlAndMathml',
    });
  } catch {
    return latex;
  }
}

function isWordChar(ch: string): boolean {
  if (!ch) return false;
  return /[a-zA-Z0-9çğıöşüÇĞİÖŞÜâîûÂÎÛ]/.test(ch);
}

const GlossaryPopoverChip: React.FC<{
  displayText: string;
  term: GlossaryTerm;
}> = ({ displayText, term }) => {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <span ref={wrapRef} className="relative inline">
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          setOpen((v) => !v);
        }}
        className="inline border-b border-dotted font-medium transition-colors cursor-help"
        style={{
          borderColor: 'var(--gold)',
          color: open ? 'var(--accent)' : 'inherit',
          backgroundColor: open ? 'var(--gold-soft)' : 'transparent',
          borderRadius: open ? '3px' : '0',
        }}
        title={`Kavram tanımı: ${term.tr}`}
      >
        {displayText}
      </button>

      {open && (
        <span
          role="dialog"
          aria-label={term.tr}
          className="absolute z-40 left-0 sm:left-1/2 sm:-translate-x-1/2 top-full mt-2 w-[min(320px,82vw)] rounded-xl border p-3.5 text-left block no-print"
          style={{
            backgroundColor: 'var(--surface)',
            borderColor: 'var(--border-strong)',
            boxShadow: 'var(--shadow-lg)',
            fontFamily: "'Plus Jakarta Sans', system-ui, sans-serif",
            fontSize: '13px',
            lineHeight: 1.55,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <span className="flex items-start justify-between gap-2 mb-1.5">
            <span className="flex flex-wrap items-baseline gap-1.5">
              <strong className="font-editorial text-[15.5px] font-semibold" style={{ color: 'var(--ink)' }}>
                {term.tr}
              </strong>
              {term.en && (
                <span
                  className="text-[10.5px] font-medium px-1.5 py-0.5 rounded-full"
                  style={{ backgroundColor: 'var(--gold-soft)', color: 'var(--gold)' }}
                >
                  {term.en}
                </span>
              )}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="w-5 h-5 rounded flex items-center justify-center shrink-0 cursor-pointer"
              style={{ color: 'var(--muted)' }}
              aria-label="Kapat"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
          <span className="block text-[12.5px]" style={{ color: 'var(--ink-secondary)' }}>
            {term.definitionText}
          </span>
        </span>
      )}
    </span>
  );
};

function renderWithGlossary(
  text: string,
  keyPrefix: string,
  glossaryTerms?: GlossaryTerm[],
  seenTerms?: Set<string>
): React.ReactNode {
  if (!glossaryTerms || glossaryTerms.length === 0 || text.length < 4) return text;

  // Build candidate list sorted longest-first, ignoring short terms (<4 chars)
  const candidates = glossaryTerms
    .filter((g) => g.tr.length >= 4 && (!seenTerms || !seenTerms.has(trLower(g.tr))))
    .sort((a, b) => b.tr.length - a.tr.length);

  if (candidates.length === 0) return text;

  const lowerText = trLower(text);
  type Hit = { start: number; end: number; term: GlossaryTerm };
  const hits: Hit[] = [];

  for (const term of candidates) {
    const needle = trLower(term.tr);
    let from = 0;
    while (from < lowerText.length) {
      const idx = lowerText.indexOf(needle, from);
      if (idx === -1) break;
      const end = idx + needle.length;
      const prevCh = idx > 0 ? text[idx - 1] : '';
      const nextCh = end < text.length ? text[end] : '';
      const overlaps = hits.some((h) => !(end <= h.start || idx >= h.end));
      if (!overlaps && !isWordChar(prevCh) && !isWordChar(nextCh)) {
        hits.push({ start: idx, end, term });
        if (seenTerms) seenTerms.add(needle);
        break;
      }
      from = idx + 1;
    }
  }

  if (hits.length === 0) return text;
  hits.sort((a, b) => a.start - b.start);

  const out: React.ReactNode[] = [];
  let cursor = 0;
  hits.forEach((h, i) => {
    if (h.start > cursor) out.push(text.slice(cursor, h.start));
    out.push(
      <GlossaryPopoverChip
        key={`${keyPrefix}-gl-${i}`}
        displayText={text.slice(h.start, h.end)}
        term={h.term}
      />
    );
    cursor = h.end;
  });
  if (cursor < text.length) out.push(text.slice(cursor));
  return out;
}

function renderTextWithLinksAndGlossary(
  text: string,
  keyPrefix: string,
  onOpenUnit?: (unitId: string) => void,
  currentUnitId?: string,
  glossaryTerms?: GlossaryTerm[],
  seenTerms?: Set<string>,
  enableGlossary?: boolean
): React.ReactNode {
  if (!onOpenUnit) {
    return enableGlossary ? renderWithGlossary(text, keyPrefix, glossaryTerms, seenTerms) : text;
  }

  const parts: React.ReactNode[] = [];
  const regex = /\b((?:1[0-1]|[1-9])\.[1-3])\b/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let idx = 0;

  while ((match = regex.exec(text)) !== null) {
    const uid = match[1];
    const start = match.index;
    const end = regex.lastIndex;

    const beforeChar = start > 0 ? text[start - 1] : '';
    const afterChar = end < text.length ? text[end] : '';
    const isEmbedded = /\d/.test(beforeChar) || /\d/.test(afterChar);

    if (isEmbedded || !VALID_UNITS.has(uid) || uid === currentUnitId) {
      continue;
    }

    if (start > lastIndex) {
      const chunk = text.slice(lastIndex, start);
      parts.push(
        enableGlossary
          ? renderWithGlossary(chunk, `${keyPrefix}-c-${idx}`, glossaryTerms, seenTerms)
          : chunk
      );
    }
    parts.push(
      <button
        key={`${keyPrefix}-u-${idx++}`}
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onOpenUnit(uid);
        }}
        className="inline-flex items-center rounded px-1 py-0 text-[0.88em] font-semibold font-mono-code transition-colors cursor-pointer"
        style={{
          color: 'var(--accent)',
          backgroundColor: 'var(--accent-soft)',
        }}
        title={`Ünite ${uid} sayfasına git`}
      >
        {uid}
      </button>
    );
    lastIndex = end;
  }

  if (lastIndex === 0) {
    return enableGlossary ? renderWithGlossary(text, keyPrefix, glossaryTerms, seenTerms) : text;
  }
  if (lastIndex < text.length) {
    const tail = text.slice(lastIndex);
    parts.push(
      enableGlossary
        ? renderWithGlossary(tail, `${keyPrefix}-tail`, glossaryTerms, seenTerms)
        : tail
    );
  }
  return parts;
}

type RichTextProps = {
  runs: InlineRun[];
  onOpenUnit?: (unitId: string) => void;
  currentUnitId?: string;
  linkUnits?: boolean;
  glossaryTerms?: GlossaryTerm[];
  seenTerms?: Set<string>;
};

export const RichText: React.FC<RichTextProps> = ({
  runs,
  onOpenUnit,
  currentUnitId,
  linkUnits = false,
  glossaryTerms,
  seenTerms,
}) => {
  return (
    <>
      {runs.map((run, idx) => {
        if (run.type === 'math') {
          if (run.display) {
            return (
              <span
                key={`m-${idx}`}
                className="block my-3.5 overflow-x-auto text-center py-3 px-4 rounded-xl border"
                style={{
                  backgroundColor: 'var(--bg-soft)',
                  borderColor: 'var(--border)',
                }}
                dangerouslySetInnerHTML={{ __html: renderMathHtml(run.latex, true) }}
              />
            );
          }
          return (
            <span
              key={`m-${idx}`}
              className="inline-math mx-[1px]"
              dangerouslySetInnerHTML={{ __html: renderMathHtml(run.latex, false) }}
            />
          );
        }

        const allowGlossary = Boolean(glossaryTerms && glossaryTerms.length > 0 && !run.bold);
        const content = renderTextWithLinksAndGlossary(
          run.text,
          `t-${idx}`,
          linkUnits ? onOpenUnit : undefined,
          currentUnitId,
          glossaryTerms,
          seenTerms,
          allowGlossary
        );

        if (run.bold && run.italic) {
          return (
            <strong key={`t-${idx}`} className="font-semibold italic" style={{ color: 'var(--ink)' }}>
              {content}
            </strong>
          );
        }
        if (run.bold) {
          return (
            <strong key={`t-${idx}`} className="font-semibold" style={{ color: 'var(--ink)' }}>
              {content}
            </strong>
          );
        }
        if (run.italic) {
          return (
            <em key={`t-${idx}`} className="italic">
              {content}
            </em>
          );
        }
        return <React.Fragment key={`t-${idx}`}>{content}</React.Fragment>;
      })}
    </>
  );
};
