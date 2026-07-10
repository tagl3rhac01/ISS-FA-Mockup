import Link from 'next/link';
import { useRouter } from 'next/router';
import Icon from './Icon.jsx';

export function PhoneFrame({ children }) {
  return (
    <div className="stage">
      <div className="phone">
        <div className="phone__notch" />
        {children}
      </div>
    </div>
  );
}

// Wrap any mobile page in the phone bezel via `Page.getLayout = mobileLayout`.
export const mobileLayout = (page) => <PhoneFrame>{page}</PhoneFrame>;

export function TopBar({ eyebrow, title, onBack, actions }) {
  return (
    <header
      className="flex items-center gap-3 shrink-0 px-4 pb-3 bg-[var(--navy)] text-[var(--text-on-navy)]"
      style={{ paddingTop: 'max(34px, calc(12px + env(safe-area-inset-top)))' }}
    >
      {onBack ? (
        <button
          type="button"
          className="w-9 h-9 rounded-full grid place-items-center text-inherit transition-colors hover:bg-white/10"
          onClick={onBack}
          aria-label="Go back"
        >
          <Icon name="arrow_back" size={22} />
        </button>
      ) : (
        <span className="w-8 h-8 rounded-full bg-white grid place-items-center shrink-0 overflow-hidden">
          <img src="/iss-mark.png" alt="ISS" className="w-[26px] h-[26px] object-contain" />
        </span>
      )}
      <div className="min-w-0 flex-1">
        {eyebrow && (
          <div className="uppercase text-[11px] font-bold tracking-wide text-[var(--text-on-navy-muted)]">
            {eyebrow}
          </div>
        )}
        <div className="text-[17px] font-bold tracking-[-0.01em] whitespace-nowrap overflow-hidden text-ellipsis">
          {title}
        </div>
      </div>
      {actions && <div className="flex items-center gap-1">{actions}</div>}
    </header>
  );
}

export function Avatar({ initials }) {
  return (
    <span className="w-8 h-8 rounded-full bg-white text-[var(--navy)] grid place-items-center text-xs font-bold tracking-[0.02em] shrink-0">
      {initials}
    </span>
  );
}

const NAV = [
  { label: 'Home', href: '/mobile', icon: 'home' },
  { label: 'Verify', href: '/mobile/verify', icon: 'fact_check' },
  { label: 'Approvals', href: '/mobile/approvals', icon: 'assignment_turned_in' },
  { label: 'Me', href: '/mobile/me', icon: 'person' },
];

export function BottomNav() {
  const { pathname } = useRouter();
  return (
    <nav className="flex shrink-0 bg-[var(--surface)] border-t border-[var(--border)] pb-[env(safe-area-inset-bottom)]">
      {NAV.map((item) => {
        const isActive =
          item.href === '/mobile'
            ? pathname === '/mobile'
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`relative flex-1 flex flex-col items-center gap-[3px] pt-[10px] pb-3 transition-colors ${
              isActive
                ? 'text-[var(--navy)]'
                : 'text-[var(--muted)] hover:text-[var(--ink)]'
            }`}
          >
            {isActive && (
              <span className="absolute top-0 left-1/2 -translate-x-1/2 w-7 h-[3px] rounded-full bg-[var(--navy)]" />
            )}
            <Icon name={item.icon} size={22} />
            <span className="text-[10px] font-bold tracking-[0.04em] uppercase">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

const CHIP_TONE = {
  pending: 'bg-[var(--amber-bg)] text-[var(--amber-fg)]',
  delegated: 'bg-[var(--green-bg)] text-[var(--green-fg)]',
  flagged: 'bg-[var(--red-bg)] text-[var(--red-fg)]',
  danger: 'bg-[var(--red-bg)] text-[var(--red-fg)]',
  transfer: 'bg-[var(--navy-tint)] text-[var(--navy)]',
  disposal:
    'bg-[var(--surface-alt)] text-[var(--muted)] shadow-[inset_0_0_0_1px_var(--border)]',
  info: 'bg-[var(--blue-bg)] text-[var(--blue-fg)]',
  count: 'bg-[var(--navy)] text-white',
};

export function StatusChip({ status }) {
  const key = String(status).toLowerCase();
  const tone = CHIP_TONE[key] || '';
  return (
    <span
      className={`inline-flex items-center h-6 px-3 rounded-full text-[11px] font-bold tracking-[0.04em] uppercase whitespace-nowrap ${tone}`}
    >
      {status}
    </span>
  );
}

export function Screen({ children }) {
  return (
    <div className="flex-1 flex flex-col min-h-0 bg-[var(--bg)]">{children}</div>
  );
}

export function Body({ children }) {
  return <div className="flex-1 overflow-y-auto no-scrollbar">{children}</div>;
}

export function Ring({ percent, size = 76, stroke = 7 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth={stroke}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="#fff"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - percent / 100)}
        />
      </svg>
      <span className="absolute inset-0 grid place-items-center text-[15px] font-bold tracking-[-0.01em]">
        {percent}%
      </span>
    </div>
  );
}

export function Loading() {
  return (
    <div className="flex-1 grid place-items-center text-[var(--faint)]">
      <div className="spin w-[22px] h-[22px] rounded-full border-2 border-[var(--border-strong)] border-t-[var(--navy)]" />
    </div>
  );
}
