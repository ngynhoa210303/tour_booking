/**
 * So sánh dữ liệu Web vs Excel theo khóa (thường là Mã).
 * Trả về 4 nhóm: matched | mismatched | missingOnWeb | extraOnWeb
 */
export interface CompareResult<T> {
  matched: T[];
  mismatched: { expected: T; actual: T; diffs: string[] }[];
  missingOnWeb: T[];
  extraOnWeb: T[];
}

const normalize = (v: unknown) => String(v ?? '').trim().replace(/\s+/g, ' ').toLowerCase();

export function compareByKey<T extends Record<string, any>>(
  expected: T[],
  actual: T[],
  key: keyof T,
  fields: (keyof T)[]
): CompareResult<T> {
  const actualMap = new Map(actual.map((a) => [normalize(a[key]), a]));
  const expectedKeys = new Set(expected.map((e) => normalize(e[key])));
  const res: CompareResult<T> = { matched: [], mismatched: [], missingOnWeb: [], extraOnWeb: [] };

  for (const exp of expected) {
    const act = actualMap.get(normalize(exp[key]));
    if (!act) {
      res.missingOnWeb.push(exp);
      continue;
    }
    const diffs = fields
      .filter((f) => normalize(exp[f]) !== normalize(act[f]))
      .map((f) => `${String(f)}: Web="${act[f]}" | Excel="${exp[f]}"`);
    diffs.length ? res.mismatched.push({ expected: exp, actual: act, diffs }) : res.matched.push(exp);
  }
  res.extraOnWeb = actual.filter((a) => !expectedKeys.has(normalize(a[key])));
  return res;
}

/** In bảng tổng kết đối soát ra console */
export function printCompareReport<T extends Record<string, any>>(title: string, r: CompareResult<T>, key: keyof T) {
  const line = '='.repeat(80);
  const total = r.matched.length + r.mismatched.length + r.missingOnWeb.length;
  console.log(`\n${line}\n${title}\n${line}`);
  console.log(`Tổng bản ghi Excel        : ${total}`);
  console.log(`KHỚP HOÀN TOÀN            : ${r.matched.length} (${total ? ((r.matched.length / total) * 100).toFixed(1) : 0}%)`);
  console.log(`LỆCH THUỘC TÍNH           : ${r.mismatched.length}`);
  console.log(`THIẾU TRÊN WEB            : ${r.missingOnWeb.length}`);
  console.log(`THỪA TRÊN WEB             : ${r.extraOnWeb.length}`);
  r.mismatched.forEach((m, i) => console.log(`  [Lệch ${i + 1}] ${m.expected[key]} -> ${m.diffs.join(' ; ')}`));
  r.missingOnWeb.forEach((m, i) => console.log(`  [Thiếu ${i + 1}] ${m[key]}`));
  r.extraOnWeb.forEach((m, i) => console.log(`  [Thừa ${i + 1}] ${m[key]}`));
  console.log(line);
}
