import { IconChevronLeft, IconChevronRight, IconChevronDown } from './Icons';
import { pageWindow } from '@/lib/format';

/* ---------- Status pill ---------- */

const TONE_BY_STATUS = {
  'Pending Approval': 'warn',
  Approval: 'warn',
  Pending: 'info',
  'Pending Process': 'info',
  Processed: 'success',
  Verified: 'success',
  Rejected: 'danger',
  Failed: 'danger',
  Completed: 'success',
  MAPPED: 'info',
  PENDING: 'neutral',
  ACTIVE: 'success',
};

// Soft/fg token pairs, mirroring the original .pill--* rules.
const PILL_TONE = {
  success: 'bg-[var(--success-soft)] text-[var(--success-fg)]',
  info: 'bg-[var(--info-soft)] text-[var(--info-fg)]',
  warn: 'bg-[var(--warn-soft)] text-[var(--warn-fg)]',
  danger: 'bg-[var(--danger-soft)] text-[var(--danger-fg)]',
  neutral: 'bg-[var(--page-bg)] text-[var(--text-muted)]',
  navy: 'bg-[var(--navy)] text-white',
};

export function StatusPill({ status, tone, children }) {
  const resolved = tone ?? TONE_BY_STATUS[status] ?? 'neutral';
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-[11px] py-[5px] rounded-full text-xs font-semibold whitespace-nowrap ${PILL_TONE[resolved] ?? PILL_TONE.neutral}`}
    >
      {children ?? status}
    </span>
  );
}

/* ---------- Breadcrumb ---------- */

export function Breadcrumb({ items }) {
  return (
    <nav
      className="flex items-center gap-2 text-[13px] text-[var(--text-muted)] mb-2"
      aria-label="Breadcrumb"
    >
      {items.map((item, i) => (
        <span key={item} className="flex items-center gap-2">
          {i > 0 && <IconChevronRight size={14} className="text-[var(--text-faint)]" />}
          <span className={i === items.length - 1 ? 'text-[var(--text)] font-semibold' : undefined}>
            {item}
          </span>
        </span>
      ))}
    </nav>
  );
}

/* ---------- Page header ---------- */

export function PageHead({ title, subtitle, badge, children }) {
  return (
    <div className="flex items-start justify-between gap-6 mb-6">
      <div>
        <div className="flex items-center gap-3 flex-wrap">
          <h1 className="text-[30px] font-bold tracking-[-0.02em]">{title}</h1>
          {badge}
        </div>
        {subtitle && (
          <p className="text-sm text-[var(--text-muted)] mt-1.5 max-w-[62ch]">{subtitle}</p>
        )}
      </div>
      {children && <div className="flex gap-3 shrink-0">{children}</div>}
    </div>
  );
}

/* ---------- Card ---------- */

export function Card({ children, className = '', ...rest }) {
  return (
    <section
      className={`rounded-[10px] bg-[var(--surface)] border border-[var(--border)] shadow-[0_1px_2px_rgba(16,16,40,0.04)] ${className}`}
      {...rest}
    >
      {children}
    </section>
  );
}

/* ---------- Form controls ---------- */

export function Field({ label, required, hint, children }) {
  return (
    <label className="flex flex-col gap-[7px] min-w-0">
      {label && (
        <span className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--text-muted)]">
          {label}
          {required && <span className="text-[var(--danger)]">*</span>}
        </span>
      )}
      {children}
      {hint && <span className="text-xs italic text-[var(--text-faint)]">{hint}</span>}
    </label>
  );
}

export function Select({ options, ...rest }) {
  return (
    <span className="relative block">
      <select
        className="w-full appearance-none py-[11px] pl-3 pr-8 rounded-[6px] border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--text)] text-sm outline-none transition-[border-color,box-shadow] focus:border-[var(--navy)] focus:shadow-[0_0_0_3px_var(--navy-100)]"
        {...rest}
      >
        {options.map((o) => {
          const value = typeof o === 'string' ? o : o.value;
          const label = typeof o === 'string' ? o : o.label;
          return (
            <option key={value} value={value}>
              {label}
            </option>
          );
        })}
      </select>
      <IconChevronDown
        size={16}
        className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none text-[var(--text-muted)]"
      />
    </span>
  );
}

/* ---------- Pagination ---------- */

const PAGER_BTN =
  'min-w-[34px] h-[34px] px-2 grid place-items-center border rounded-[6px] text-[13px] font-semibold transition-colors disabled:opacity-40 disabled:cursor-not-allowed';
const PAGER_IDLE =
  'border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] enabled:hover:border-[var(--navy-200)] enabled:hover:text-[var(--text)]';
const PAGER_ACTIVE = 'bg-[var(--navy)] border-[var(--navy)] text-white';

/**
 * `pageWindow` (from lib/format) returns only the contiguous run of page numbers
 * that follows the active page. This component renders the leading `1 …` and
 * trailing `… {pageCount}` affordances plus the prev/next arrows around it.
 */
export function Pager({ page, pageCount, onChange }) {
  const pages = pageWindow(page, pageCount);
  const first = pages[0];
  const last = pages[pages.length - 1];

  return (
    <nav className="flex items-center gap-1" aria-label="Pagination">
      <button
        className={`${PAGER_BTN} ${PAGER_IDLE}`}
        onClick={() => onChange(page - 1)}
        disabled={page <= 1}
        aria-label="Previous page"
      >
        <IconChevronLeft size={16} />
      </button>

      {first > 1 && (
        <span className="px-0.5 text-[var(--text-faint)] select-none" aria-hidden="true">
          …
        </span>
      )}

      {pages.map((p) => (
        <button
          key={p}
          className={`${PAGER_BTN} ${p === page ? PAGER_ACTIVE : PAGER_IDLE}`}
          onClick={() => onChange(p)}
          aria-label={`Page ${p}`}
          aria-current={p === page ? 'page' : undefined}
        >
          {p}
        </button>
      ))}

      {last < pageCount && (
        <span className="px-0.5 text-[var(--text-faint)] select-none" aria-hidden="true">
          …
        </span>
      )}

      <button
        className={`${PAGER_BTN} ${PAGER_IDLE}`}
        onClick={() => onChange(page + 1)}
        disabled={page >= pageCount}
        aria-label="Next page"
      >
        <IconChevronRight size={16} />
      </button>
    </nav>
  );
}

/* ---------- Charts ---------- */

export function BarList({ rows, max, format = (v) => v, fill }) {
  // Math.max() with no arguments is -Infinity, which would make every bar NaN% wide.
  const ceiling = max ?? (rows.length ? Math.max(...rows.map((r) => r.value)) : 1);
  return (
    <div>
      {rows.map((r) => (
        <div className="mb-6 last:mb-0" key={r.label}>
          <div className="flex justify-between items-baseline mb-2 text-sm">
            <span>{r.label}</span>
            <span className="font-semibold tabular-nums">{format(r.value)}</span>
          </div>
          <div className="h-[9px] bg-[var(--page-bg)] rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-[width] duration-500 ease-out"
              style={{
                width: `${(r.value / ceiling) * 100}%`,
                background: fill ?? (r.fill || 'var(--navy)'),
              }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Donut built from stacked SVG arcs. No chart library.
 * `segments` are percentages that should sum to 100.
 */
export function Donut({ segments, centerValue, centerLabel, size = 190, thickness = 22 }) {
  const radius = (size - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={centerLabel}
    >
      <g transform={`rotate(-90 ${size / 2} ${size / 2})`}>
        {segments.map((s) => {
          const length = (s.pct / 100) * circumference;
          const circle = (
            <circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeDasharray={`${length} ${circumference - length}`}
              strokeDashoffset={-offset}
            />
          );
          offset += length;
          return circle;
        })}
      </g>
      <text
        x="50%"
        y="47%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="30"
        fontWeight="700"
        fill="var(--text)"
      >
        {centerValue}
      </text>
      <text
        x="50%"
        y="60%"
        textAnchor="middle"
        dominantBaseline="middle"
        fontSize="11"
        letterSpacing="1.2"
        fill="var(--text-muted)"
      >
        {centerLabel}
      </text>
    </svg>
  );
}

/* ---------- Async states ---------- */

export function Loading({ label = 'Loading…' }) {
  return <div className="p-12 text-center text-sm text-[var(--text-faint)]">{label}</div>;
}

export function ErrorState({ error }) {
  return (
    <div className="p-12 text-center text-sm text-[var(--text-faint)]" role="alert">
      Could not load data. {String(error?.message ?? error)}
      <br />
      <span className="text-[var(--text-muted)]">Please refresh the page to try again.</span>
    </div>
  );
}
