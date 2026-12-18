import { db } from '../connection';

/**
 * Query theo từng module. Luôn dùng tham số $1, $2... (tránh SQL injection).
 * Đổi tên bảng/cột cho khớp DB thật.
 */
export async function isSampleExists(code: string): Promise<boolean> {
  const result = await db.query(
    `SELECT COUNT(*) AS count FROM public.sample_table WHERE code = $1 AND is_deleted = false`,
    [code]
  );
  return Number(result.rows[0].count) > 0;
}

export async function getExistingSampleCodes(codes: string[]): Promise<string[]> {
  if (!codes.length) return [];
  const result = await db.query(
    `SELECT code FROM public.sample_table WHERE code = ANY($1) AND is_deleted = false`,
    [codes]
  );
  return result.rows.map((r) => r.code);
}
