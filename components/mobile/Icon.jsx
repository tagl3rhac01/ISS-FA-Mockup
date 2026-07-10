/**
 * Line icons drawn on a 24px box with a 1.7px stroke, per the ISS Sentinel spec.
 * Inlined rather than loaded from a font so the app renders offline.
 */

const paths = {
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="M16.5 16.5 21 21" />
    </>
  ),
  home: <path d="M3 10.5 12 3.5l9 7v9a1 1 0 0 1-1 1h-4.5V15h-5v5.5H4a1 1 0 0 1-1-1z" />,
  fact_check: (
    <>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M7 9h5M7 13h5M15 11.5l1.5 1.5 3-3" />
    </>
  ),
  assignment_turned_in: (
    <>
      <rect x="4.5" y="4.5" width="15" height="16" rx="2" />
      <path d="M9 3h6v3H9z" />
      <path d="M8.5 12.5 11 15l4.5-4.5" />
    </>
  ),
  person: (
    <>
      <circle cx="12" cy="8" r="3.75" />
      <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
    </>
  ),
  pending_actions: (
    <>
      <path d="M12.5 20.5H6a1.5 1.5 0 0 1-1.5-1.5V6A1.5 1.5 0 0 1 6 4.5h11A1.5 1.5 0 0 1 18.5 6v4" />
      <path d="M9 3h6v3H9z" />
      <circle cx="17" cy="17" r="4.5" />
      <path d="M17 15v2l1.5 1" />
    </>
  ),
  approval: (
    <>
      <circle cx="12" cy="9.5" r="5.5" />
      <path d="m9.5 9.5 1.75 1.75L15 7.5" />
      <path d="m8 14.5-1 7 5-2.5 5 2.5-1-7" />
    </>
  ),
  arrow_forward: <path d="M4.5 12h15M13 5.5l6.5 6.5-6.5 6.5" />,
  arrow_back: <path d="M19.5 12h-15M11 5.5 4.5 12l6.5 6.5" />,
  chevron_right: <path d="m9.5 5.5 6.5 6.5-6.5 6.5" />,
  location_on: (
    <>
      <path d="M12 21.5s7-6.35 7-11.5a7 7 0 1 0-14 0c0 5.15 7 11.5 7 11.5z" />
      <circle cx="12" cy="10" r="2.5" />
    </>
  ),
  calendar_today: (
    <>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2" />
      <path d="M3.5 9.5h17M8 3.5V6M16 3.5V6" />
    </>
  ),
  corporate_fare: (
    <>
      <path d="M3.5 20.5V9.5h6.5" />
      <path d="M10 20.5V3.5h10.5v17" />
      <path d="M3.5 20.5h17" />
      <path d="M13 7.5h1.5M17 7.5h1.5M13 11.5h1.5M17 11.5h1.5M13 15.5h1.5M17 15.5h1.5M6 13h1.5M6 16.5h1.5" />
    </>
  ),
  qr_code_scanner: (
    <>
      <path d="M3.5 8V5a1.5 1.5 0 0 1 1.5-1.5h3M16 3.5h3A1.5 1.5 0 0 1 20.5 5v3M20.5 16v3a1.5 1.5 0 0 1-1.5 1.5h-3M8 20.5H5A1.5 1.5 0 0 1 3.5 19v-3" />
      <rect x="7.5" y="7.5" width="3.5" height="3.5" rx="0.5" />
      <rect x="13" y="13" width="3.5" height="3.5" rx="0.5" />
      <path d="M13 7.5h3.5V11" />
      <path d="M7.5 13H11v3.5" />
    </>
  ),
  photo_camera: (
    <>
      <path d="M3.5 8.5h3l1.5-2.5h8L17.5 8.5h3a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1z" />
      <circle cx="12" cy="13.5" r="3.5" />
    </>
  ),
  add_a_photo: (
    <>
      <path d="M20.5 11v7.5a1 1 0 0 1-1 1h-16a1 1 0 0 1-1-1v-9a1 1 0 0 1 1-1h3l1.5-2.5h6" />
      <circle cx="11.5" cy="14" r="3.4" />
      <path d="M18 3v6M15 6h6" />
    </>
  ),
  add: <path d="M12 5v14M5 12h14" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  check_circle: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m8.5 12 2.5 2.5 4.5-5" />
    </>
  ),
  info: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 11v5.5" />
      <path d="M12 7.75h.01" strokeWidth="2" strokeLinecap="round" />
    </>
  ),
  verified_user: (
    <>
      <path d="M12 3 5 5.75v5.4c0 4.35 2.95 8.4 7 9.6 4.05-1.2 7-5.25 7-9.6v-5.4z" />
      <path d="m9 12 2.25 2.25L15.5 10" />
    </>
  ),
  history: (
    <>
      <path d="M3.5 12a8.5 8.5 0 1 0 2.6-6.1" />
      <path d="M3.5 4.5V9H8" />
      <path d="M12 7.5V12l3 1.75" />
    </>
  ),
  attach_file: (
    <path d="M17 8.5v7.75a4.5 4.5 0 1 1-9 0V7a3 3 0 1 1 6 0v8.75a1.5 1.5 0 1 1-3 0V8.5" />
  ),
  inventory_2: (
    <>
      <path d="M3.5 8.5h17V19a1 1 0 0 1-1 1h-15a1 1 0 0 1-1-1z" />
      <path d="M2.5 5.5a1 1 0 0 1 1-1h17a1 1 0 0 1 1 1v3h-19z" />
      <path d="M9.5 12.5h5" />
    </>
  ),
  gpp_good: (
    <>
      <path d="M12 3 5 5.75v5.4c0 4.35 2.95 8.4 7 9.6 4.05-1.2 7-5.25 7-9.6v-5.4z" />
    </>
  ),
  logout: (
    <>
      <path d="M14 4.5H6a1.5 1.5 0 0 0-1.5 1.5v12A1.5 1.5 0 0 0 6 19.5h8" />
      <path d="M17 8.5 20.5 12 17 15.5M20.5 12h-10" />
    </>
  ),
};

export default function Icon({ name, size = 24, stroke = 1.7, className = '', ...rest }) {
  const d = paths[name];
  if (!d) return null;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
      {...rest}
    >
      {d}
    </svg>
  );
}
