import { assets } from '@/lib/mobile/data';

export default function handler(req, res) {
  const asset = assets.find((a) => a.id === req.query.id);
  if (!asset) return res.status(404).json({ error: 'Asset not found' });
  res.status(200).json({ asset });
}
