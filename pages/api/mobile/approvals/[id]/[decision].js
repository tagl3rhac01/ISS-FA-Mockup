import { decisions } from '@/lib/mobile/store';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const decision = req.query.decision;
  if (!['approve', 'reject'].includes(decision)) {
    return res.status(400).json({ error: 'decision must be approve or reject' });
  }

  decisions.set(req.query.id, decision);
  res.status(200).json({ id: req.query.id, decision });
}
