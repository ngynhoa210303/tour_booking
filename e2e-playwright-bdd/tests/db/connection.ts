import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

/** Connection pool MySQL dùng chung cho xác minh dữ liệu DB khi cần */
export const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT || 3306),
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '123456',
  database: process.env.DB_NAME || 'tour_booking',
  waitForConnections: true,
  connectionLimit: 5,
});
