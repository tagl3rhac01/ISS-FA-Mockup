import { useState } from 'react';
import { webLayout } from '@/components/web/Layout';
import { useApi } from '@/lib/web/client';
import { Breadcrumb, Card, Select, StatusPill, BarList, Loading, ErrorState } from '@/components/web/ui';
import { IconPlay, IconMore, IconInfo, IconDownload } from '@/components/web/Icons';

const STATUS_COLOR = {
  success: 'var(--success)',
  info: 'var(--info)',
  warn: 'var(--warn)',
  danger: 'var(--danger)',
};
const STATUS_TRACK = {
  success: 'var(--success-soft)',
  info: 'var(--info-soft)',
  warn: 'var(--warn-soft)',
  danger: 'var(--danger-soft)',
};

const BTN =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-[11px] text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
const BTN_PRIMARY = `${BTN} border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;
const BTN_SECONDARY = `${BTN} border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--page-bg)]`;
const DETAILS_BTN =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border border-transparent bg-transparent text-[var(--text-muted)] text-sm font-semibold whitespace-nowrap transition-colors py-1 px-0 hover:bg-[var(--page-bg)] hover:text-[var(--text)]';

const PILL_BASE =
  'inline-flex items-center gap-1.5 px-[11px] py-[5px] rounded-full text-xs font-semibold whitespace-nowrap';
const PILL_TONE = {
  success: 'bg-[var(--success-soft)] text-[var(--success-fg)]',
  info: 'bg-[var(--info-soft)] text-[var(--info-fg)]',
  warn: 'bg-[var(--warn-soft)] text-[var(--warn-fg)]',
  danger: 'bg-[var(--danger-soft)] text-[var(--danger-fg)]',
};

const FIELD_LABEL = 'text-[13px] font-medium text-[var(--text-muted)]';
const INPUT =
  'w-full px-3 py-[11px] border border-[var(--border-strong)] rounded-[6px] bg-[var(--surface)] text-[var(--text)] text-sm outline-none transition-[border-color,box-shadow] placeholder:text-[var(--text-faint)] focus:border-[var(--navy)] focus:shadow-[0_0_0_3px_var(--navy-100)]';

const TABLE = 'w-full border-collapse [&_tbody_tr:last-child_td]:border-b-0';
const TH =
  'bg-[var(--navy)] text-white text-[11px] font-semibold tracking-[0.06em] uppercase text-left px-4 py-4 whitespace-nowrap first:rounded-tl-[10px] last:rounded-tr-[10px]';
const TD = 'px-4 py-4 text-sm border-b border-[var(--border)] align-middle';

function StatusBar({ row, max }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3 text-[15px]">
        <span className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: STATUS_COLOR[row.tone] }} />
          {row.label}
        </span>
        <span className={`${PILL_BASE} ${PILL_TONE[row.tone]}`}>{row.total} Total</span>
      </div>
      <div className="h-[9px] rounded-full overflow-hidden" style={{ background: STATUS_TRACK[row.tone] }}>
        <div
          className="h-full rounded-full transition-[width] duration-500 ease-out"
          style={{ width: `${(row.total / max) * 100}%`, background: STATUS_COLOR[row.tone] }}
        />
      </div>
    </div>
  );
}

function Reports() {
  const { data, error, loading } = useApi('/reports');
  const { data: meta } = useApi('/requests/meta');
  const [filters, setFilters] = useState({ from: '', to: '', type: 'All Types', status: 'Any Status' });
  const [ran, setRan] = useState(false);

  if (loading) return <Loading label="Loading reports…" />;
  if (error) return <ErrorState error={error} />;

  const set = (k) => (e) => setFilters((f) => ({ ...f, [k]: e.target.value }));
  const { verificationByCustomer, requestsByStatus, successRate, activityLog } = data;
  // Guard the empty case: Math.max() of nothing is -Infinity, which would make
  // every bar NaN% wide. The success-rate badge hangs off the Processed row.
  const maxTotal = requestsByStatus.length ? Math.max(...requestsByStatus.map((r) => r.total)) : 1;
  const processedLabel = requestsByStatus.find((r) => r.label === 'Processed')?.label;

  return (
    <>
      <div className="flex items-start justify-between">
        <Breadcrumb items={['Operations', 'Reports']} />
        <button className={`${BTN_PRIMARY} -mt-1.5`}>
          <IconDownload size={17} />
          Export Report
        </button>
      </div>

      <h1 className="text-[30px] font-bold tracking-[-0.02em] mb-6">Operational Insight Dashboard</h1>

      <Card>
        <div className="flex items-end gap-4 flex-wrap p-6">
          <label className="flex flex-col gap-[7px] min-w-0 flex-[0_1_190px]">
            <span className={FIELD_LABEL}>Date From</span>
            <input type="date" className={INPUT} value={filters.from} onChange={set('from')} />
          </label>
          <label className="flex flex-col gap-[7px] min-w-0 flex-[0_1_190px]">
            <span className={FIELD_LABEL}>Date To</span>
            <input type="date" className={INPUT} value={filters.to} onChange={set('to')} />
          </label>
          <label className="flex flex-col gap-[7px] min-w-0 flex-[0_1_210px]">
            <span className={FIELD_LABEL}>Request Type</span>
            <Select options={['All Types', ...(meta?.types ?? [])]} value={filters.type} onChange={set('type')} />
          </label>
          <label className="flex flex-col gap-[7px] min-w-0 flex-[0_1_190px]">
            <span className={FIELD_LABEL}>Status</span>
            <Select options={['Any Status', ...(meta?.statuses ?? [])]} value={filters.status} onChange={set('status')} />
          </label>
          <div className="flex gap-2 flex-none ml-auto">
            <button className={BTN_PRIMARY} onClick={() => setRan(true)}>
              <IconPlay size={16} />
              Run Report
            </button>
          </div>
        </div>
      </Card>

      {ran && (
        <p className="text-center text-xs text-[var(--text-faint)] px-6 pb-4 mt-4">
          Report re-run with the selected filters. Figures below are static in this prototype.
        </p>
      )}

      <div className="grid grid-cols-[1.55fr_1fr] gap-6 mt-6 max-[1280px]:grid-cols-1">
        <Card>
          <div className="flex items-center justify-between gap-4 px-6 pt-6">
            <div>
              <h2 className="text-[18px] font-bold tracking-[-0.01em]">Verification completion by customer</h2>
              <p className="text-[13px] text-[var(--text-muted)] mt-[3px]">
                Quarterly fulfillment percentages per key account
              </p>
            </div>
            <button
              className="relative grid place-items-center w-9 h-9 rounded-full bg-transparent border-0 text-[var(--text-muted)] transition-colors hover:bg-[var(--page-bg)] hover:text-[var(--text)]"
              aria-label="Chart options"
            >
              <IconMore size={18} />
            </button>
          </div>
          <div className="p-6">
            <BarList
              rows={verificationByCustomer.map((r) => ({ label: r.label, value: r.pct }))}
              max={100}
              format={(v) => `${v}%`}
              fill="#a5b4fc"
            />
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between gap-4 px-6 pt-6">
            <h2 className="text-[18px] font-bold tracking-[-0.01em]">Requests by status</h2>
          </div>
          <div className="p-6 flex flex-col gap-4">
            {requestsByStatus.map((row) => (
              <div key={row.label}>
                <StatusBar row={row} max={maxTotal} />
                {processedLabel && row.label === processedLabel && (
                  <span className="inline-flex items-center gap-1.5 px-[11px] py-[5px] rounded-full font-semibold whitespace-nowrap bg-[var(--success-soft)] text-[var(--success-fg)] mt-3 text-[11px] tracking-[0.04em]">
                    SUCCESS RATE: {successRate}%
                  </span>
                )}
              </div>
            ))}

            <div className="flex gap-3 p-4 rounded-[10px] text-[13px] leading-[1.55] border border-dashed border-[var(--border-strong)] bg-transparent mt-4">
              <IconInfo size={18} className="shrink-0" />
              <span>
                Overall system health is within optimal parameters. Pending requests are scheduled for EOD
                processing.
              </span>
            </div>
          </div>
        </Card>
      </div>

      <Card className="mt-6">
        <div className="flex items-center justify-between gap-4 px-6 pt-6">
          <h2 className="text-[18px] font-bold tracking-[-0.01em]">Recent Activity Log</h2>
          <div className="flex items-center gap-2">
            <button className={BTN_SECONDARY}>View All</button>
            <button className={BTN_PRIMARY}>Audit Trail</button>
          </div>
        </div>
        <div className="px-6 pt-6 pb-0">
          <div className="overflow-x-auto">
            <table className={TABLE}>
              <thead>
                <tr>
                  <th className={TH}>Request ID</th>
                  <th className={TH}>Account Name</th>
                  <th className={TH}>Service Type</th>
                  <th className={TH}>Timestamp</th>
                  <th className={TH}>Status</th>
                  <th className={TH}>Action</th>
                </tr>
              </thead>
              <tbody>
                {activityLog.map((r) => (
                  <tr key={r.id} className="hover:bg-[var(--surface-sunken)]">
                    <td className={`${TD} font-mono text-[13px] font-semibold`}>{r.id}</td>
                    <td className={TD}>{r.account}</td>
                    <td className={TD}>{r.service}</td>
                    <td className={`${TD} text-[var(--text-muted)]`}>{r.timestamp}</td>
                    <td className={TD}>
                      <StatusPill status={r.status} />
                    </td>
                    <td className={TD}>
                      <button className={DETAILS_BTN}>Details</button>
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

Reports.getLayout = webLayout;
export default Reports;
