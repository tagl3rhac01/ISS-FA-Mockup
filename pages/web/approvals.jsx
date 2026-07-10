import { useEffect, useState } from 'react';
import { webLayout } from '@/components/web/Layout';
import { useApi } from '@/lib/web/client';
import { money as fmtMoney } from '@/lib/format';
import { Card, Select, StatusPill, Loading, ErrorState } from '@/components/web/ui';
import { IconInfo, IconX, IconCheck, IconPencil, IconProcessed } from '@/components/web/Icons';

// Approvals shows a leading currency symbol; the numeric formatting is shared.
const money = (n) => `$${fmtMoney(n)}`;

const BTN =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-[11px] text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
const BTN_PRIMARY = `${BTN} w-full border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;
const BTN_DANGER = `${BTN} w-full border-transparent bg-[var(--danger)] text-white hover:brightness-[0.93]`;
const BTN_SOFT = `${BTN} w-full border-transparent bg-[var(--info-soft)] text-[var(--info-fg)] hover:brightness-[0.96]`;
const BTN_BULK = `${BTN} border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;

const TABLE = 'w-full border-collapse [&_tbody_tr:last-child_td]:border-b-0';
const TH =
  'bg-[var(--navy)] text-white text-[11px] font-semibold tracking-[0.06em] uppercase text-left px-4 py-4 whitespace-nowrap first:rounded-tl-[10px] last:rounded-tr-[10px]';
const TD = 'px-4 py-4 text-sm border-b border-[var(--border)] align-middle';
const CHECKBOX = 'w-[17px] h-[17px] cursor-pointer m-0 accent-[var(--navy)]';
const CHIP =
  'inline-block px-[9px] py-1 rounded-[6px] bg-[var(--page-bg)] text-[var(--text-muted)] text-[11px] font-bold tracking-[0.04em]';
const TEXTAREA =
  'w-full px-3 py-[11px] border border-[var(--border-strong)] rounded-[6px] bg-[var(--surface)] text-[var(--text)] text-sm outline-none transition-[border-color,box-shadow] resize-y min-h-[96px] placeholder:text-[var(--text-faint)] focus:border-[var(--navy)] focus:shadow-[0_0_0_3px_var(--navy-100)]';

// Detail rows carry a right-aligned value; `strong` bumps the NBV line.
function DetailRow({ label, value, strong }) {
  return (
    <div className="flex items-center justify-between gap-4 py-3 border-b border-[var(--border)] text-sm last:border-b-0">
      <span className="text-[var(--navy-muted)] font-medium">{label}</span>
      <span className={`text-right ${strong ? 'font-bold text-base' : ''}`}>{value}</span>
    </div>
  );
}

