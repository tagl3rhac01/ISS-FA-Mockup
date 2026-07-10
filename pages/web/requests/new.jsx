import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import { webLayout } from '@/components/web/Layout';
import { useApi, post } from '@/lib/web/client';
import { Card, Field, Select, Loading, ErrorState } from '@/components/web/ui';
import {
  IconNewRequest, IconSitemap, IconClock, IconInfo, IconSend,
  IconCalendar, IconSearch, IconChevronDown, IconTrend,
} from '@/components/web/Icons';

const REQUEST_TYPES = ['Transfer', 'Disposal', 'Acquisition', 'Maintenance'];

const BTN_BASE =
  'inline-flex items-center justify-center gap-2 rounded-[6px] border px-4 py-[11px] text-sm font-semibold whitespace-nowrap transition-colors disabled:opacity-50 disabled:cursor-not-allowed';
const BTN_PRIMARY = `${BTN_BASE} border-transparent bg-[var(--navy)] text-white hover:bg-[var(--navy-hover)]`;
const BTN_SECONDARY = `${BTN_BASE} border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] hover:bg-[var(--page-bg)]`;

const INPUT =
  'w-full px-3 py-[11px] border border-[var(--border-strong)] rounded-[6px] bg-[var(--surface)] text-[var(--text)] text-sm outline-none transition-[border-color,box-shadow] placeholder:text-[var(--text-faint)] focus:border-[var(--navy)] focus:shadow-[0_0_0_3px_var(--navy-100)] read-only:bg-[var(--page-bg)] read-only:text-[var(--text-muted)] read-only:cursor-default';
const TEXTAREA = `${INPUT} resize-y min-h-[96px]`;
const CARD_TITLE = 'text-[18px] font-bold tracking-[-0.01em]';

function ApprovalStep({ step }) {
  const isNow = step.state === 'now';
  return (
    <li className="flex gap-4 relative pb-6 last:pb-0">
      <span
        className={`relative z-[1] shrink-0 w-8 h-8 rounded-full grid place-items-center text-[13px] font-bold border-2 border-[var(--surface)] ${
          isNow ? 'bg-[var(--navy)] text-white' : 'bg-[var(--page-bg)] text-[var(--text-muted)]'
        }`}
      >
        {step.tier}
      </span>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between gap-3">
          <span className={`text-sm font-bold ${isNow ? '' : 'text-[var(--text-muted)]'}`}>{step.title}</span>
          {isNow && (
            <span className="inline-flex items-center rounded-full font-semibold bg-[var(--navy)] text-white text-[10px] tracking-[0.06em] px-[9px] py-[3px]">
              NOW
            </span>
          )}
        </div>
        <div className={`text-base mt-0.5 ${isNow ? '' : 'text-[var(--text-faint)]'}`}>{step.name}</div>
        {isNow ? (
          <div className="flex items-center gap-1.5 mt-2 text-[13px] text-[var(--navy-muted)]">
            <IconClock size={14} />
            {step.note}
          </div>
        ) : (
          <div className="mt-3 p-3 bg-[var(--page-bg)] rounded-[6px] text-xs leading-[1.5] text-[var(--text-faint)]">
            <strong className="font-bold text-[var(--text-muted)]">Conditional:</strong> {step.note}
          </div>
        )}
      </div>
    </li>
  );
}

