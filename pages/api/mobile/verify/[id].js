import { user, capture } from '@/lib/mobile/data';
import { verifications } from '@/lib/mobile/store';
import { isValidFix } from '@/lib/format';

export default function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const id = req.query.id;
  const body = req.body ?? {};

  if (verifications.has(id)) {
    return res.status(409).json({ error: 'Verification already recorded for this asset' });
  }

  if (!Array.isArray(body.photos)) {
    return res.status(400).json({ error: 'photos must be an array' });
  }
  if (body.photos.length < capture.minPhotos) {
    return res.status(400).json({ error: `At least ${capture.minPhotos} photo is required` });
  }
  if (body.photos.length > capture.maxPhotos) {
    return res.status(400).json({ error: `At most ${capture.maxPhotos} photos are allowed` });
  }
  if (!isValidFix(body.gps)) {
    return res
      .status(400)
      .json({ error: 'gps must be {lat, lon} with lat in [-90,90] and lon in [-180,180]' });
  }

  const note = String(body.note || '').slice(0, 2000);

  const record = Object.freeze({
    assetId: id,
    photoCount: body.photos.length,
    note,
    gps: Object.freeze({ lat: body.gps.lat, lon: body.gps.lon }),
    capturedAt: new Date().toISOString(),
    verifiedBy: user.name,
  });

  verifications.set(id, record);
  res.status(201).json({ verification: record });
}
