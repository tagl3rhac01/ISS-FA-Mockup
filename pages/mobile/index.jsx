import { useRouter } from 'next/router';
import Icon from '@/components/mobile/Icon';
import {
  Body,
  BottomNav,
  Loading,
  Ring,
  Screen,
  StatusChip,
  TopBar,
  mobileLayout,
} from '@/components/mobile/Shell';
import { api, useApi } from '@/lib/mobile/client';

export default function Home() {
  const router = useRouter();
  const { data, loading } = useApi(api.home);

  if (loading || !data) {
    return (
      <Screen>
        <TopBar eyebrow="Asset Portal" title="ISS Fixed Asset" />
        <Loading />
        <BottomNav />
      </Screen>
    );
  }

  const { user, cycle, counters, continueVerifying } = data;

  return (
    <Screen>
      <TopBar
        eyebrow="Asset Portal"
        title={`Hi, ${user.name}`}
        actions={
          <button
            type="button"
            className="w-9 h-9 rounded-full grid place-items-center transition-colors hover:bg-white/10"
            aria-label="Search"
          >
            <Icon name="search" size={22} />
          </button>
        }
      />

      <Body>
        <div className="p-4 flex flex-col gap-4">
          {/* Verification cycle */}
          <section className="grad-cycle relative overflow-hidden text-white rounded-[10px] p-4">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h1 className="text-lg font-bold leading-6 tracking-[-0.01em] m-0">
                  {cycle.title}
                </h1>
                <p className="text-xs leading-4 text-white/[0.68] mt-0.5">
                  {cycle.subtitle}
                </p>
                <span className="inline-flex items-center gap-1.5 mt-3 px-2.5 py-[5px] rounded-full bg-white/10 text-white/90 text-xs font-medium">
                  <Icon name="calendar_today" size={14} />
                  {cycle.closes}
                </span>
              </div>
              <Ring percent={cycle.percent} />
            </div>
            <div className="relative mt-3.5 pt-3 border-t border-white/[0.14] text-white/[0.72] text-[11px] font-bold leading-4 tracking-[0.04em] uppercase">
              <strong className="text-white font-bold">{cycle.verified}</strong> of{' '}
              {cycle.total} verified
            </div>
          </section>

          {/* Counters */}
          <section className="grid grid-cols-2 gap-3">
            <button
              type="button"
              className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px] p-3.5 flex flex-col gap-2.5 text-left transition-colors hover:border-[var(--border-strong)]"
              onClick={() => router.push('/mobile/verify')}
            >
              <span className="w-9 h-9 rounded-[6px] bg-[var(--navy-tint)] text-[var(--navy)] grid place-items-center">
                <Icon name="pending_actions" size={20} />
              </span>
              <span className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--muted)]">
                To verify
              </span>
              <span className="text-[28px] font-bold leading-none tracking-[-0.02em]">
                {counters.toVerify}
              </span>
            </button>
            <button
              type="button"
              className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px] p-3.5 flex flex-col gap-2.5 text-left transition-colors hover:border-[var(--border-strong)]"
              onClick={() => router.push('/mobile/approvals')}
            >
              <span className="w-9 h-9 rounded-[6px] bg-[var(--navy-tint)] text-[var(--navy)] grid place-items-center">
                <Icon name="approval" size={20} />
              </span>
              <span className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--muted)]">
                My approvals
              </span>
              <span className="text-[28px] font-bold leading-none tracking-[-0.02em]">
                {counters.myApprovals}
              </span>
            </button>
          </section>

          {/* Continue verifying */}
          <section className="flex flex-col gap-2.5">
            <div className="flex items-baseline justify-between gap-2">
              <h2 className="text-lg font-bold leading-6 tracking-[-0.01em] m-0">
                Continue verifying
              </h2>
              <button
                type="button"
                className="inline-flex items-center gap-1 text-[var(--navy)] text-xs font-semibold"
                onClick={() => router.push('/mobile/verify')}
              >
                View All
                <Icon name="arrow_forward" size={14} />
              </button>
            </div>

            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px]">
              {continueVerifying.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  className="flex items-center gap-3 px-4 py-3.5 w-full text-left border-b border-[var(--border)] last:border-b-0 transition-colors hover:bg-[var(--surface-alt)]"
                  onClick={() => router.push(`/mobile/asset/${asset.id}`)}
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] text-[var(--faint)]">
                        {asset.id}
                      </span>
                      <StatusChip status={asset.status} />
                    </div>
                    <div className="text-[15px] font-semibold mt-1 whitespace-nowrap overflow-hidden text-ellipsis">
                      {asset.name}
                    </div>
                    <div className="text-xs leading-4 flex items-center gap-[5px] mt-[5px] text-[var(--muted)]">
                      <Icon name="location_on" size={14} />
                      {asset.customer}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* Scan */}
          <section className="grad-scan relative rounded-[10px] overflow-hidden border border-[var(--border)] h-[132px] flex items-end p-3">
            <button
              type="button"
              className="relative w-full h-11 rounded-[6px] bg-[rgba(0,0,51,0.86)] border border-white/[0.16] backdrop-blur-[6px] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors hover:bg-[var(--navy)]"
              onClick={() => router.push('/mobile/verify')}
            >
              <Icon name="qr_code_scanner" size={18} />
              Scan Asset Label
            </button>
          </section>
        </div>
      </Body>

      <BottomNav />
    </Screen>
  );
}

Home.getLayout = mobileLayout;
