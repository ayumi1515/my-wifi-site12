import regional from '../data/regional-fiber.json';

export interface RegionalLine {
  name: string;
  url: string;
  note?: string;
  // 公式が市区町村の一覧を出している回線だけ入れる（この一覧にない市区町村では候補に出さない）
  municipalities?: string[];
  municipalitiesCheckedAt?: string;
  // false：一覧の外の市区町村で「〇〇は使えますか？」の質問を出さない（その地域の人が探さない、地元だけの回線）
  askWhenOutside?: boolean;
  // true：公式の提供都道府県の中でも一部の地域だけで、住所ごとに判定が分かれる回線（市区町村ごとの判定は書かない）
  partial?: boolean;
}

const byPref = regional.prefectures as Record<string, RegionalLine[]>;

export const toSlashDate = (d: string) => d.replace(/-/g, '/');

// 市区町村のページで出す地域の光回線。
// shown：候補に出す回線（公式の一覧でこの市区町村が入っているものを先に）
// excluded：公式の一覧にこの市区町村が入っていないため、候補に出さない回線
export function regionalLinesFor(prefCode: string, municipalityName?: string): { shown: RegionalLine[]; excluded: RegionalLine[] } {
  const lines = byPref[prefCode] ?? [];
  if (!municipalityName) return { shown: lines, excluded: [] };
  const listed = lines.filter((l) => l.municipalities?.includes(municipalityName));
  const unlisted = lines.filter((l) => !l.municipalities);
  const excluded = lines.filter((l) => l.municipalities && !l.municipalities.includes(municipalityName));
  return { shown: [...listed, ...unlisted], excluded };
}
