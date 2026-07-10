export default function PortalFooter() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="max-w-6xl mx-auto flex flex-col items-center justify-between gap-3 px-6 py-5 text-sm text-[var(--text-muted)] sm:flex-row">
        <p className="text-center sm:text-left">
          ISS Asset Management&nbsp;&nbsp;|&nbsp;&nbsp;© 2024 ISS Asset Management. All rights reserved.
        </p>
        <nav className="flex items-center gap-5">
          <a href="#" className="transition hover:text-[var(--navy)]">
            Privacy Policy
          </a>
          <a href="#" className="transition hover:text-[var(--navy)]">
            Terms of Service
          </a>
          <a href="#" className="transition hover:text-[var(--navy)]">
            Support
          </a>
        </nav>
      </div>
    </footer>
  );
}
