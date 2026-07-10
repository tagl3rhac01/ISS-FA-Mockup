import { assets } from '@/lib/web/data';

export default function handler(req, res) {
  const { customer = '', description = '', serial = '', page = '1', pageSize = '6' } = req.query;

  const match = (haystack, needle) =>
    !needle || String(haystack).toLowerCase().includes(String(needle).toLowerCase());

  const filtered = assets.filter(
    (a) => match(a.customer, customer) && match(a.description, description) && match(a.serial, serial),
  );

  const total = filtered.length;
  const size = Math.max(1, Number(pageSize) || 6);
  const pageCount = Math.max(1, Math.ceil(total / size));
  // Clamp rather than trust the client: an out-of-range page returns the last
  // page of data instead of an empty table under a pager that promises rows.
  const current = Math.min(pageCount, Math.max(1, Number(page) || 1));
  const start = (current - 1) * size;
  const rows = filtered.slice(start, start + size);

  res.status(200).json({
    rows,
    page: current,
    pageSize: size,
    pageCount,
    total,
    showing: rows.length,
    from: rows.length ? start + 1 : 0,
    to: start + rows.length,
  });
}
