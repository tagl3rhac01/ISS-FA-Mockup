import { capture } from '@/lib/mobile/data';

export default function handler(req, res) {
  res.status(200).json({
    capture: {
      assetId: req.query.id,
      maxPhotos: capture.maxPhotos,
      minPhotos: capture.minPhotos,
      gpsLabel: capture.gpsLabel,
      fix: capture.demoFix,
      notice: capture.notice,
    },
  });
}
