import { useRouter } from 'next/router';
import { webLayout } from '@/components/web/Layout';
import { useApi } from '@/lib/web/client';
import {
  Breadcrumb, Card, PageHead, StatusPill, BarList, Donut, Loading, ErrorState,
} from '@/components/web/ui';
import {
  IconDraft, IconPendingApproval, IconProcess, IconProcessed, IconRejected,
  IconMore, IconDownload, IconSparkle, IconUrgent,
} from '@/components/web/Icons';

const STAT_ICON = {
  draft: IconDraft,
  pending_approval: IconPendingApproval,
  pending_process: IconProcess,
  processed: IconProcessed,
  rejected: IconRejected,
};

const DONUT_COLORS = ['var(--navy)', '#3a3a9e', '#d7d7e0'];
const TAG_ICON = { NEW: IconSparkle, Urgent: IconUrgent };

const STAT_ICON_TONE = {
  neutral: 'bg-[var(--page-bg)] text-[var(--navy)]',
  blue: 'bg-[var(--info-soft)] text-[var(--navy)]',
  lavender: 'bg-[#e8e8f5] text-[var(--navy)]',
  danger: 'bg-[var(--danger-soft)] text-[var(--danger)]',
};

const STAT_TAG_TONE = {
  neutral:
    'bg-[var(--page-bg)] text-[var(--text-muted)] border-[var(--border)] group-hover:bg-[#eceaf6] group-hover:text-[var(--navy)] group-hover:border-[#d8d4ea]',
  danger:
    'bg-[var(--danger-soft)] text-[var(--danger-fg)] border-[#f7d7d2] group-hover:bg-[#fbdbd6] group-hover:text-[#8f1d16] group-hover:border-[var(--danger)]',
};

