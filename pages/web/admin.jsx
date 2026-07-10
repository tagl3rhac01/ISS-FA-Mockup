import { webLayout } from '@/components/web/Layout';
import { useApi } from '@/lib/web/client';
import { Card, StatusPill, Loading, ErrorState } from '@/components/web/ui';
import {
  IconLogs, IconDeploy, IconPlus, IconPencil, IconPlusCircle, IconInfo, IconClock,
} from '@/components/web/Icons';

const BTN =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-[11px] text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
const BTN_PRIMARY = `${BTN} border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;
const BTN_SECONDARY = `${BTN} border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--page-bg)]`;
const BTN_SOFT = `${BTN} border-transparent bg-[var(--info-soft)] text-[var(--info-fg)] hover:brightness-[0.96]`;

const TOPBAR_ICON =
  'relative grid place-items-center w-9 h-9 rounded-full bg-transparent border-0 text-[var(--text-muted)] transition-colors hover:bg-[var(--page-bg)] hover:text-[var(--text)]';

const TABLE = 'w-full border-collapse [&_tbody_tr:last-child_td]:border-b-0';
const TH =
  'bg-[var(--navy)] text-white text-[11px] font-semibold tracking-[0.06em] uppercase text-left px-4 py-4 whitespace-nowrap first:rounded-tl-[10px] last:rounded-tr-[10px]';
const TH_LIGHT =
  'bg-[var(--surface-sunken)] text-[var(--text)] border-b border-[var(--border)] text-[13px] font-semibold text-left px-4 py-4 whitespace-nowrap';
const TD = 'px-4 py-4 text-sm border-b border-[var(--border)] align-middle';
const NOT_REQUIRED = 'text-[var(--text-faint)] text-[13px] italic';

function AdminSetup() {
  const { data, error, loading } = useApi('/admin');

  if (loading) return <Loading label="Loading configuration…" />;
  if (error) return <ErrorState error={error} />;

  const { approvalMatrix, verificationCycle, companyGroups, systemHealth, dbSync, version } = data;

  return (
    <>
      <div className="flex items-center gap-2 text-[13px] text-[var(--text-muted)] mb-2">
        <span>Admin</span>
        <span className="text-[var(--text-faint)]">/</span>
        <span className="text-[var(--text)] font-semibold">Setup</span>
      </div>

      <div className="flex items-start justify-between gap-6 mb-6">
        <h1 className="text-[30px] font-bold tracking-[-0.02em]">Configuration Console</h1>
        <div className="flex gap-3 shrink-0">
          <button className={BTN_SECONDARY}>
            <IconLogs size={17} />
            View Logs
          </button>
          <button className={BTN_PRIMARY}>
            <IconDeploy size={17} />
            Deploy Changes
          </button>
        </div>
      </div>

      {/* ---------------- Approval matrix ---------------- */}
      <Card>
        <div className="flex items-center justify-between gap-4 px-6 pt-6">
          <h2 className="text-[18px] font-bold tracking-[-0.01em]">Approval Matrix</h2>
          <button className={BTN_SOFT}>
            <IconPlus size={17} />
            Add rule
          </button>
        </div>
        <div className="px-6 pt-6 pb-0">
          <div className="overflow-x-auto">
            <table className={TABLE}>
              <thead>
                <tr>
                  <th className={TH}>Request Type</th>
                  <th className={TH}>Reason / Description</th>
                  <th className={TH}>Threshold (SGD)</th>
                  <th className={TH}>Tier 1 Approver</th>
                  <th className={TH}>Tier 2 Approver</th>
                  <th className={TH}>Tier 3 Approver</th>
                  <th className={`${TH} w-[70px]`}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {approvalMatrix.map((r) => (
                  <tr key={r.id} className="hover:bg-[var(--surface-sunken)]">
                    <td className={`${TD} font-semibold`}>{r.requestType}</td>
                    <td className={TD}>{r.reason}</td>
                    <td className={`${TD} font-mono text-[13px]`}>{r.threshold}</td>
                    <td className={TD}>{r.tier1}</td>
                    <td className={`${TD} ${r.tier2 ? '' : NOT_REQUIRED}`}>{r.tier2 ?? 'Not required'}</td>
                    <td className={`${TD} ${r.tier3 ? '' : NOT_REQUIRED}`}>{r.tier3 ?? 'Not required'}</td>
                    <td className={TD}>
                      <button className={TOPBAR_ICON} aria-label={`Edit rule ${r.id}`}>
                        <IconPencil size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-[1fr_1.25fr] gap-6 mt-6 items-start max-[1280px]:grid-cols-1">
        {/* ---------------- Verification cycle ---------------- */}
        <Card>
          <div className="flex items-center justify-between gap-4 px-6 pt-6">
            <h2 className="text-[18px] font-bold tracking-[-0.01em]">Verification Cycle</h2>
          </div>
          <div className="p-6 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-4 bg-[var(--surface-sunken)] border border-[var(--border)] rounded-[10px] p-4">
              <div>
                <div className="text-[11px] tracking-[0.08em] text-[var(--text-faint)] font-semibold">
                  CURRENT CYCLE NAME
                </div>
                <div className="text-[18px] font-bold mt-1">{verificationCycle.name}</div>
              </div>
              <span className="inline-flex items-center gap-2 px-[11px] py-[5px] rounded-full text-xs font-semibold whitespace-nowrap bg-[var(--success-soft)] text-[var(--success-fg)]">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: 'var(--success)' }} />
                {verificationCycle.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 max-[860px]:grid-cols-1">
              <div className="border border-[var(--border-strong)] rounded-[10px] px-4 py-3">
                <div className="text-xs text-[var(--text-muted)]">Opens Date</div>
                <div className="text-[17px] font-semibold mt-[3px]">{verificationCycle.opensDate}</div>
              </div>
              <div className="border border-[var(--border-strong)] rounded-[10px] px-4 py-3">
                <div className="text-xs text-[var(--text-muted)]">Closes Date</div>
                <div className="text-[17px] font-semibold mt-[3px]">{verificationCycle.closesDate}</div>
              </div>
            </div>

            <div>
              <div className="h-2 bg-[var(--page-bg)] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{ width: `${verificationCycle.progress}%`, background: 'var(--success)' }}
                />
              </div>
              <div className="flex justify-between mt-2 text-xs text-[var(--text-muted)]">
                <span>Cycle Progress: {verificationCycle.progress}%</span>
                <span>{verificationCycle.daysRemaining} days remaining</span>
              </div>
            </div>

            <button className="inline-flex items-center justify-center gap-2 rounded-[6px] border border-dashed border-[var(--border-strong)] p-4 text-sm font-semibold whitespace-nowrap bg-transparent text-[var(--text-muted)] transition-colors hover:border-[var(--navy)] hover:text-[var(--navy)]">
              <IconClock size={17} />
              Schedule Next Cycle
            </button>
          </div>
        </Card>

        {/* ---------------- Company groups ---------------- */}
        <Card>
          <div className="flex items-center justify-between gap-4 px-6 pt-6">
            <h2 className="text-[18px] font-bold tracking-[-0.01em]">Company Groups (FA Prefix)</h2>
            <button className={TOPBAR_ICON} aria-label="Add company group">
              <IconPlusCircle size={22} />
            </button>
          </div>
          <div className="px-6 pt-4 pb-6 flex flex-col gap-4">
            <div className="overflow-x-auto">
              <table className={TABLE}>
                <thead>
                  <tr>
                    <th className={TH_LIGHT}>Asset Class</th>
                    <th className={TH_LIGHT}>Entity Code</th>
                    <th className={TH_LIGHT}>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {companyGroups.map((g) => (
                    <tr key={g.assetClass} className="hover:bg-[var(--surface-sunken)]">
                      <td className={`${TD} font-mono text-[13px] font-bold`}>{g.assetClass}</td>
                      <td
                        className={`${TD} font-mono text-[13px] ${
                          g.status === 'PENDING' ? 'text-[var(--text-muted)]' : ''
                        }`}
                      >
                        {g.entityCode}
                      </td>
                      <td className={TD}>
                        <StatusPill status={g.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="flex gap-3 p-4 rounded-[10px] text-[13px] leading-[1.55] bg-[#eceafd] text-[var(--text)]">
              <IconInfo size={17} className="shrink-0 text-[var(--navy-muted)]" />
              <span>Prefix mapping ensures correct GL coding during asset acquisition.</span>
            </div>
          </div>
        </Card>
      </div>

      <footer className="flex items-center gap-8 mt-8 pt-4 border-t border-[var(--border)] text-[11px] tracking-[0.08em] text-[var(--text-faint)] font-medium">
        <span>SYSTEM HEALTH: {systemHealth}</span>
        <span>DB SYNC: {dbSync}</span>
        <span className="ml-auto">{version}</span>
      </footer>
    </>
  );
}

AdminSetup.getLayout = webLayout;
export default AdminSetup;
