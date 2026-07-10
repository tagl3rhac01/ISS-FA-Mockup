// Shared formatting + helper logic used by both the Mobile and Web zones.
// Ported from App A (formatFix/formatStamp/isValidFix) and App B (pageWindow/csvEscape).

// Currency-style helper (values already include currency prefix in seed where needed)
export function money(n) {
  return Number(n).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// GPS fix formatting, e.g. "1.3021° N, 103.7681° E"
export function formatFix(fix) {
  if (!fix) return '';
  const ns = fix.lat >= 0 ? 'N' : 'S';
  const ew = fix.lon >= 0 ? 'E' : 'W';
  return `${Math.abs(fix.lat).toFixed(4)}° ${ns}, ${Math.abs(fix.lon).toFixed(4)}° ${ew}`;
}

// Timestamp in Asia/Singapore, e.g. "08 Jul 2026, 09:41 SGT"
export function formatStamp(ts) {
  const d = new Date(ts);
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Singapore', day: '2-digit', month: 'short', year: 'numeric',
    hour: '2-digit', minute: '2-digit', hour12: false,
  }).formatToParts(d).reduce((a, p) => ((a[p.type] = p.value), a), {});
  return `${parts.day} ${parts.month} ${parts.year}, ${parts.hour}:${parts.minute} SGT`;
}

export function isValidFix(gps) {
  return !!gps && Number.isFinite(gps.lat) && Number.isFinite(gps.lon)
    && gps.lat >= -90 && gps.lat <= 90 && gps.lon >= -180 && gps.lon <= 180;
}

// Windowed pager: returns the contiguous run of page numbers the Pager should show,
// following the active page so it stays visible. Ported verbatim from App B's
// components/ui.jsx Pager helper — it returns only the page numbers; the ellipses and
// first/last affordances are rendered by the Pager component itself based on the
// window's first/last values, so they are intentionally NOT embedded in this array.
export function pageWindow(page, pageCount, size = 3) {
  const width = Math.min(size, pageCount);
  const start = Math.min(Math.max(1, page - Math.floor(width / 2)), pageCount - width + 1);
  return Array.from({ length: width }, (_, i) => start + i);
}

// RFC-4180 CSV field escaping (ported from App B's ProcessRequest.jsx escapeCsv).
// Wrap in quotes when the value contains a comma, quote or newline; double any
// embedded quote. Consumers use the column order:
// [Request No., Type / Reason, Fixed Asset No., FA Prefix, Company Group].
export function csvEscape(value) {
  const s = String(value ?? '');
  return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}
