import { requestTypes, requestStatuses } from '@/lib/web/data';

export default function handler(req, res) {
  res.status(200).json({ types: requestTypes, statuses: requestStatuses });
}
