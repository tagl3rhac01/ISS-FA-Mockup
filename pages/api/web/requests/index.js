import { requests } from '@/lib/web/data';
import { submitted } from '@/lib/web/store';

export default function handler(req, res) {
  if (req.method === 'GET') {
    const { requestNo = '', type = '', status = '', page = '1', pageSize = '4' } = req.query;

    const all = [...submitted, ...requests];
    const filtered = all.filter(
      (r) =>
        (!requestNo || r.id.toLowerCase().includes(String(requestNo).toLowerCase())) &&
        (!type || type === 'All Types' || r.type === type) &&
        (!status || status === 'All Statuses' || r.status === status),
    );

    // Counts the seed rows plus anything submitted this session, so the footer
    // never disagrees with what is actually reachable through the pager.
    const total = filtered.length;
    const size = Math.max(1, Number(pageSize) || 4);
    const pageCount = Math.max(1, Math.ceil(total / size));
    const current = Math.min(pageCount, Math.max(1, Number(page) || 1));
    const start = (current - 1) * size;
    const rows = filtered.slice(start, start + size);

    return res.status(200).json({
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

  if (req.method === 'POST') {
    const body = req.body ?? {};
    const { requestType, fixedAssetNo, description, remark, effectiveDate, job } = body;

    if (!requestType || !fixedAssetNo) {
      return res.status(400).json({ error: 'requestType and fixedAssetNo are required' });
    }

    const created = {
      id: `REQ-2024-${String(900 + submitted.length + 1)}`,
      type: requestType,
      assetNo: fixedAssetNo,
      description: description || 'No description provided',
      status: 'Pending Approval',
      approver: 'Jonathan Wright',
      approverInitials: 'JW',
      remark: remark || null,
      effectiveDate: effectiveDate || null,
      job: job || null,
    };

    submitted.unshift(created);
    return res.status(201).json(created);
  }

  res.setHeader('Allow', 'GET, POST');
  return res.status(405).json({ error: 'Method not allowed' });
}
