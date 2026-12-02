/**
 * Returns the price-list "effective" calendar day in Europe/Zagreb.
 * Rolls over at 06:00 so the page appears freshly updated each morning.
 */
export function getPricelistEffectiveDate(now = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Zagreb",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    hour12: false,
  }).formatToParts(now);

  const get = (type) => parts.find((part) => part.type === type)?.value;
  let year = Number(get("year"));
  let month = Number(get("month"));
  let day = Number(get("day"));
  const hour = Number(get("hour"));

  if (hour < 6) {
    const previous = new Date(Date.UTC(year, month - 1, day));
    previous.setUTCDate(previous.getUTCDate() - 1);
    year = previous.getUTCFullYear();
    month = previous.getUTCMonth() + 1;
    day = previous.getUTCDate();
  }

  return { year, month, day };
}

/** Formats a date as Croatian-style "2. 12. 2026." */
export function formatCroatianDate({ year, month, day }) {
  return `${day}. ${month}. ${year}.`;
}

export function getPricelistEffectiveDateLabel(now = new Date()) {
  return `${formatCroatianDate(getPricelistEffectiveDate(now))} 6:00`;
}
