import type mysql from 'mysql2/promise';
import { db } from '../connection';

export async function getActiveTourCount(): Promise<number> {
  const [rows] = await db.query<mysql.RowDataPacket[]>(
    'SELECT COUNT(*) AS cnt FROM Tour WHERE isActive = 1',
  );
  return Number(rows[0]?.cnt ?? 0);
}

export async function getFirstActiveTourWithSchedule(): Promise<{
  id: number;
  name: string;
  scheduleId: number;
} | null> {
  const [rows] = await db.query<mysql.RowDataPacket[]>(
    `SELECT t.id, t.name, s.id AS scheduleId
     FROM Tour t
     JOIN TourSchedule s ON s.tourId = t.id
     WHERE t.isActive = 1 AND s.status = 'OPEN' AND s.startDate > NOW()
     ORDER BY t.id ASC, s.startDate ASC
     LIMIT 1`,
  );
  if (!rows.length) return null;
  return {
    id: Number(rows[0].id),
    name: String(rows[0].name),
    scheduleId: Number(rows[0].scheduleId),
  };
}

export async function getReviewVisibility(reviewId: number): Promise<boolean | null> {
  const [rows] = await db.query<mysql.RowDataPacket[]>(
    'SELECT isVisible FROM Review WHERE id = ? LIMIT 1',
    [reviewId],
  );
  if (!rows.length) return null;
  return Boolean(rows[0].isVisible);
}
