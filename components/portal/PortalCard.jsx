import Link from 'next/link';

export default function PortalCard({ href, icon, title, caption, description, tags = [] }) {
  return (
    <Link
      href={href}
      className="group flex h-full flex-col rounded-[10px] border border-[var(--border)] bg-[var(--surface)] p-7 transition hover:-translate-y-0.5 hover:border-[var(--navy)] hover:shadow-lg"
    >
      {/* Icon tile */}
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-[10px] bg-[var(--navy-tint)] text-[var(--navy)]">
        {icon}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold text-[var(--text)]">{title}</h3>

      {/* Caption */}
      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-[var(--navy)]">
        {caption}
      </p>

      {/* Description */}
      <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
        {description}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-[var(--page-bg)] px-3 py-1 text-xs font-semibold text-[var(--text-muted)]"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Footer action hint */}
      <div className="mt-6 flex items-center gap-1.5 text-sm font-semibold text-[var(--navy)]">
        <span>Open</span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="transition-transform group-hover:translate-x-0.5"
        >
          <path d="M5 12h14" />
          <path d="M13 6l6 6-6 6" />
        </svg>
      </div>
    </Link>
  );
}
