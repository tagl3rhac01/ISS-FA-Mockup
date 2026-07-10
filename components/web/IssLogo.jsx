/**
 * The supplied ISS_LOGO.png is a solid navy ellipse with knocked-out white
 * letters, so it disappears against the navy chrome. `reversed` (the default)
 * uses the white outline variant derived from it, matching the treatment in
 * the RPA Monitor Dashboard reference. Assets live at the public root in App C.
 */
export default function IssLogo({ reversed = true, className = '', height = 40, alt = 'ISS' }) {
  return (
    <img
      src={reversed ? '/iss-logo-reversed.png' : '/iss-logo.png'}
      height={height}
      className={className}
      alt={alt}
    />
  );
}
