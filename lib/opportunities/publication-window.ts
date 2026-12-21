/** Shared defaults for publisher-created opportunities. Dates use Saudi local time. */
export function publicationWindow(days: number | null | undefined, now = new Date()) {
  const effectiveDays = typeof days === "number" && Number.isInteger(days) && days >= 1 && days <= 90 ? days : 30;
  const start = new Date(now.getTime() + 3 * 60 * 60 * 1000);
  const deadline = new Date(start);
  deadline.setUTCDate(deadline.getUTCDate() + effectiveDays);
  return { application_days: effectiveDays, application_start_date: start.toISOString().slice(0, 10), application_deadline: deadline.toISOString().slice(0, 10) };
}
