import { useState } from 'react';
import { useRouter } from 'next/router';
import { webLayout } from '@/components/web/Layout';
import { useApi } from '@/lib/web/client';
import { Breadcrumb, Card, PageHead, Pager, Select, StatusPill, Loading, ErrorState } from '@/components/web/ui';
import { IconPlus, IconMore } from '@/components/web/Icons';

const PAGE_SIZE = 4;
const EMPTY = { requestNo: '', type: 'All Types', status: 'All Statuses' };

const BTN_BASE =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-[11px] text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
const BTN_PRIMARY = `${BTN_BASE} border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;
const BTN_SOFT = `${BTN_BASE} border-transparent bg-[var(--info-soft)] text-[var(--info-fg)] hover:brightness-[0.96]`;
const BTN_GHOST = `${BTN_BASE} border-transparent bg-transparent text-[var(--text-muted)] hover:bg-[var(--page-bg)] hover:text-[var(--text)]`;

const INPUT =
  'w-full px-3 py-[11px] border border-[var(--border-strong)] rounded-[6px] bg-[var(--surface)] text-[var(--text)] text-sm outline-none transition-[border-color,box-shadow] placeholder:text-[var(--text-faint)] focus:border-[var(--navy)] focus:shadow-[0_0_0_3px_var(--navy-100)]';
const FIELD_WRAP = 'flex-1 basis-[200px] min-w-0 flex flex-col gap-[7px]';
const FIELD_LABEL = 'flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-muted)]';

const ICON_BTN =
  'relative grid place-items-center w-9 h-9 rounded-full bg-transparent border-0 text-[var(--text-muted)] transition-colors hover:bg-[var(--page-bg)] hover:text-[var(--text)]';

const TABLE = 'w-full border-collapse [&_tbody_tr:last-child_td]:border-b-0';
const TH =
  'bg-[var(--navy)] text-white text-[11px] font-semibold tracking-[0.06em] uppercase text-left px-4 py-4 whitespace-nowrap first:rounded-tl-[10px] last:rounded-tr-[10px]';
const TD = 'px-4 py-4 text-sm border-b border-[var(--border)] align-middle';
const AVATAR =
  'w-[30px] h-[30px] rounded-full shrink-0 grid place-items-center bg-[var(--info-soft)] text-[var(--info-fg)] text-[11px] font-bold tracking-[0.02em]';
const TABLE_FOOT =
  'flex items-center justify-between gap-4 px-6 py-4 border-t border-[var(--border)] bg-[var(--surface-sunken)] rounded-b-[10px] text-[13px] text-[var(--text-muted)]';
const EMPTY_ROW = 'p-12 text-center text-[var(--text-faint)] text-sm';

function RequestList() {
  const router = useRouter();
  const [draft, setDraft] = useState(EMPTY);
  const [applied, setApplied] = useState(EMPTY);
  const [page, setPage] = useState(1);

  const { data: meta } = useApi('/requests/meta');
  const { data, error, loading, refreshing } = useApi('/requests', { ...applied, page, pageSize: PAGE_SIZE });

  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));
  const apply = () => { setApplied(draft); setPage(1); };
  const clear = () => { setDraft(EMPTY); setApplied(EMPTY); setPage(1); };

  const typeOptions = ['All Types', ...(meta?.types ?? [])];
  const statusOptions = ['All Statuses', ...(meta?.statuses ?? [])];
  const rows = data?.rows ?? [];

  return (
    <>
      <Breadcrumb items={['Operations', 'Requests Register']} />

      <PageHead
        title="Fixed Asset Request List"
        subtitle="Manage and track lifecycle requests for enterprise capital assets."
      >
        <button className={BTN_PRIMARY} onClick={() => router.push('/web/requests/new')}>
          <IconPlus size={17} />
          New Request
        </button>
      </PageHead>

      <Card>
        <div className="flex items-end gap-4 flex-wrap p-6">
          <label className={FIELD_WRAP}>
            <span className={FIELD_LABEL}>
              <span className="text-[var(--text-muted)]">#</span> Request No.
            </span>
            <input className={`${INPUT} font-mono`} placeholder="REQ-0000" value={draft.requestNo} onChange={set('requestNo')} />
          </label>
          <label className={FIELD_WRAP}>
            <span className={FIELD_LABEL}>Type</span>
            <Select options={typeOptions} value={draft.type} onChange={set('type')} />
          </label>
          <label className={FIELD_WRAP}>
            <span className={FIELD_LABEL}>Status</span>
            <Select options={statusOptions} value={draft.status} onChange={set('status')} />
          </label>
          <div className="flex gap-2 flex-none">
            <button className={BTN_SOFT} onClick={apply}>Apply Filters</button>
            <button className={BTN_GHOST} onClick={clear}>Clear</button>
          </div>
        </div>
      </Card>

      <Card className="mt-6">
        {loading && <Loading label="Loading requests…" />}
        {error && <ErrorState error={error} />}

        {data && (
          <>
            <div
              className={`overflow-x-auto transition-opacity ${refreshing ? 'opacity-[0.55] pointer-events-none' : ''}`}
              aria-busy={refreshing}
            >
              <table className={TABLE}>
                <thead>
                  <tr>
                    <th className={TH}>Request no.</th>
                    <th className={TH}>Type</th>
                    <th className={TH}>Fixed asset no.</th>
                    <th className={TH}>Description</th>
                    <th className={TH}>Status</th>
                    <th className={TH}>Current approver</th>
                    <th className={`${TH} w-[70px]`}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.id} className="hover:bg-[var(--surface-sunken)]">
                      <td className={`${TD} font-mono text-[13px] font-semibold`}>{r.id}</td>
                      <td className={TD}>
                        <span className="text-[var(--info-fg)] font-mono text-[13px]">{r.type}</span>
                      </td>
                      <td className={`${TD} font-mono text-[13px]`}>{r.assetNo}</td>
                      <td className={TD}>{r.description}</td>
                      <td className={TD}>
                        <StatusPill status={r.status} />
                      </td>
                      <td className={TD}>
                        {r.system ? (
                          <em className="italic text-[var(--text-muted)]">{r.approver}</em>
                        ) : (
                          <span className="flex items-center gap-3">
                            <span className={AVATAR}>{r.approverInitials}</span>
                            {r.approver}
                          </span>
                        )}
                      </td>
                      <td className={TD}>
                        <button className={ICON_BTN} aria-label={`Actions for ${r.id}`}>
                          <IconMore size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={7} className={EMPTY_ROW}>No requests match those filters.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className={TABLE_FOOT}>
              <span>
                {data.total === 0
                  ? 'No requests to show'
                  : `Showing ${data.from} to ${data.to} of ${data.total} requests`}
              </span>
              <Pager page={page} pageCount={data.pageCount} onChange={setPage} />
            </div>
          </>
        )}
      </Card>
    </>
  );
}

RequestList.getLayout = webLayout;
export default RequestList;
