import React, { useMemo } from 'react';
import katex from 'katex';

type Segment = { type: 'text'; value: string } | { type: 'math'; value: string };

function parseInlineMath(input: string): Segment[] {
  const segments: Segment[] = [];
  let i = 0;
  let buf = '';

  while (i < input.length) {
    if (input[i] === '$') {
      const close = input.indexOf('$', i + 1);
      if (close > i + 1) {
        if (buf) {
          segments.push({ type: 'text', value: buf });
          buf = '';
        }
        segments.push({ type: 'math', value: input.slice(i + 1, close) });
        i = close + 1;
        continue;
      }
    }
    buf += input[i];
    i += 1;
  }

  if (buf) segments.push({ type: 'text', value: buf });
  return segments;
}

export const MathText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const segments = useMemo(() => parseInlineMath(text), [text]);

  return (
    <span className={className}>
      {segments.map((seg, idx) => {
        if (seg.type === 'text') {
          return <React.Fragment key={idx}>{seg.value}</React.Fragment>;
        }
        let html = seg.value;
        try {
          html = katex.renderToString(seg.value, {
            throwOnError: false,
            strict: false,
            displayMode: false,
          });
        } catch {
          html = seg.value;
        }
        return (
          <span
            key={idx}
            className="inline-block align-baseline"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      })}
    </span>
  );
};
