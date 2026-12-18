import { Pool } from 'pg';
import dotenv from 'dotenv';

dotenv.config();

/** Connection pool PostgreSQL dùng chung (chỉ kết nối khi có query đầu tiên) */
export const db = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});
