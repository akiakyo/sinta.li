export interface Count {
  name: string;
  clicks: number;
}

const dayKey = (d: Date) => `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;

/** the database keeps utc hours, so everyone can see their own days. oldest first, today last */
export function clicksByDay(hours: Count[], days: number, now = new Date()) {
  const sums = new Map<string, number>();
  for (const { name, clicks } of hours) {
    const key = dayKey(new Date(`${name}:00:00Z`));
    sums.set(key, (sums.get(key) ?? 0) + clicks);
  }
  return Array.from({ length: days }, (_, i) => {
    const date = new Date(now.getFullYear(), now.getMonth(), now.getDate() - (days - 1 - i));
    return { date, clicks: sums.get(dayKey(date)) ?? 0 };
  });
}
