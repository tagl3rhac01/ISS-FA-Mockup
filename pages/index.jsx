import PortalHeader from '@/components/portal/PortalHeader';
import PortalCard from '@/components/portal/PortalCard';
import PortalFooter from '@/components/portal/PortalFooter';

const MobileIcon = (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="5" y="2" width="14" height="20" rx="2.5" />
    <path d="M9 6h6" />
    <path d="M9 10h2" />
    <path d="M13 10h2" />
    <path d="M9 13h2" />
    <path d="M13 13h2" />
    <path d="M11 18h2" />
  </svg>
);

const DesktopIcon = (
  <svg
    width="26"
    height="26"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <rect x="3" y="3" width="7" height="7" rx="1.5" />
    <rect x="14" y="3" width="7" height="7" rx="1.5" />
    <rect x="3" y="14" width="7" height="7" rx="1.5" />
    <rect x="14" y="14" width="7" height="7" rx="1.5" />
  </svg>
);

export default function Portal() {
  return (
    <div className="flex min-h-screen flex-col bg-[var(--page-bg)] font-sans">
      <PortalHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="mx-auto max-w-3xl px-6 pt-16 pb-10 text-center">
          <h1 className="text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl">
            Welcome to ISS Asset Management Portal
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[var(--text-muted)]">
            Secure enterprise gateway for managing physical infrastructure, asset
            life-cycles, and operational compliance across global facilities.
          </p>
        </section>

        {/* Cards */}
        <section className="mx-auto grid max-w-5xl grid-cols-1 gap-6 px-6 pb-16 md:grid-cols-2">
          <PortalCard
            href="/mobile"
            icon={MobileIcon}
            title="Mobile Field App"
            caption="FIXED ASSET VERIFICATION"
            description="Verify assets, capture evidence, and manage approvals on the go. Optimized for field engineers and on-site audit teams."
            tags={['Android', 'iOS']}
          />
          <PortalCard
            href="/web"
            icon={DesktopIcon}
            title="Desktop Back-Office"
            caption="ASSET CONTROL & ADMINISTRATION"
            description="Manage master lists, process requests, and access full operational reports. Comprehensive dashboard for facility managers and administrators."
            tags={['Web Portal', 'Analytics']}
          />
        </section>
      </main>

      <PortalFooter />
    </div>
  );
}
