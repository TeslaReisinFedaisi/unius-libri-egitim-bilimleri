import React from 'react';
import type { LessonBlock } from '../types/content';
import { trFold } from '../utils/turkish';
import { renderGroup12Visual } from './visuals/VisualsGroup12';
import { renderGroup34Visual } from './visuals/VisualsGroup34';
import { renderGroup56Visual } from './visuals/VisualsGroup56';
import { renderGroup78Visual } from './visuals/VisualsGroup78';

/**
 * Each entry maps a unitId to Turkish-folded substring matchers targeting the
 * heading whose section completes teaching the framework shown in that unit's visual.
 * All matchers in a candidate list must match the heading text (case/diacritic insensitive).
 */
const VISUAL_ANCHOR_RULES: Record<string, string[][]> = {
  '1.1': [['bes akimin butuncul karsilastirmasi'], ['bes egitim felsefesi akimi']],
  '1.2': [['catismaci cephe'], ['uclu munazara']],
  '1.3': [['1997 kesintisiz', '2012 kademeli'], ['kirsal aydinlanmadan kademeli sisteme']],
  '2.1': [['yabanci dil ogrenimi', 'evrensel ilkeler'], ['on bes yasindaki deniz']],
  '2.2': [['gestalt kurami'], ['bandura ve gestalt']],
  '2.3': [['bilissel yuk analizi'], ['calisma bellegini yeniden tasarlamak']],
  '3.1': [['wheeler ve hunkins'], ['uc farkli mantikla tasarlamak']],
  '3.2': [['icerik duzenleme yaklasimlari', 'orgutmeli'], ['hedef yazim atolyesi']],
  '4.1': [['arastirma', 'dewey'], ['uc farkli yolculugu']],
  '4.2': [['akvaryum', 'konusma halkasi'], ['ters yuz sinif']],
  '4.3': [['faz 3', 'kalicilik'], ['gagne']],
  '5.1': [['gecerlik', 'kanit turleri'], ['bilimsel kilan nitelikler']],
  '5.2': [['zayif maddeyi yakalamak'], ['standart puanlar ve madde teshisi']],
  '6.1': [['butunsel (sistem) model'], ['sinif yonetimi modelleri']],
  '6.2': [['gerceklik terapisi'], ['glasser'], ['gestalt danisman']],
  '6.3': [['6. adim', 'donem sonu izleme'], ['alti adimli']],
  '7.1': [['ogretimsel mudur'], ['dort liderlik modelinin']],
  '7.2': [['ortak laboratuvar', 'krizi'], ['ikili ilgi kurami']],
  '7.3': [['meb teskilatinin', 'uclu yapisi'], ['meb teskilat yapisi']],
  '8.1': [['picrat ve samr yolculugu'], ['tpack ve assure']],
  '8.2': [['buradalik dengesi'], ['uc buradaligin kesisimi']],
  '8.3': [['karma tasarim'], ['tek problem, uc tasarim']],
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
 * (never above the opening hook/case study or directly under a bare heading).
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

  // Safe fallback: end of the 2nd H2 section (or last block if fewer than 2 H2s)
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
    renderGroup12Visual(unitId) ??
    renderGroup34Visual(unitId) ??
    renderGroup56Visual(unitId) ??
    renderGroup78Visual(unitId);

  if (!visual) return null;
  return <>{visual}</>;
};
