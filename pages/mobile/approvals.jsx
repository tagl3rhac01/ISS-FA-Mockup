import { useMemo, useState } from 'react';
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

function TransferCard({ item, onDecide, decision }) {
  return (
    <article className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px]">
      <div className="flex items-start justify-between gap-2 px-4 pt-3.5">
        <span className="font-mono text-[11px] text-[var(--faint)]">{item.id}</span>
        <div className="flex gap-1.5 shrink-0">
          <span className="inline-flex items-center h-6 px-3 rounded-full text-[11px] font-bold tracking-[0.04em] uppercase whitespace-nowrap bg-[var(--navy-tint)] text-[var(--navy)]">
            {item.type}
          </span>
        </div>
      </div>

      <h3 className="text-base font-bold tracking-[-0.01em] px-4 pt-2">{item.title}</h3>

      <div className="grid grid-cols-2 gap-3 mx-4 mt-3.5 p-3 rounded-[10px] bg-[var(--surface-alt)] border border-[var(--border)]">
        <div>
          <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--faint)]">
            To branch
          </div>
          <div className="font-mono text-[13px] mt-0.5 text-[var(--ink)]">{item.toBranch}</div>
        </div>
        <div>
          <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--faint)]">
            Net book value
          </div>
          <div className="font-mono text-[13px] mt-0.5 text-[var(--ink)]">
            {item.netBookValue}
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2.5 mx-4 mt-3.5 pt-3.5 border-t border-[var(--border)]">
        <span className="w-9 h-9 rounded-full grid place-items-center text-xs font-bold bg-[var(--navy-tint)] text-[var(--navy)] shrink-0">
          {item.requester.initials}
        </span>
        <div>
          <div className="text-sm leading-5 font-semibold">{item.requester.name}</div>
          <div className="text-xs leading-4 text-[var(--muted)]">{item.requester.role}</div>
        </div>
      </div>

      {decision ? (
        <div className="flex gap-3 px-4 py-3.5">
          <div
            className={`inline-flex items-center px-3 rounded-full text-[11px] font-bold tracking-[0.04em] uppercase whitespace-nowrap ${
              decision === 'approve'
                ? 'bg-[var(--green-bg)] text-[var(--green-fg)]'
                : 'bg-[var(--red-bg)] text-[var(--red-fg)]'
            }`}
            style={{ height: 32 }}
          >
            {decision === 'approve' ? 'Approved' : 'Rejected'}
          </div>
        </div>
      ) : (
        <div className="flex gap-3 px-4 py-3.5">
          <button
            type="button"
            className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[6px] text-sm font-semibold bg-[var(--surface)] text-[var(--red-fg)] border border-[#f3c9c5] transition-colors hover:bg-[var(--red-bg)]"
            onClick={() => onDecide(item.id, 'reject')}
          >
            Reject
          </button>
          <button
            type="button"
            className="flex-1 inline-flex items-center justify-center gap-2 h-11 px-4 rounded-[6px] text-sm font-semibold bg-[var(--navy)] text-white transition-colors hover:bg-[var(--navy-700)]"
            onClick={() => onDecide(item.id, 'approve')}
          >
            Approve
          </button>
        </div>
      )}
    </article>
  );
}

