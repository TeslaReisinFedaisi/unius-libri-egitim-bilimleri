import React from 'react';
import type { LessonBlock } from '../types/content';
import { trFold } from '../utils/turkish';
import { renderGroupAVisual } from './visuals/VisualsGroupA';
import { renderGroupBVisual } from './visuals/VisualsGroupB';
import { renderGroupCVisual } from './visuals/VisualsGroupC';
import { renderGroupDVisual } from './visuals/VisualsGroupD';

/**
 * Each entry maps a v2.0 unitId (1.1–11.2) to Turkish-folded substring matchers
 * targeting the exact H2/H3 heading whose section completes teaching the model
 * synthesized by that unit's visual.
 */
const VISUAL_ANCHOR_RULES: Record<string, string[][]> = {
  '1.1': [['egitim ve sistem yaklasimi']],
  '1.2': [['posner', 'bes program turu']],
  '2.1': [['bes egitim felsefesi akiminin karsilastirmasi']],
  '2.2': [['tarihsel temel iii', 'cumhuriyet kirilmalari']],
  '3.1': [['kavramsal beceriler cercevesi']],
  '3.2': [['erdem', 'deger', 'eylem cercevesi']],
  '3.3': [['farklilastirma', 'zenginlestirme ve destekleme']],
  '4.1': [['orgut ve yonetim kuramlari', 'liderlik modelleri']],
  '4.2': [['teknoloji entegrasyonu modelleri', 'tpack']],
  '4.3': [['mayer', '12 coklu ortam tasarim ilkesi']],
  '5.1': [['ogrenme-ogretme kuramlari karsilastirma tablosu']],
  '5.2': [['9 ogretim durumu', 'icsel zihinsel']],
  '6.1': [['doyle', 'alti yapisal ozelligi']],
  '6.2': [['sinifta zaman yonetimi ve sure turleri']],
  '7.1': [['bilissel gelisim', 'piaget', 'vygotsky', 'bruner']],
  '7.2': [['kisilik gelisimi', 'freud', 'erikson']],
  '8.1': [['pekistirme tarifeleri', 'ferster']],
  '8.2': [['bilgiyi isleme', 'bilissel yuk', 'gudulenme']],
  '9.1': [['dogrudan ve dolayli pdr hizmetleri']],
  '9.2': [['kapsayici egitim', 'bep', 'bilsem']],
  '10.1': [['dort olcek duzeyi', 'stevens']],
  '10.2': [['normal dagilim ve standart puanlar']],
  '11.1': [['bilissel alan', 'yenilenmis bloom']],
  '11.2': [['program tasarim boyutlari', 'alt modelleri']],
};

function endOfSection(blocks: LessonBlock[], headingIdx: number): number {
  const heading = blocks[headingIdx];
  if (!heading || heading.type !== 'heading') return headingIdx;
  const targetLevel = heading.level;
  let j = headingIdx + 1;
  while (j < blocks.length) {
    const b = blocks[j];
    if (b.type === 'heading' && b.level <= targetLevel) break;
    j += 1;
  }
  return Math.max(headingIdx, j - 1);
}

/**
 * Returns the block index inside `lesson.blocks` after which `<UnitVisualCompanion />`
 * should be rendered so every visual appears right after the section explaining its model
 * (never above the opening overview or directly under a bare heading).
 */
export function getVisualAnchorBlockIndex(unitId: string, blocks: LessonBlock[]): number {
  if (blocks.length === 0) return -1;

  const rules = VISUAL_ANCHOR_RULES[unitId];
  if (rules) {
    for (const terms of rules) {
      const idx = blocks.findIndex((b) => {
        if (b.type !== 'heading') return false;
        const folded = trFold(b.text);
        return terms.every((t) => folded.includes(t));
      });
      if (idx >= 0) {
        const endIdx = endOfSection(blocks, idx);
        if (endIdx > idx) return endIdx;
      }
    }
  }

  // Safe fallback: end of the 2nd H2 section
  const h2Indices = blocks
    .map((b, i) => (b.type === 'heading' && b.level === 2 ? i : -1))
    .filter((i) => i >= 0);

  if (h2Indices.length >= 2) {
    return endOfSection(blocks, h2Indices[1]);
  }
  if (h2Indices.length === 1) {
    return endOfSection(blocks, h2Indices[0]);
  }
  return blocks.length - 1;
}

export const UnitVisualCompanion: React.FC<{ unitId: string }> = ({ unitId }) => {
  const visual =
    renderGroupAVisual(unitId) ??
    renderGroupBVisual(unitId) ??
    renderGroupCVisual(unitId) ??
    renderGroupDVisual(unitId);

  if (!visual) return null;
  return <>{visual}</>;
};
