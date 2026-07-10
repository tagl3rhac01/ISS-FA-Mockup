import { processQueue } from '@/lib/web/data';

export default function handler(req, res) {
  res.status(200).json(processQueue);
}