function DisposalCard({ item }) {
  const { policyWarning: w } = item;
  return (
    <article className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px]">
      <div className="flex items-start justify-between gap-2 px-4 pt-3.5">
        <span className="font-mono text-[11px] text-[var(--faint)]">{item.id}</span>
        <div className="flex gap-1.5 shrink-0">
          {item.flag && (
            <span className="inline-flex items-center h-6 px-3 rounded-full text-[11px] font-bold tracking-[0.04em] uppercase whitespace-nowrap bg-[var(--red-bg)] text-[var(--red-fg)]">
              {item.flag}
            </span>
          )}
          <span className="inline-flex items-center h-6 px-3 rounded-full text-[11px] font-bold tracking-[0.04em] uppercase whitespace-nowrap bg-[var(--surface-alt)] text-[var(--muted)] shadow-[inset_0_0_0_1px_var(--border)]">
            {item.type}
          </span>
        </div>
      </div>

      <h3 className="text-base font-bold tracking-[-0.01em] px-4 pt-2">{item.title}</h3>
      <p className="text-xs leading-4 px-4 pt-1.5 m-0 text-[var(--muted)]">{item.description}</p>

      <div className="flex gap-2 mx-4 mt-3.5 p-3 rounded-[10px] bg-[var(--amber-bg)] border border-[#f4ddb8] text-[#6b4100]">
        <span className="text-[var(--amber-fg)] shrink-0">
          <Icon name="info" size={18} />
        </span>
        <p className="text-xs leading-4 m-0">
          <strong className="text-[#5a3600]">Policy Warning:</strong> {w.lead}{' '}
          <strong>{w.routes[0]}</strong> then <strong>{w.routes[1]}</strong> {w.tail}
        </p>
      </div>

      <div className="flex items-center justify-between gap-3 px-4 py-3 mt-3.5 border-t border-[var(--border)]">
        <div className="flex items-center gap-4 text-[11px] leading-none text-[var(--faint)]">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Icon name="history" size={14} />
            {item.submitted}
          </span>
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
            <Icon name="attach_file" size={14} />
            {item.docs}
          </span>
        </div>
        <button
          type="button"
          className="shrink-0 inline-flex items-center gap-1 text-[13px] font-semibold text-[var(--navy)] whitespace-nowrap transition-opacity hover:opacity-70"
        >
          View Details
          <Icon name="arrow_forward" size={15} />
        </button>
      </div>
    </article>
  );
}

export default function Approvals() {
  const { data, loading } = useApi(api.approvals);
  const [tab, setTab] = useState('All Items');
  const [decisions, setDecisions] = useState({});

  const items = useMemo(() => {
    if (!data) return [];
    if (tab === 'Transfers') return data.items.filter((i) => i.type === 'TRANSFER');
    if (tab === 'Disposals') return data.items.filter((i) => i.type === 'DISPOSAL');
    return data.items;
  }, [data, tab]);

  async function decide(id, decision) {
    setDecisions((d) => ({ ...d, [id]: decision }));
    try {
      await api.decide(id, decision);
    } catch {
      setDecisions((d) => {
        const next = { ...d };
        delete next[id];
        return next;
      });
    }
  }

  if (loading || !data) {
    return (
      <Screen>
        <TopBar eyebrow="Approvals Inbox" title="Asset Verification" />
        <Loading />
        <BottomNav />
      </Screen>
    );
  }

  return (
    <Screen>
      <TopBar
        eyebrow="Approvals Inbox"
        title="Asset Verification"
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
          <header className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-3">
              <h1 className="text-2xl font-bold leading-8 tracking-[-0.02em] m-0">Approvals</h1>
              <span className="inline-flex items-center h-6 px-3 rounded-full text-[11px] font-bold tracking-[0.04em] uppercase whitespace-nowrap bg-[var(--navy)] text-white">
                {data.pendingCount} pending
              </span>
            </div>
            <p className="text-xs leading-4 m-0 text-[var(--muted)]">
              Awaiting your action. These items require immediate review.
            </p>
          </header>

          <div className="flex gap-2">
            {data.tabs.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTab(t)}
                className={`flex-1 h-[34px] rounded-[6px] border text-[11px] font-bold tracking-[0.05em] uppercase transition-all ${
                  tab === t
                    ? 'bg-[var(--navy)] border-[var(--navy)] text-white'
                    : 'bg-[var(--surface)] border-[var(--border)] text-[var(--muted)]'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          {items.map((item) =>
            item.type === 'TRANSFER' ? (
              <TransferCard
                key={item.id}
                item={item}
                onDecide={decide}
                decision={decisions[item.id]}
              />
            ) : (
              <DisposalCard key={item.id} item={item} />
            ),
          )}

          <div className="flex flex-col items-center gap-2.5 pt-5 pb-2 text-[var(--faint)]">
            <div className="spin w-[22px] h-[22px] rounded-full border-2 border-[var(--border-strong)] border-t-[var(--navy)]" />
            <span className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase">
              Loading more pending actions
            </span>
          </div>
        </div>
      </Body>

      <BottomNav />
    </Screen>
  );
}

Approvals.getLayout = mobileLayout;
