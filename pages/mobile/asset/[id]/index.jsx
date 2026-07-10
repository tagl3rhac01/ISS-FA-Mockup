import { useRouter } from 'next/router';
import Icon from '@/components/mobile/Icon';
import { Body, Loading, Screen, mobileLayout } from '@/components/mobile/Shell';
import { api, useApi } from '@/lib/mobile/client';

const CHIP_TONE = {
  pending: 'bg-[var(--amber-bg)] text-[var(--amber-fg)]',
  delegated: 'bg-[var(--green-bg)] text-[var(--green-fg)]',
  flagged: 'bg-[var(--red-bg)] text-[var(--red-fg)]',
  danger: 'bg-[var(--red-bg)] text-[var(--red-fg)]',
};

function Spec({ label, value, money }) {
  return (
    <div className="px-4 py-3 border-b border-[var(--border)] last:border-b-0">
      <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--faint)]">
        {label}
      </div>
      <div
        className={
          money
            ? 'font-mono text-[15px] font-bold text-[var(--navy)] mt-[3px]'
            : 'text-sm leading-5 mt-[3px]'
        }
      >
        {value}
      </div>
    </div>
  );
}

export default function AssetDetail() {
  const router = useRouter();
  const { id } = router.query;
  const { data, loading, error } = useApi(id ? () => api.asset(id) : null, [id]);

  if (!id || loading) {
    return (
      <Screen>
        <Loading />
      </Screen>
    );
  }

  if (error || !data) {
    return (
      <Screen>
        <div className="p-4 flex flex-col gap-4">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[6px] text-sm font-semibold bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] transition-colors hover:bg-[var(--surface-alt)]"
            onClick={() => router.push('/mobile/verify')}
          >
            <Icon name="arrow_back" size={18} /> Back to list
          </button>
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px] p-4 text-sm leading-5">
            Asset {id} was not found.
          </div>
        </div>
      </Screen>
    );
  }

  const { asset } = data;

  return (
    <Screen>
      <Body>
        {/* Hero: latest verification photo slot, doubles as the capture entry point */}
        <section className="grad-hero relative h-[168px] grid place-items-center text-center px-8 text-white/[0.68]">
          <button
            type="button"
            className="absolute top-3 left-3 z-10 w-9 h-9 rounded-full bg-white/[0.14] text-white grid place-items-center backdrop-blur-[4px] transition-colors hover:bg-white/[0.24]"
            onClick={() => router.back()}
            aria-label="Go back"
          >
            <Icon name="arrow_back" size={20} />
          </button>
          <button
            type="button"
            className="relative flex flex-col items-center gap-1.5 px-5 py-3 rounded-[10px] text-white/[0.68] transition-colors hover:bg-white/[0.07] hover:text-white"
            onClick={() => router.push(`/mobile/asset/${asset.id}/capture`)}
          >
            <Icon name={asset.hasVerificationPhoto ? 'photo_camera' : 'add_a_photo'} size={30} />
            <span className="mt-1 text-sm font-semibold text-white">
              {asset.hasVerificationPhoto
                ? 'Verification photo on record'
                : 'No verification photo on record'}
            </span>
            <span className="text-xs leading-4">
              {asset.hasVerificationPhoto
                ? 'Tap to review or recapture'
                : 'Tap to capture the first one'}
            </span>
          </button>
        </section>

        {/* Identity */}
        <section className="relative -mt-5 mx-4 z-[5] bg-[var(--surface)] border border-[var(--border)] rounded-[10px] p-4">
          <span
            className={`inline-flex items-center h-6 px-3 rounded-full text-[11px] font-bold tracking-[0.04em] uppercase whitespace-nowrap ${
              CHIP_TONE[String(asset.status).toLowerCase()] || ''
            }`}
          >
            {asset.status === 'Pending' ? 'Pending verification' : asset.status}
          </span>
          <div className="font-mono text-[13px] text-[var(--faint)] mt-2.5 mb-0.5">
            {asset.id}
          </div>
          <h1 className="text-2xl font-bold leading-8 tracking-[-0.02em] m-0">{asset.name}</h1>
          <div className="text-xs leading-4 flex flex-wrap gap-y-2 gap-x-4 mt-3 pt-3 border-t border-[var(--border)] text-[var(--muted)]">
            <span className="inline-flex items-center gap-[5px]">
              <Icon name="location_on" size={15} />
              {asset.location}
            </span>
            <span className="inline-flex items-center gap-[5px]">
              <Icon name="calendar_today" size={15} />
              {asset.due}
            </span>
          </div>
        </section>

        <div className="p-4 flex flex-col gap-4">
          {/* Specifications */}
          <section className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px]">
            <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase px-4 py-3 border-b border-[var(--border)] bg-[var(--surface-alt)] rounded-t-[10px] text-[var(--muted)]">
              Asset Specifications
            </div>
            <div className="flex flex-col">
              <Spec label="Serial Number" value={asset.serial} />
              <Spec label="Job / Task" value={asset.jobTask} />
              <Spec label="Task Description" value={asset.taskDescription} />
              <Spec label="Customer" value={asset.customerFull} />
              <Spec label="P&L Owner" value={asset.plOwner} />
              <Spec label="Net Book Value" value={asset.netBookValue} money />
            </div>
          </section>

          <button
            type="button"
            className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[var(--ink)] bg-[var(--surface)] border border-[var(--border)] rounded-[10px] transition-colors hover:bg-[var(--surface-alt)]"
          >
            Verification History
            <Icon name="chevron_right" size={20} className="text-[var(--faint)]" />
          </button>
        </div>
      </Body>

      {/* Sticky actions */}
      <div className="shrink-0 bg-[var(--surface)] border-t border-[var(--border)] px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] flex flex-col gap-1">
        <div className="flex gap-3">
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[6px] text-sm font-semibold bg-[var(--surface)] text-[var(--ink)] border border-[var(--border)] transition-colors hover:bg-[var(--surface-alt)]"
            style={{ flex: 1 }}
          >
            Delegate
          </button>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[6px] text-sm font-semibold bg-[var(--navy)] text-white transition-colors hover:bg-[var(--navy-700)]"
            style={{ flex: 1.6 }}
            onClick={() => router.push(`/mobile/asset/${asset.id}/capture`)}
          >
            <Icon name="photo_camera" size={18} />
            Verify asset
          </button>
        </div>
      </div>
    </Screen>
  );
}

AssetDetail.getLayout = mobileLayout;