const BTN_BASE =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-[11px] text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
const BTN_PRIMARY = `${BTN_BASE} border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;
const BTN_GHOST = `${BTN_BASE} border-transparent bg-transparent text-[var(--text-muted)] hover:bg-[var(--page-bg)] hover:text-[var(--text)]`;

const ICON_BTN =
  'relative grid place-items-center w-9 h-9 rounded-full bg-transparent border-0 text-[var(--text-muted)] transition-colors hover:bg-[var(--page-bg)] hover:text-[var(--text)]';

const CARD_HEAD = 'flex items-center justify-between gap-4 px-6 pt-6';
const CARD_TITLE = 'text-[18px] font-bold tracking-[-0.01em]';
const TABLE = 'w-full border-collapse [&_tbody_tr:last-child_td]:border-b-0';
const TH =
  'bg-[var(--navy)] text-white text-[11px] font-semibold tracking-[0.06em] uppercase text-left px-4 py-4 whitespace-nowrap first:rounded-tl-[10px] last:rounded-tr-[10px]';
const TD = 'px-4 py-4 text-sm border-b border-[var(--border)] align-middle';
const AVATAR =
  'w-[30px] h-[30px] rounded-full shrink-0 grid place-items-center bg-[var(--info-soft)] text-[var(--info-fg)] text-[11px] font-bold tracking-[0.02em]';

function StatTile({ stat }) {
  const Icon = STAT_ICON[stat.key];
  const TagIcon = TAG_ICON[stat.tag];
  return (
    <div
      className={`group bg-[var(--surface)] border rounded-[10px] pt-4 px-6 pb-6 shadow-[0_1px_2px_rgba(16,16,40,0.04)] transition-[box-shadow,transform] duration-200 hover:shadow-[0_2px_8px_rgba(16,16,40,0.06)] hover:-translate-y-px ${
        stat.tone === 'danger' ? 'border-[#f6d6d2]' : 'border-[var(--border)]'
      }`}
    >
      <div className="flex items-start justify-between mb-6">
        <span
          className={`grid place-items-center w-[46px] h-[46px] rounded-[10px] ${
            STAT_ICON_TONE[stat.iconTone ?? stat.tone] ?? STAT_ICON_TONE.neutral
          }`}
        >
          {Icon && <Icon size={22} />}
        </span>
        {stat.tag && (
          <span
            className={`inline-flex items-center gap-[5px] pl-2 pr-2.5 py-[5px] rounded-full border text-[11px] font-bold tracking-[0.06em] uppercase leading-none transition-colors duration-200 ${
              STAT_TAG_TONE[stat.tone] ?? STAT_TAG_TONE.neutral
            }`}
          >
            {TagIcon && <TagIcon size={14} className="shrink-0" />}
            {stat.tag}
          </span>
        )}
      </div>
      <div className="text-[34px] font-bold leading-none tracking-[-0.02em] font-mono">{stat.value}</div>
      <div className="mt-2 text-xs tracking-[0.08em] uppercase text-[var(--text-muted)] font-medium">
        {stat.label}
      </div>
    </div>
  );
}

function Dashboard() {
  const router = useRouter();
  const { data, error, loading } = useApi('/dashboard');

  if (loading) return <Loading label="Loading dashboard…" />;
  if (error) return <ErrorState error={error} />;

  const { stats, categories, register, recentActivity } = data;
  const segments = register.breakdown.map((b, i) => ({ ...b, color: DONUT_COLORS[i] }));
  const nbv = `${register.currency} ${(register.netBookValue / 1_000_000).toFixed(2)}M`;

  return (
    <>
      <Breadcrumb items={['Corporate', 'Asset Control', 'Dashboard']} />

      <PageHead title="Main Dashboard">
        <button className={BTN_PRIMARY}>
          <IconDownload size={17} />
          Export Report
        </button>
      </PageHead>

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        {stats.map((s) => (
          <StatTile key={s.key} stat={s} />
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.55fr_1fr] gap-6">
        <Card>
          <div className={CARD_HEAD}>
            <h2 className={CARD_TITLE}>Fixed assets by category</h2>
            <button className={ICON_BTN} aria-label="Chart options">
              <IconMore size={18} />
            </button>
          </div>
          <div className="p-6">
            <BarList rows={categories} />
          </div>
        </Card>

        <Card>
          <div className={CARD_HEAD}>
            <h2 className={CARD_TITLE}>Register value</h2>
          </div>
          <div className="p-6 flex items-center gap-8 flex-wrap">
            <Donut segments={segments} centerValue={register.assetCount} centerLabel="ASSETS" />
            <div className="flex-1 min-w-[190px]">
              <div className="text-[13px] text-[var(--text-muted)]">Total Net Book Value</div>
              <div className="text-[32px] font-bold tracking-[-0.02em] mt-0.5 font-mono">{nbv}</div>
              <div className="flex flex-col gap-3 mt-6">
                {segments.map((s) => (
                  <div className="flex items-center gap-2 text-sm" key={s.label}>
                    <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: s.color }} />
                    <span>{s.label}</span>
                    <span className="ml-auto text-[var(--text-muted)] tabular-nums">{s.pct}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <div className={CARD_HEAD}>
          <h2 className={CARD_TITLE}>Recent activity</h2>
          <button className={BTN_GHOST} onClick={() => router.push('/web/requests')}>
            View all records
          </button>
        </div>
        <div className="px-6 pt-6 pb-0">
          <div className="overflow-x-auto">
            <table className={TABLE}>
              <thead>
                <tr>
                  <th className={TH}>Request No.</th>
                  <th className={TH}>Type</th>
                  <th className={TH}>Asset</th>
                  <th className={TH}>Status</th>
                  <th className={TH}>Current approver</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((r) => (
                  <tr key={r.id} className="hover:bg-[var(--surface-sunken)]">
                    <td className={`${TD} font-mono text-[13px] font-semibold`}>{r.id}</td>
                    <td className={TD}>{r.type}</td>
                    <td className={TD}>{r.asset}</td>
                    <td className={TD}>
                      <StatusPill status={r.status} />
                    </td>
                    <td className={TD}>
                      <span className="flex items-center gap-3">
                        <span className={AVATAR}>{r.initials}</span>
                        {r.owner}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>
    </>
  );
}

Dashboard.getLayout = webLayout;
export default Dashboard;