function NewRequest() {
  const router = useRouter();
  const { data: defaults, error, loading } = useApi('/requests/new/defaults');

  const [form, setForm] = useState({
    requestType: 'Transfer',
    job: '',
    effectiveDate: '',
    remark: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);

  useEffect(() => {
    if (defaults) setForm((f) => ({ ...f, requestType: defaults.requestType }));
  }, [defaults]);

  if (loading) return <Loading label="Loading form…" />;
  if (error) return <ErrorState error={error} />;

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const canSubmit = form.job && form.effectiveDate && !submitting;

  const submit = async () => {
    setSubmitting(true);
    setSubmitError(null);
    try {
      await post('/requests', {
        requestType: form.requestType,
        fixedAssetNo: defaults.fixedAssetNo,
        description: defaults.description,
        job: form.job,
        effectiveDate: form.effectiveDate,
        remark: form.remark,
      });
      router.push('/web/requests');
    } catch (e) {
      setSubmitError(e);
      setSubmitting(false);
    }
  };

  const quotaPct = Math.round((defaults.quotaUsed / defaults.quotaTotal) * 100);

  return (
    <>
      <div className="flex items-center justify-between gap-6 mb-6">
        <div className="flex items-center gap-4">
          <span className="grid place-items-center w-14 h-14 rounded-[10px] bg-[var(--page-bg)] text-[var(--navy)] shrink-0">
            <IconNewRequest size={26} />
          </span>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-[30px] font-bold tracking-[-0.02em]">New Request</h1>
              <span className="inline-flex items-center gap-1.5 px-[11px] py-[5px] rounded-full text-xs font-semibold whitespace-nowrap bg-[var(--info-soft)] text-[var(--info-fg)]">
                Open
              </span>
            </div>
            <p className="text-sm text-[var(--text-muted)] mt-1.5 max-w-[62ch]">
              Initiate a transfer or disposal process for existing enterprise assets.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-[13px] text-[var(--text-muted)]">
          <span>Requests</span>
          <span className="text-[var(--text-faint)]">›</span>
          <span className="text-[var(--text)] font-semibold">New Form</span>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.5fr_1fr] gap-6 items-start">
        {/* ---------------- Left: form ---------------- */}
        <Card>
          <div className="flex items-center justify-between gap-4 bg-[var(--surface-sunken)] border-b border-[var(--border)] rounded-t-[10px] p-6">
            <h2 className={CARD_TITLE}>Request Details</h2>
            <span className="text-[11px] tracking-[0.08em] text-[var(--text-faint)] font-semibold">SECTION 01</span>
          </div>

          <div className="p-6 flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-4 max-[860px]:grid-cols-1">
              <Field label="Request Type" required>
                <Select options={REQUEST_TYPES} value={form.requestType} onChange={set('requestType')} />
              </Field>
              <Field label="Request No.">
                <input className={`${INPUT} font-mono`} value={defaults.requestNo} readOnly />
              </Field>
            </div>

            <div className="grid grid-cols-3 gap-4 max-[860px]:grid-cols-1">
              <Field label="Fixed Asset No.">
                <input className={`${INPUT} font-mono`} value={defaults.fixedAssetNo} readOnly />
              </Field>
              <Field label="Request Date">
                <input className={`${INPUT} font-mono`} value={defaults.requestDate} readOnly />
              </Field>
              <Field label={`NBV (${defaults.currency})`}>
                <input className={`${INPUT} font-mono`} value={`${defaults.currency} ${defaults.nbv.toFixed(2)}`} readOnly />
              </Field>
            </div>

            <Field label="Description">
              <input className={INPUT} value={defaults.description} readOnly />
            </Field>

            <hr className="border-0 border-t border-[var(--border)] my-2" />

            <Field
              label="Transfer to Job No & Job Task No"
              required
              hint="Must match a valid active project code in the ERP system."
            >
              <span className="relative block">
                <IconSearch size={17} className="absolute left-[14px] top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]" />
                <select
                  className="w-full py-[11px] pl-[42px] pr-8 rounded-[6px] border border-[var(--navy)] bg-[var(--surface)] text-[var(--text)] text-sm outline-none appearance-none transition-[border-color,box-shadow] focus:border-[var(--navy)] focus:shadow-[0_0_0_3px_var(--navy-100)]"
                  value={form.job}
                  onChange={set('job')}
                >
                  <option value="">Select Project/Job...</option>
                  {defaults.jobOptions.map((j) => (
                    <option key={j} value={j}>{j}</option>
                  ))}
                </select>
                <IconChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]" />
              </span>
            </Field>

            <Field label="Effective date" required>
              <span className="relative block">
                <input
                  type="date"
                  className={`${INPUT} [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:cursor-pointer`}
                  value={form.effectiveDate}
                  onChange={set('effectiveDate')}
                />
                <IconCalendar size={17} className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]" />
              </span>
            </Field>

            <Field label="Remark (Optional)">
              <textarea
                className={TEXTAREA}
                placeholder="Add any additional context or operational notes..."
                value={form.remark}
                onChange={set('remark')}
              />
            </Field>
          </div>
        </Card>

        {/* ---------------- Right: approval preview ---------------- */}
        <div className="flex flex-col gap-4">
          <Card className="flex flex-col">
            <div className="flex items-center justify-between gap-4 px-6 pt-6">
              <h2 className={`${CARD_TITLE} flex items-center gap-3`}>
                <IconSitemap size={22} />
                Approval Preview
              </h2>
            </div>

            <div className="p-6">
              <ol className="list-none m-0 p-0 relative before:content-[''] before:absolute before:left-[15px] before:top-[14px] before:bottom-[32px] before:w-[1.5px] before:bg-[var(--border-strong)]">
                {defaults.approvalChain.map((step) => (
                  <ApprovalStep key={step.tier} step={step} />
                ))}
              </ol>

              <div className="flex gap-3 p-4 rounded-[10px] text-[13px] leading-[1.55] mt-6 bg-[#f0f5ff] text-[var(--text)]">
                <IconInfo size={18} className="text-[var(--info)] shrink-0" />
                <span>
                  Approval routing is automatically calculated based on the organizational chain
                  matrix and asset valuation thresholds.
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 p-6 border-t border-[var(--border)] bg-[var(--surface-sunken)] rounded-b-[10px]">
              <button className={`${BTN_SECONDARY} w-full`} disabled={submitting}>
                Save as Draft
              </button>
              <button className={`${BTN_PRIMARY} w-full`} onClick={submit} disabled={!canSubmit}>
                {submitting ? 'Submitting…' : 'Submit'}
                {!submitting && <IconSend size={17} />}
              </button>
            </div>

            {!canSubmit && !submitting && (
              <p className="text-xs text-[var(--text-faint)] text-center px-6 pb-4">
                Select a job and effective date to submit.
              </p>
            )}
            {submitError && (
              <p className="text-xs text-[var(--danger-fg)] text-center px-6 pb-4">
                Submit failed. {submitError.message}
              </p>
            )}
          </Card>

          <div className="bg-[var(--navy)] text-white rounded-[10px] p-6">
            <div className="flex items-center justify-between">
              <span className="text-[11px] tracking-[0.1em] uppercase text-[var(--text-on-navy-muted)] font-semibold">
                Monthly Quota
              </span>
              <IconTrend size={20} />
            </div>
            <div className="text-[34px] font-bold mt-3 leading-none">
              {defaults.quotaUsed}
              <span className="text-[13px] font-medium ml-3 text-[var(--text-on-navy-muted)]">
                / {defaults.quotaTotal} Requests Submitted
              </span>
            </div>
            <div className="h-1.5 rounded-full mt-4 bg-white/[0.18] overflow-hidden">
              <div className="h-full rounded-full bg-[#a5b4fc]" style={{ width: `${quotaPct}%` }} />
            </div>
            <p className="text-xs text-[var(--text-on-navy-muted)] mt-3 leading-[1.5]">
              You are within the standard submission limit for this billing period.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}

NewRequest.getLayout = webLayout;
export default NewRequest;
