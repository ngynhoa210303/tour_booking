import { randomBytes } from 'crypto';

/** Sinh dữ liệu test unique, dễ truy vết (prefix + timestamp + random) */
export const uniqueSuffix = () => `${Date.now()}${Math.floor(Math.random() * 90 + 10)}`;

export const randomString = (length = 6) => randomBytes(length).toString('hex').slice(0, length).toUpperCase();

export const genCode = (prefix = 'AUTO') => `${prefix}_${uniqueSuffix()}`;

export const genName = (prefix = 'Autotest') => `${prefix} ${randomString(6)}`;
