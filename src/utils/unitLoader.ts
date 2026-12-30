import type { UnitData } from '../types/content';

const unitModules = import.meta.glob<{ default: UnitData }>('../data/units/*.json');
const unitCache = new Map<string, UnitData>();

export async function loadUnit(unitId: string): Promise<UnitData> {
  const cached = unitCache.get(unitId);
  if (cached) return cached;

  const slug = unitId.replace('.', '-');
  const key = `../data/units/unit-${slug}.json`;
  const loader = unitModules[key];
  if (!loader) {
    throw new Error(`Ünite verisi bulunamadı: ${unitId}`);
  }
  const mod = await loader();
  const data = mod.default;
  unitCache.set(unitId, data);
  return data;
}
