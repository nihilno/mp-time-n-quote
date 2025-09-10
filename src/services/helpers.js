// Returns day of the year (1-365/366)
export function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

// Returns ISO week number (1-52/53)
export function getWeekNumber(date) {
  const d = new Date(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()),
  );
  const dayNum = d.getUTCDay() || 7;
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil(((d - yearStart) / (1000 * 60 * 60 * 24) + 1) / 7);
}

// Returns weekday name
export function getDayOfWeekName(date, locale = "en-US") {
  return new Intl.DateTimeFormat(locale, { weekday: "long" }).format(date);
}

// Returns UTC offset like "UTC+3"
export function getUTCOffset(date) {
  const formatter = new Intl.DateTimeFormat([], {
    timeZoneName: "shortOffset",
  });
  const parts = formatter.formatToParts(date);
  const offsetPart = parts.find((part) => part.type === "timeZoneName");
  return offsetPart?.value || "";
}
