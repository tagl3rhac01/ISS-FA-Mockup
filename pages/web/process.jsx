import { useState } from 'react';
import { webLayout } from '@/components/web/Layout';
import { useApi } from '@/lib/web/client';
import { Card, PageHead, StatusPill, Loading, ErrorState } from '@/components/web/ui';
import { IconTransfer, IconTag, IconAlert, IconDownload, IconInfo } from '@/components/web/Icons';
import { csvEscape } from '@/lib/format';

const BTN =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-[11px] text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
const BTN_PRIMARY = `${BTN} border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;
const BTN_SECONDARY = `${BTN} w-full border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--page-bg)]`;
const BTN_OVERRIDE = `${BTN} w-full border-[var(--danger)] bg-[var(--surface)] text-[var(--danger)] hover:bg-[var(--danger-soft)]`;

const TABLE = 'w-full border-collapse [&_tbody_tr:last-child_td]:border-b-0';
const TH_LIGHT =
  'bg-[var(--surface-sunken)] text-[var(--text)] border-b border-[var(--border)] text-[13px] font-semibold text-left px-4 py-4 whitespace-nowrap';
const TD = 'px-4 py-4 text-sm border-b border-[var(--border)] align-middle';
const CHECKBOX = 'w-[17px] h-[17px] cursor-pointer m-0 accent-[var(--navy)]';
const CHIP_INFO =
  'inline-block px-[9px] py-1 rounded-[6px] bg-[var(--info-soft)] text-[var(--info-fg)] text-[11px] font-bold tracking-[0.04em] font-mono';

const TEMPLATE_ICON = { transfer: IconTransfer, tag: IconTag, alert: IconAlert };

function TemplateCard({ template, onDownload }) {
  const Icon = TEMPLATE_ICON[template.icon];
  const isOverride = template.tone === 'override';

  return (
    <article
      className={`bg-[var(--surface)] border border-[var(--border)] border-l-4 rounded-[10px] p-6 shadow-[0_1px_2px_rgba(16,16,40,0.04)] flex flex-col gap-3 ${
        isOverride ? 'border-l-[var(--danger)]' : 'border-l-[var(--navy)]'
      }`}
    >
      <div className="flex items-center justify-between">
        <span className={isOverride ? 'text-[var(--danger)]' : 'text-[var(--navy)]'}>
          <Icon size={22} />
        </span>
        <span
          className={`text-[10px] font-bold tracking-[0.08em] px-[11px] py-[5px] rounded-full ${
            isOverride ? 'bg-[var(--danger-soft)] text-[var(--danger-fg)]' : 'bg-[var(--navy)] text-white'
          }`}
        >
          {template.badge}
        </span>
      </div>
      <div>
        <h3 className="text-[18px] font-bold tracking-[-0.01em]">{template.title}</h3>
        <span
          className={`inline-block mt-2 px-[9px] py-[3px] rounded-[6px] font-mono text-xs font-semibold ${
            isOverride ? 'bg-[var(--danger-soft)] text-[var(--danger-fg)]' : 'bg-[var(--info-soft)] text-[var(--info-fg)]'
          }`}
        >
          {template.group}
        </span>
      </div>
      <p className="text-sm text-[var(--text-muted)] leading-[1.55] flex-1">{template.description}</p>
      <button className={isOverride ? BTN_OVERRIDE : BTN_SECONDARY} onClick={() => onDownload(template)}>
        <IconDownload size={17} />
        Download CSV
      </button>
    </article>
  );
}

function ProcessRequest() {
  const { data, error, loading } = useApi('/requests/process-queue');
  const [checked, setChecked] = useState(null);
  const [downloaded, setDownloaded] = useState(null);

  if (loading) return <Loading label="Loading queue…" />;
  if (error) return <ErrorState error={error} />;

  const { items, templates } = data;
  // Every row starts checked, matching the mockup's auto-checked queue.
  const selection = checked ?? items.map((i) => i.id);
  const allChecked = selection.length === items.length;

  const toggleAll = () => setChecked(allChecked ? [] : items.map((i) => i.id));
  const toggleOne = (id) =>
    setChecked(selection.includes(id) ? selection.filter((x) => x !== id) : [...selection, id]);

  // Real client-side CSV export of the currently-selected queue rows. RFC-4180
  // escaping via csvEscape so "Sell-Off, Public Auction" cannot shift columns.
  const download = (template) => {
    const rows = items.filter((i) => selection.includes(i.id));
    const header = ['Request No.', 'Type / Reason', 'Fixed Asset No.', 'FA Prefix', 'Company Group'];
    const csv = [
      header.map(csvEscape).join(','),
      ...rows.map((r) => [r.id, r.reason, r.assetNo, r.prefix, r.group].map(csvEscape).join(',')),
    ].join('\r\n');

    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = `${template.id}-export.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    // Defer revoke so the download has grabbed the blob (immediate revoke can abort
    // the download in some browsers).
    setTimeout(() => URL.revokeObjectURL(url), 0);
    setDownloaded(template.title);
  };

  return (
    <>
      <PageHead
        title="Approved Requests"
        badge={<StatusPill tone="info">Pending Process</StatusPill>}
        subtitle="Validated asset lifecycle changes awaiting final bulk execution."
      >
        <button className={BTN_PRIMARY} disabled={selection.length === 0}>
          Execute Batch{selection.length > 0 && ` (${selection.length})`}
        </button>
      </PageHead>

      <Card className="overflow-hidden">
        <div className="flex items-center justify-between bg-[var(--navy)] text-white px-6 py-4">
          <h2 className="text-[15px] font-semibold tracking-[0.08em] uppercase">Asset Validation Queue</h2>
          <span className="text-[11px] font-semibold tracking-[0.06em] px-3 py-1.5 rounded-[6px] bg-white/[0.14] text-white/75">
            AUTO-CHECKED
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className={TABLE}>
            <thead>
              <tr>
                <th className={`${TH_LIGHT} w-[56px]`}>
                  <input
                    type="checkbox"
                    className={CHECKBOX}
                    checked={allChecked}
                    onChange={toggleAll}
                    aria-label="Select all queued requests"
                  />
                </th>
                <th className={TH_LIGHT}>Request No.</th>
                <th className={TH_LIGHT}>Type / Reason</th>
                <th className={TH_LIGHT}>Fixed Asset No.</th>
                <th className={TH_LIGHT}>FA Prefix</th>
                <th className={TH_LIGHT}>Company Group</th>
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i.id} className="hover:bg-[var(--surface-sunken)]">
                  <td className={TD}>
                    <input
                      type="checkbox"
                      className={CHECKBOX}
                      checked={selection.includes(i.id)}
                      onChange={() => toggleOne(i.id)}
                      aria-label={`Select ${i.id}`}
                    />
                  </td>
                  <td className={`${TD} font-mono text-[13px] text-[var(--text-muted)]`}>{i.id}</td>
                  <td className={TD}>{i.reason}</td>
                  <td className={`${TD} font-mono text-[13px]`}>{i.assetNo}</td>
                  <td className={TD}>{i.prefix}</td>
                  <td className={TD}>
                    <span className={CHIP_INFO}>{i.group}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <div className="flex items-center gap-6 mt-8 mb-4 max-[1280px]:flex-col max-[1280px]:items-start">
        <h2 className="text-[18px] font-bold tracking-[-0.01em]">Grouped output templates</h2>
        <div className="flex flex-1 items-center gap-3 px-4 py-3 rounded-[10px] text-[13px] leading-[1.55] bg-[#f0f5ff] text-[var(--text)]">
          <IconInfo size={17} className="shrink-0 text-[var(--info)]" />
          <span>
            Export rules are applied based on Base-Rules engine and specific Company Group associations.
          </span>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6 max-[1280px]:grid-cols-1">
        {templates.map((t) => (
          <TemplateCard key={t.id} template={t} onDownload={download} />
        ))}
      </div>

      {downloaded && (
        <p className="text-center text-xs text-[var(--text-faint)] px-6 pb-4 mt-4">
          Downloaded “{downloaded}” with {selection.length} row(s).
        </p>
      )}
    </>
  );
}

ProcessRequest.getLayout = webLayout;
export default ProcessRequest;
