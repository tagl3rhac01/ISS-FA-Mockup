import { useMemo, useState } from 'react';
import { useRouter } from 'next/router';
import Icon from '@/components/mobile/Icon';
import {
  Avatar,
  Body,
  BottomNav,
  Loading,
  Screen,
  StatusChip,
  TopBar,
  mobileLayout,
} from '@/components/mobile/Shell';
import { api, useApi } from '@/lib/mobile/client';

export default function VerifyList() {
  const router = useRouter();
  const { data, loading } = useApi(api.verify);
  const [active, setActive] = useState('all');
  const [query, setQuery] = useState('');

  const visible = useMemo(() => {
    if (!data) return [];
    return data.assets
      .filter((a) => active === 'all' || String(a.status ?? '').toLowerCase() === active)
      .filter((a) => {
        if (!query.trim()) return true;
        const q = query.toLowerCase();
        return [a.id, a.name, a.serial, a.customer]
          .filter(Boolean)
          .some((v) => String(v).toLowerCase().includes(q));
      });
  }, [data, active, query]);

  if (loading || !data) {
    return (
      <Screen>
        <TopBar title="To verify" />
        <Loading />
        <BottomNav />
      </Screen>
    );
  }

  return (
    <Screen>
      <TopBar
        title="To verify"
        actions={
          <>
            <button
              type="button"
              className="w-9 h-9 rounded-full grid place-items-center transition-colors hover:bg-white/10"
              aria-label="Search"
            >
              <Icon name="search" size={22} />
            </button>
            <Avatar initials={data.user.initials} />
          </>
        }
      />

      <Body>
        <div className="p-4 flex flex-col gap-4">
          <div className="flex items-center gap-2 h-10 px-3 bg-[var(--surface)] border border-[var(--border)] rounded-[6px] text-[var(--faint)] transition-colors focus-within:border-[var(--navy)]">
            <Icon name="search" size={18} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Customer, description, serial..."
              aria-label="Search assets"
              className="flex-1 border-none outline-none text-sm text-[var(--ink)] bg-transparent min-w-0 placeholder:text-[var(--faint)]"
            />
          </div>

          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {data.filters.map((f) => (
              <button
                key={f.key}
                type="button"
                onClick={() => setActive(f.key)}
                className={`h-8 px-3.5 rounded-full border text-[13px] font-semibold whitespace-nowrap transition-all ${
                  active === f.key
                    ? 'bg-[var(--navy)] border-[var(--navy)] text-white'
                    : 'bg-[var(--surface)] border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)]'
                }`}
              >
                {f.count ? `${f.label}: ${f.count}` : f.label}
              </button>
            ))}
          </div>

          {visible.map((asset) => (
            <button
              key={asset.id}
              type="button"
              onClick={() => router.push(`/mobile/asset/${asset.id}`)}
              className="block w-full text-left bg-[var(--surface)] border border-[var(--border)] rounded-[10px] px-4 py-3.5 transition-all hover:border-[var(--border-strong)] hover:shadow-[0_4px_12px_rgba(23,24,28,0.05)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] text-[var(--faint)]">{asset.id}</span>
                <StatusChip status={asset.status} />
              </div>

              <div className="text-[15px] font-semibold mt-1.5 mb-3">{asset.name}</div>

              <div className="grid grid-cols-2 gap-x-3 gap-y-2 pb-3">
                <div>
                  <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--faint)]">
                    Serial
                  </div>
                  <div className="font-mono text-[13px] mt-0.5 text-[var(--ink)]">
                    {asset.serial}
                  </div>
                </div>
                <div>
                  <div className="text-[11px] font-bold leading-4 tracking-[0.05em] uppercase text-[var(--faint)]">
                    JN / JT
                  </div>
                  <div className="font-mono text-[13px] mt-0.5 text-[var(--ink)]">
                    {asset.jobNo}
                  </div>
                </div>
              </div>

              <div className="text-xs leading-4 flex items-center gap-1.5 pt-2.5 border-t border-[var(--border)] text-[var(--muted)]">
                <Icon name="corporate_fare" size={15} />
                {asset.customer}
              </div>
            </button>
          ))}

          {visible.length === 0 && (
            <div className="bg-[var(--surface)] border border-[var(--border)] rounded-[10px] p-4 text-xs leading-4 text-[var(--muted)]">
              No assets match this filter.
            </div>
          )}
        </div>
      </Body>

      <button
        type="button"
        className="absolute right-4 bottom-[84px] w-[52px] h-[52px] rounded-[16px] bg-[var(--navy)] text-white grid place-items-center shadow-[0_8px_24px_rgba(0,0,51,0.14)] transition-transform hover:-translate-y-0.5 z-20"
        aria-label="Scan asset label"
      >
        <Icon name="qr_code_scanner" size={24} />
      </button>

      <BottomNav />
    </Screen>
  );
}

VerifyList.getLayout = mobileLayout;
