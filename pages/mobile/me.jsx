import Icon from '@/components/mobile/Icon';
import {
  Body,
  BottomNav,
  Loading,
  Screen,
  TopBar,
  mobileLayout,
} from '@/components/mobile/Shell';
import { api, useApi } from '@/lib/mobile/client';

export default function Me() {
  const { data, loading } = useApi(api.home);

  if (loading || !data) {
    return (
      <Screen>
        <TopBar title="Me" />
        <Loading />
        <BottomNav />
      </Screen>
    );
  }

  const { user, counters, cycle } = data;

  return (
    <Screen>
      <TopBar eyebrow="Asset Portal" title="Me" />

      <Body>
        <div className="p-4 flex flex-col gap-4">
          <section className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px] flex flex-col items-center gap-1 px-4 py-6">
            <div className="w-[72px] h-[72px] rounded-full bg-[var(--navy)] text-white grid place-items-center text-2xl font-bold mb-2">
              {user.initials}
            </div>
            <h1 className="text-lg font-bold leading-6 tracking-[-0.01em] m-0">{user.name}</h1>
            <div className="text-xs leading-4 text-[var(--muted)]">{user.role}</div>
          </section>

          <section className="grid grid-cols-2 gap-3">
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px] p-3.5 flex flex-col gap-2.5 text-left">
              <span className="w-9 h-9 rounded-[6px] bg-[var(--navy-tint)] text-[var(--navy)] grid place-items-center">
                <Icon name="pending_actions" size={20} />
              </span>
              <span className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--muted)]">
                Assigned
              </span>
              <span className="text-[28px] font-bold leading-none tracking-[-0.02em]">
                {counters.toVerify}
              </span>
            </div>
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px] p-3.5 flex flex-col gap-2.5 text-left">
              <span className="w-9 h-9 rounded-[6px] bg-[var(--navy-tint)] text-[var(--navy)] grid place-items-center">
                <Icon name="check_circle" size={20} />
              </span>
              <span className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--muted)]">
                Verified
              </span>
              <span className="text-[28px] font-bold leading-none tracking-[-0.02em]">
                {cycle.verified}
              </span>
            </div>
          </section>

          <section className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px]">
            <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase px-4 py-3 border-b border-[var(--border)] bg-[var(--surface-alt)] rounded-t-[10px] text-[var(--muted)]">
              Session
            </div>
            <div className="flex flex-col">
              <div className="px-4 py-3 border-b border-[var(--border)] last:border-b-0">
                <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--faint)]">
                  Cycle
                </div>
                <div className="text-sm leading-5 mt-[3px]">{cycle.title}</div>
              </div>
              <div className="px-4 py-3 border-b border-[var(--border)] last:border-b-0">
                <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--faint)]">
                  Closes
                </div>
                <div className="text-sm leading-5 mt-[3px]">
                  {cycle.closes.replace('Closes ', '')}
                </div>
              </div>
            </div>
          </section>

          <button
            type="button"
            className="w-full flex items-center justify-between px-4 py-3.5 text-sm font-medium text-[var(--ink)] bg-[var(--surface)] border border-[var(--border)] rounded-[10px] transition-colors hover:bg-[var(--surface-alt)]"
          >
            <span className="inline-flex items-center gap-2.5">
              <Icon name="logout" size={20} />
              Sign out
            </span>
            <Icon name="chevron_right" size={20} className="text-[var(--faint)]" />
          </button>
        </div>
      </Body>

      <BottomNav />
    </Screen>
  );
}

Me.getLayout = mobileLayout;
