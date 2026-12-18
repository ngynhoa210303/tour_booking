import { Locator } from '@playwright/test';

/**
 * Chờ locator nào hiển thị TRƯỚC trong danh sách.
 * Trả về [index, locator]; index = -1 nếu tất cả timeout.
 * VD: phân nhánh khi submit có thể ra toast thành công HOẶC lỗi validate.
 */
export async function waitForLocator(locators: Locator[], timeout = 30_000): Promise<[number, Locator]> {
  return Promise.race(
    locators.map(async (locator, index): Promise<[number, Locator]> => {
      const ok = await locator.waitFor({ state: 'visible', timeout }).then(() => true).catch(() => false);
      return [ok ? index : -1, locator];
    })
  );
}

/** Lấy biến môi trường bắt buộc, báo lỗi rõ ràng nếu thiếu */
export function requireEnv(key: string): string {
  const v = process.env[key];
  if (!v) throw new Error(`Thiếu biến môi trường "${key}" (kiểm tra file .env)`);
  return v;
}
