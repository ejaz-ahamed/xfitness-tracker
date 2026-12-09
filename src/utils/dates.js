// Date helpers. Records store dates as "YYYY-MM-DD" strings (the value of
// <input type="date">), so all comparisons are done on calendar days, not times.

const pad = (n) => String(n).padStart(2, "0");

export const toDateKey = (d) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

// Parse "YYYY-MM-DD" as a local calendar day (new Date("YYYY-MM-DD") would be UTC).
export const parseDateKey = (key) => {
  const [y, m, d] = String(key).split("-").map(Number);
  if (!y || !m || !d) return null;
  return new Date(y, m - 1, d);
};

// The last 7 calendar days, oldest first, ending today.
// "Today" is the later of the local date and the UTC date, so a record dated
// with either convention still counts as today's.
export const getLast7DayKeys = (now = new Date()) => {
  const localToday = toDateKey(now);
  const utcToday = now.toISOString().split("T")[0];
  const end = parseDateKey(utcToday > localToday ? utcToday : localToday);
  const keys = [];
  for (let i = 6; i >= 0; i -= 1) {
    const d = new Date(end);
    d.setDate(end.getDate() - i);
    keys.push(toDateKey(d));
  }
  return keys;
};
