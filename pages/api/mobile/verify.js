import { user, verifyFilters, verifyList } from '@/lib/mobile/data';

export default function handler(req, res) {
  res.status(200).json({ user, filters: verifyFilters, assets: verifyList });
}
