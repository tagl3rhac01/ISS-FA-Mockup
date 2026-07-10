import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { webLayout } from '@/components/web/Layout';
import { useApi } from '@/lib/web/client';
import { Card, PageHead, Pager, Loading, ErrorState } from '@/components/web/ui';
import { IconTransfer, IconPlus, IconFilter } from '@/components/web/Icons';

const PAGE_SIZE = 6;
const EMPTY = { customer: '', description: '', serial: '' };

const money = (n) =>
  n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const BTN_BASE =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-[11px] text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
const BTN_PRIMARY = `${BTN_BASE} border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;
const BTN_SECONDARY = `${BTN_BASE} border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--page-bg)]`;
const BTN_GHOST = `${BTN_BASE} border-transparent bg-transparent text-[var(--text-muted)] hover:bg-[var(--page-bg)] hover:text-[var(--text)]`;

const INPUT =
  'w-full px-3 py-[11px] border border-[var(--border-strong)] rounded-[6px] bg-[var(--surface)] text-[var(--text)] text-sm outline-none transition-[border-color,box-shadow] placeholder:text-[var(--text-faint)] focus:border-[var(--navy)] focus:shadow-[0_0_0_3px_var(--navy-100)]';
const FIELD_WRAP = 'flex-1 basis-[200px] min-w-0 flex flex-col gap-[7px]';
const FIELD_LABEL = 'text-[13px] font-medium text-[var(--text-muted)]';
const CHECKBOX = 'w-[17px] h-[17px] cursor-pointer m-0 accent-[var(--navy)]';

const TABLE = 'w-full border-collapse [&_tbody_tr:last-child_td]:border-b-0';
const TH =
  'bg-[var(--navy)] text-white text-[11px] font-semibold tracking-[0.06em] uppercase text-left px-4 py-4 whitespace-nowrap first:rounded-tl-[10px] last:rounded-tr-[10px]';
const TD = 'px-4 py-4 text-sm border-b border-[var(--border)] align-middle';
const TABLE_FOOT =
  'flex items-center justify-between gap-4 px-6 py-4 border-t border-[var(--border)] bg-[var(--surface-sunken)] rounded-b-[10px] text-[13px] text-[var(--text-muted)]';
const EMPTY_ROW = 'p-12 text-center text-[var(--text-faint)] text-sm';

function MasterList() {
  const router = useRouter();
  const [draft, setDraft] = useState(EMPTY);
  const [applied, setApplied] = useState(EMPTY);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState([]);

  const { data, error, loading, refreshing } = useApi('/assets', { ...applied, page, pageSize: PAGE_SIZE });

  const set = (k) => (e) => setDraft((d) => ({ ...d, [k]: e.target.value }));

  const apply = () => {
    setApplied(draft);
    setPage(1);
  };
  const clear = () => {
    setDraft(EMPTY);
    setApplied(EMPTY);
    setPage(1);
  };

  const rows = data?.rows ?? [];

  // Selection is scoped to the visible page. Carrying it across pages made the
  // header checkbox read "all selected" while no row on screen was checked, and
  // made Transfer count rows the user could not see.
  useEffect(() => {
    setSelected([]);
  }, [page, applied]);

  // Compare identity, not counts: six selected ids from another page are not
  // the same as the six rows in front of you.
  const allChecked = rows.length > 0 && rows.every((r) => selected.includes(r.id));

  const toggleAll = () => setSelected(allChecked ? [] : rows.map((r) => r.id));
  const toggleOne = (id) =>
    setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <>
      <PageHead
        title="Master FA List"
        badge={
          <span className="inline-flex items-center gap-2 px-[11px] py-[5px] rounded-full text-xs font-semibold whitespace-nowrap bg-[var(--info-soft)] text-[var(--info-fg)]">
            <IconFilter size={13} />
            Pre-filtered to assets you own
          </span>
        }
        subtitle="Manage and monitor fixed assets assigned to your cost center. Perform bulk actions like transfers or disposal requests."
      >
        <button className={BTN_SECONDARY} disabled={selected.length === 0}>
          <IconTransfer size={17} />
          Transfer{selected.length > 0 && ` (${selected.length})`}
        </button>
        <button className={BTN_PRIMARY} onClick={() => router.push('/web/requests/new')}>
          <IconPlus size={17} />
          New Request
        </button>
      </PageHead>

      <Card>
        <div className="flex items-end gap-4 flex-wrap p-6">
          <label className={FIELD_WRAP}>
            <span className={FIELD_LABEL}>Customer name</span>
            <input className={INPUT} placeholder="e.g. Acme Corp" value={draft.customer} onChange={set('customer')} />
          </label>
          <label className={FIELD_WRAP}>
            <span className={FIELD_LABEL}>Description</span>
            <input className={INPUT} placeholder="Search by asset name..." value={draft.description} onChange={set('description')} />
          </label>
          <label className={FIELD_WRAP}>
            <span className={FIELD_LABEL}>Serial no.</span>
            <input className={`${INPUT} font-mono`} placeholder="SN-XXXXX" value={draft.serial} onChange={set('serial')} />
          </label>
          <div className="flex gap-2 flex-none">
            <button className={BTN_SECONDARY} onClick={apply}>Apply Filters</button>
            <button className={BTN_GHOST} onClick={clear}>Clear</button>
          </div>
        </div>
      </Card>

      <Card className="mt-6">
        {loading && <Loading label="Loading assets…" />}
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
                    <th className={`${TH} w-[52px]`}>
                      <input
                        type="checkbox"
                        className={CHECKBOX}
                        checked={allChecked}
                        onChange={toggleAll}
                        aria-label="Select all assets on this page"
                      />
                    </th>
                    <th className={TH}>Fixed asset no.</th>
                    <th className={TH}>Description</th>
                    <th className={TH}>Serial no.</th>
                    <th className={TH}>Job/Task no.</th>
                    <th className={TH}>Customer</th>
                    <th className={`${TH} text-right`}>NBV</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((a) => {
                    const isSel = selected.includes(a.id);
                    return (
                      <tr
                        key={a.id}
                        className={
                          isSel
                            ? 'bg-[#f2f6ff] shadow-[inset_3px_0_0_var(--navy)]'
                            : 'hover:bg-[var(--surface-sunken)]'
                        }
                      >
                        <td className={TD}>
                          <input
                            type="checkbox"
                            className={CHECKBOX}
                            checked={isSel}
                            onChange={() => toggleOne(a.id)}
                            aria-label={`Select ${a.id}`}
                          />
                        </td>
                        <td className={`${TD} font-mono text-[13px]`}>{a.id}</td>
                        <td className={TD}>{a.description}</td>
                        <td className={`${TD} font-mono text-[13px]`}>{a.serial}</td>
                        <td className={TD}>
                          <span className="text-[var(--info-fg)] font-mono text-[13px]">{a.job}</span>
                        </td>
                        <td className={TD}>{a.customer}</td>
                        <td className={`${TD} text-right tabular-nums font-semibold font-mono`}>{money(a.nbv)}</td>
                      </tr>
                    );
                  })}
                  {rows.length === 0 && (
                    <tr>
                      <td colSpan={7} className={EMPTY_ROW}>No assets match those filters.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            <div className={TABLE_FOOT}>
              <span>
                {data.total === 0
                  ? 'No assets to show'
                  : `Showing ${data.from} to ${data.to} of ${data.total} assets`}
              </span>
              <Pager page={page} pageCount={data.pageCount} onChange={setPage} />
            </div>
          </>
        )}
      </Card>
    </>
  );
}

MasterList.getLayout = webLayout;
export default MasterList;
