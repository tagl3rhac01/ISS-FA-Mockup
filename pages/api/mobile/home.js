import { user, cycle, counters, assets } from '@/lib/mobile/data';

export default function handler(req, res) {
  res.status(200).json({
    user,
    cycle,
    counters,
    continueVerifying: assets.map((a) => ({
      id: a.id,
      name: a.name,
      status: a.status,
      customer: a.customer,
    })),
  });
}
