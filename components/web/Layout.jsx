import Link from 'next/link';
import { useRouter } from 'next/router';
import IssLogo from './IssLogo';
import { useApi } from '@/lib/web/client';
import {
  IconDashboard, IconList, IconRequests, IconOps, IconReports,
  IconSearch, IconBell, IconHelp,
} from './Icons';

const FALLBACK_USER = { name: 'Jatin Chandok', role: 'Asset Manager', initials: 'JC' };

const NAV = [
  { label: 'Dash', href: '/web', icon: IconDashboard, exact: true },
  { label: 'List', href: '/web/assets', icon: IconList },
  { label: 'Reqs', href: '/web/requests', icon: IconRequests },
  { label: 'Reports', href: '/web/reports', icon: IconReports },
  { label: 'Ops', href: '/web/admin', icon: IconOps },
];

// Screens that live under a nav entry but have their own route.
const SEARCH_PLACEHOLDER = {
  '/web': 'Search assets, requests...',
  '/web/assets': 'Global search...',
  '/web/requests': 'Search requests...',
  '/web/requests/new': 'Search assets...',
  '/web/approvals': 'Search requests...',
  '/web/process': 'Search requests...',
  '/web/reports': 'Search reports...',
  '/web/admin': 'Search configuration...',
};

function Sidebar() {
  const { pathname } = useRouter();
  return (
    <aside className="bg-[var(--navy)] flex flex-col items-center pt-4 pb-6 sticky top-0 h-screen">
      <IssLogo reversed height={40} className="w-[46px] h-10 object-contain mb-8" />
      <nav className="flex flex-col gap-2 w-full items-center">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const isActive = exact ? pathname === href : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={`w-14 py-2 rounded-[10px] flex flex-col items-center gap-1.5 transition-colors ${
                isActive
                  ? 'bg-white/[0.13] text-white'
                  : 'text-[var(--text-on-navy-muted)] hover:bg-white/[0.07] hover:text-white'
              }`}
            >
              <Icon size={21} />
              <span className="text-[10px] tracking-[0.02em]">{label}</span>
            </Link>
          );
        })}
      </nav>
      <div className="flex-1" />
      <nav className="flex flex-col gap-2 w-full items-center">
        <button
          type="button"
          className="w-14 py-2 rounded-[10px] flex flex-col items-center gap-1.5 text-[var(--text-on-navy-muted)] transition-colors hover:bg-white/[0.07] hover:text-white"
          aria-label="Help"
        >
          <IconHelp size={21} />
        </button>
        <button
          type="button"
          className="w-14 py-2 rounded-[10px] flex flex-col items-center gap-1.5 text-[var(--text-on-navy-muted)] transition-colors hover:bg-white/[0.07] hover:text-white"
          aria-label="Settings"
        >
          <IconOps size={21} />
        </button>
      </nav>
    </aside>
  );
}

function TopBar({ user }) {
  const { pathname } = useRouter();
  const placeholder = SEARCH_PLACEHOLDER[pathname] ?? 'Search...';

  return (
    <header className="h-[74px] bg-[var(--surface)] border-b border-[var(--border)] flex items-center gap-6 px-8 sticky top-0 z-10">
      <span className="text-[19px] font-bold tracking-[-0.01em] whitespace-nowrap">
        Asset Management
      </span>

      <label className="flex-[0_1_340px] flex items-center gap-2 bg-[var(--page-bg)] border border-transparent rounded-full py-2.5 px-4 text-[var(--text-faint)] focus-within:border-[var(--navy-200)] focus-within:bg-[var(--surface)]">
        <IconSearch size={18} />
        <input
          type="search"
          placeholder={placeholder}
          aria-label={placeholder}
          className="border-0 bg-transparent outline-none w-full text-sm text-[var(--text)]"
        />
      </label>

      <div className="ml-auto flex items-center gap-4">
        <button
          type="button"
          className="relative grid place-items-center w-9 h-9 rounded-full bg-transparent border-0 text-[var(--text-muted)] transition-colors hover:bg-[var(--page-bg)] hover:text-[var(--text)]"
          aria-label="Notifications"
        >
          <IconBell size={20} />
          <span className="absolute top-1.5 right-[7px] w-[7px] h-[7px] rounded-full bg-[var(--danger)] border-[1.5px] border-[var(--surface)]" />
        </button>
        <button
          type="button"
          className="relative grid place-items-center w-9 h-9 rounded-full bg-transparent border-0 text-[var(--text-muted)] transition-colors hover:bg-[var(--page-bg)] hover:text-[var(--text)]"
          aria-label="Help"
        >
          <IconHelp size={20} />
        </button>
        <div className="w-px h-[30px] bg-[var(--border)]" />
        <div className="flex items-center gap-3">
          <div className="text-right leading-[1.3]">
            <div className="text-[13px] font-semibold">{user.name}</div>
            <div className="text-[11px] text-[var(--text-muted)]">{user.role}</div>
          </div>
          <div className="w-[38px] h-[38px] rounded-full grid place-items-center bg-[var(--navy)] text-white text-[13px] font-bold tracking-[0.02em] shrink-0">
            {user.initials}
          </div>
        </div>
      </div>
    </header>
  );
}

export default function Layout({ children }) {
  const { data } = useApi('/me');
  const user = data || FALLBACK_USER;

  return (
    <div className="grid grid-cols-[92px_1fr] min-h-screen">
      <Sidebar />
      <div className="flex flex-col min-w-0 bg-[var(--page-bg)]">
        <TopBar user={user} />
        <main className="pt-6 px-8 pb-12 max-w-[1440px] w-full bg-[var(--page-bg)]">
          {children}
        </main>
      </div>
    </div>
  );
}

export const webLayout = (page) => <Layout>{page}</Layout>;