function Approvals() {
  const { data, error, loading } = useApi('/requests/approvals');
  const [activeId, setActiveId] = useState(null);
  const [checked, setChecked] = useState([]);
  const [comments, setComments] = useState('');
  const [jnjt, setJnjt] = useState('');
  const [resolved, setResolved] = useState(null);
  const [validation, setValidation] = useState(null);

  // Resolution, comments and the revised JNJT belong to the selected request.
  // Without this they bleed across rows: approve one, click the next, and the
  // panel still reads APPROVED for a request nobody acted on.
  useEffect(() => {
    setResolved(null);
    setComments('');
    setJnjt('');
    setValidation(null);
  }, [activeId]);

  if (loading) return <Loading label="Loading approvals…" />;
  if (error) return <ErrorState error={error} />;

  const { pending, jnjtOptions } = data;

  if (pending.length === 0) {
    return (
      <Card>
        <div className="flex flex-col items-center text-center gap-3 py-12 px-6">
          <span className="grid place-items-center w-[60px] h-[60px] rounded-full bg-[var(--success-soft)] text-[var(--success-fg)] mb-2">
            <IconProcessed size={30} />
          </span>
          <h2 className="text-[19px] font-bold">Nothing awaiting approval</h2>
          <p className="text-sm text-[var(--text-muted)] max-w-[44ch] leading-[1.55]">
            Every request in your queue has been actioned. New submissions will appear here.
          </p>
        </div>
      </Card>
    );
  }

  const active = pending.find((p) => p.id === activeId) ?? pending[0];
  const allChecked = checked.length === pending.length;

  const toggleAll = () => setChecked(allChecked ? [] : pending.map((p) => p.id));
  const toggleOne = (id) =>
    setChecked((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]));

  const act = (verb) => {
    if (verb === 'Rejected' && !comments.trim()) {
      setValidation('A comment is mandatory when rejecting a request.');
      return;
    }
    setValidation(null);
    setResolved(verb);
  };

  return (
    <div className="grid grid-cols-[1.35fr_1fr] gap-6 items-start max-[1280px]:grid-cols-1">
      {/* ---------------- Left: queue ---------------- */}
      <Card className="flex flex-col">
        <div className="flex items-center justify-between gap-4 px-6 pt-6">
          <h2 className="text-[18px] font-bold tracking-[-0.01em]">
            Pending Approval{' '}
            <span className="text-[var(--text-muted)] text-sm font-medium">· {pending.length} requests</span>
          </h2>
          <button className={BTN_BULK} disabled={checked.length === 0}>
            Bulk Approve{checked.length > 0 && ` (${checked.length})`}
          </button>
        </div>

        <div className="px-6 pb-6 pt-4">
          <div className="overflow-x-auto">
            <table className={TABLE}>
              <thead>
                <tr>
                  <th className={`${TH} w-[52px]`}>
                    <input
                      type="checkbox"
                      className={CHECKBOX}
                      checked={allChecked}
                      onChange={toggleAll}
                      aria-label="Select all requests"
                    />
                  </th>
                  <th className={TH}>Asset details</th>
                  <th className={TH}>Transfer type</th>
                  <th className={TH}>Requested by</th>
                  <th className={`${TH} text-right`}>Value (NBV)</th>
                </tr>
              </thead>
              <tbody>
                {pending.map((p) => (
                  <tr
                    key={p.id}
                    className={`cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--navy)] ${
                      p.id === active.id
                        ? 'bg-[#f2f6ff] shadow-[inset_3px_0_0_var(--navy)]'
                        : 'hover:bg-[var(--surface-sunken)]'
                    }`}
                    onClick={() => setActiveId(p.id)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveId(p.id);
                      }
                    }}
                    tabIndex={0}
                    aria-selected={p.id === active.id}
                    aria-label={`Review ${p.asset}`}
                  >
                    <td className={TD} onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        className={CHECKBOX}
                        checked={checked.includes(p.id)}
                        onChange={() => toggleOne(p.id)}
                        aria-label={`Select ${p.asset}`}
                      />
                    </td>
                    <td className={TD}>
                      <div className="font-semibold">{p.asset}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5 font-mono">SN: {p.serial}</div>
                    </td>
                    <td className={TD}>
                      <span className={CHIP}>{p.transferType}</span>
                    </td>
                    <td className={TD}>
                      <div>{p.requestedBy}</div>
                      <div className="text-xs text-[var(--text-muted)] mt-0.5">{p.requestedByRole}</div>
                    </td>
                    <td className={`${TD} text-right tabular-nums font-semibold font-mono`}>{money(p.nbv)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      {/* ---------------- Right: detail ---------------- */}
      <Card className="flex flex-col">
        <div className="flex items-start justify-between gap-4 px-6 pt-6">
          <div>
            <h2 className="text-[18px] font-bold tracking-[-0.01em]">Transfer Asset Request</h2>
            <p className="text-[13px] text-[var(--text-muted)] mt-[3px]">
              Verify the following asset movement details before final authorization.
            </p>
          </div>
          <StatusPill tone={resolved ? (resolved === 'Rejected' ? 'danger' : 'success') : 'info'}>
            {resolved ? resolved.toUpperCase() : 'PENDING'}
          </StatusPill>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div className="flex flex-col">
            <DetailRow label="Request No." value={<span className="font-mono">{active.id}</span>} />
            <DetailRow label="Fixed Asset" value={active.asset} />
            <DetailRow label="Transfer to JNJT" value={<span className="font-mono">{active.jnjt}</span>} />
            <DetailRow label="Customer" value={active.customer} />
            <DetailRow label="Effective date" value={active.effectiveDate} />
            <DetailRow label="NBV" value={<span className="font-mono">{money(active.nbv)}</span>} strong />
          </div>

          {active.thresholdAlert && (
            <div className="flex gap-3 p-4 rounded-[10px] text-[13px] leading-[1.55] bg-[var(--page-bg)] text-[var(--text)]">
              <IconInfo size={18} className="shrink-0 text-[var(--navy-muted)]" />
              <span>
                <strong className="font-bold">NBV Threshold Alert:</strong> This asset exceeds the standard $10k
                transfer threshold. Inter-departmental approvals must be documented via the comment section
                below for audit compliance.
              </span>
            </div>
          )}

          <label className="flex flex-col gap-[7px] min-w-0">
            <span className="text-[13px] font-medium text-[var(--text-muted)]">Revised Transfer to JNJT</span>
            <Select
              options={jnjtOptions}
              value={jnjt || jnjtOptions[0]}
              onChange={(e) => setJnjt(e.target.value)}
            />
          </label>

          <label className="flex flex-col gap-[7px] min-w-0">
            <span className="flex items-baseline justify-between gap-3">
              <span className="text-[17px] font-semibold text-[var(--text)]">Comments</span>
              <em className="text-xs text-[var(--danger)] italic">*Mandatory on rejection</em>
            </span>
            <textarea
              className={TEXTAREA}
              placeholder="Enter notes or justification..."
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            />
          </label>
        </div>

        <div className="p-6 border-t border-[var(--border)] bg-[var(--surface-sunken)] rounded-b-[10px] flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <button className={BTN_DANGER} onClick={() => act('Rejected')} disabled={Boolean(resolved)}>
              <IconX size={17} />
              REJECT
            </button>
            <button className={BTN_SOFT} onClick={() => act('Revised')} disabled={Boolean(resolved)}>
              <IconPencil size={17} />
              ACCEPT REVISED
            </button>
          </div>
          <button className={BTN_PRIMARY} onClick={() => act('Approved')} disabled={Boolean(resolved)}>
            <IconCheck size={17} />
            APPROVE TRANSFER
          </button>
          {validation && (
            <p className="text-xs text-[var(--danger-fg)] text-center">{validation}</p>
          )}
          {resolved && (
            <p className="text-xs text-[var(--text-faint)] text-center">
              Request {active.id} marked <strong className="font-bold">{resolved}</strong>. Prototype only; not
              persisted.
            </p>
          )}
        </div>
      </Card>
    </div>
  );
}

Approvals.getLayout = webLayout;
export default Approvals;
