import * as XLSX from 'xlsx';
import * as path from 'path';
import * as fs from 'fs';

/**
 * Map: tên field trong code -> danh sách tên cột có thể gặp trong Excel (VN/EN).
 * VD: { code: ['Mã', 'Mã chức danh', 'code'], name: ['Tên', 'name'] }
 */
export type ColumnMap<T> = { [K in keyof T]?: string[] };

function resolvePath(filePath: string): string {
  const abs = path.isAbsolute(filePath) ? filePath : path.resolve(process.cwd(), filePath);
  if (!fs.existsSync(abs)) throw new Error(`File Excel không tồn tại: ${abs}`);
  return abs;
}

/** Danh sách sheet trong file */
export function getSheetNames(filePath: string): string[] {
  return XLSX.readFile(resolvePath(filePath)).SheetNames;
}

/**
 * Đọc Excel -> mảng object đã chuẩn hóa theo ColumnMap.
 * @param sheetName bỏ trống / 'ALL' = đọc mọi sheet; 'Sheet1,Sheet2' = đọc nhiều sheet
 * @param defaults  giá trị mặc định khi ô trống (VD: { status: 'Hoạt động' })
 * @param requiredKey bỏ qua dòng nếu field này trống (VD: 'code')
 */
export function readExcel<T extends Record<string, any>>(
  filePath: string,
  columnMap: ColumnMap<T>,
  options: { sheetName?: string; defaults?: Partial<T>; requiredKey?: keyof T } = {}
): T[] {
  const workbook = XLSX.readFile(resolvePath(filePath));
  const { sheetName, defaults = {}, requiredKey } = options;

  const sheets =
    !sheetName || ['ALL', 'TẤT CẢ'].includes(sheetName.toUpperCase())
      ? workbook.SheetNames
      : sheetName.split(',').map((s) => s.trim());

  const rows: T[] = [];
  for (const sName of sheets) {
    const ws = workbook.Sheets[sName];
    if (!ws) throw new Error(`Sheet "${sName}" không tồn tại. Có: ${workbook.SheetNames.join(', ')}`);

    for (const raw of XLSX.utils.sheet_to_json<Record<string, any>>(ws, { defval: '' })) {
      const item: Record<string, any> = { sheet: sName };
      for (const key of Object.keys(columnMap)) {
        const aliases = columnMap[key as keyof T] ?? [key];
        const header = aliases.find((a) => raw[a] !== undefined && String(raw[a]).trim() !== '');
        item[key] = header ? String(raw[header]).trim() : (defaults as any)[key] ?? '';
      }
      if (requiredKey && !item[requiredKey as string]) continue;
      rows.push(item as T);
    }
  }
  return rows;
}

/** Ghi mảng object ra file Excel (dùng để export kết quả đối soát) */
export function writeExcel(filePath: string, data: Record<string, any>[], sheetName = 'Sheet1') {
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(data), sheetName);
  fs.mkdirSync(path.dirname(path.resolve(filePath)), { recursive: true });
  XLSX.writeFile(wb, filePath);
}
