import { DateTime } from 'luxon';

export function getCurrent(): string {
  const now: DateTime = DateTime.now();
  const zonedDateTime: DateTime = now.setZone('Asia/Jakarta');
  const isoString: string = zonedDateTime.toISO() ?? '';

  return isoString;
}
