import { approvals, approvalTabs } from '@/lib/mobile/data';

export default function handler(req, res) {
  res.status(200).json({ tabs: approvalTabs, ...approvals });
}
