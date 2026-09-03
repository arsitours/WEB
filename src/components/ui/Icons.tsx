/**
 * Line icons, drawn to a consistent 24×24 grid with a 1.5 stroke.
 *
 * Icons are decorative here, the surrounding text carries the meaning, so
 * they are hidden from screen readers. Never substitute an emoji for one.
 */

type IconProps = React.SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  // Brand glyph: solid fill reads better at small sizes than a stroke.
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.14.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.47c-.17 0-.43.06-.66.31-.22.25-.87.85-.87 2.07s.9 2.4 1.02 2.56c.12.17 1.75 2.67 4.25 3.75.59.26 1.06.41 1.42.52.6.19 1.14.16 1.57.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
    </svg>
  );
}

export function PhoneIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M2.5 5.5c0-1.1.9-2 2-2h2.2c.9 0 1.7.6 1.9 1.5l.8 3a2 2 0 0 1-.6 2L7.5 11a13.5 13.5 0 0 0 5.5 5.5l1-1.3a2 2 0 0 1 2-.6l3 .8c.9.2 1.5 1 1.5 1.9v2.2c0 1.1-.9 2-2 2A16.5 16.5 0 0 1 2.5 5.5Z" />
    </Base>
  );
}

export function MailIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
      <path d="m3 6.5 8.1 5.6a1.6 1.6 0 0 0 1.8 0L21 6.5" />
    </Base>
  );
}

export function PinIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </Base>
  );
}

/**
 * Google's map pin, in its four brand colours.
 *
 * Drawn as a filled mark rather than a stroked one so it stays recognisable
 * next to a "Find us on Google" action. It ignores `currentColor` by design.
 */
export function GoogleMapPinIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...props}>
      <path
        d="M12 2a7.5 7.5 0 0 0-6.36 11.47l5.5 8.15a1.05 1.05 0 0 0 1.73 0l1.4-2.08L8.9 12.6A4.3 4.3 0 0 1 12 5.3Z"
        fill="#1A73E8"
      />
      <path
        d="M12 2a7.5 7.5 0 0 1 7.5 7.5c0 1.45-.4 2.8-1.14 3.97l-4.09 6.07-5.37-6.94A4.3 4.3 0 1 0 12 5.3Z"
        fill="#EA4335"
      />
      <path
        d="M12 5.3a4.3 4.3 0 0 1 2.27 7.95l4.09-6.07A7.5 7.5 0 0 0 12 2v3.3Z"
        fill="#FBBC04"
      />
      <circle cx="12" cy="9.5" r="2.6" fill="#FFFFFF" />
      <path
        d="M18.36 13.47 14.27 19.54l-1.4 2.08a1.05 1.05 0 0 1-1.73 0l-.68-1.01 4.63-6.9a4.3 4.3 0 0 0 1.13-1.02Z"
        fill="#34A853"
      />
    </svg>
  );
}

export function SparkIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3.5 13.6 9l5.4 1.6-5.4 1.6L12 17.6l-1.6-5.4L5 10.6 10.4 9 12 3.5Z" />
      <path d="M18.5 15.5 19.2 18l2.3.7-2.3.7-.7 2.3-.7-2.3-2.3-.7 2.3-.7.7-2.5Z" />
    </Base>
  );
}

export function ArrowIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 12h16" />
      <path d="m14 6 6 6-6 6" />
    </Base>
  );
}

export function ChevronDownIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m6 9 6 6 6-6" />
    </Base>
  );
}

export function CloseIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </Base>
  );
}

export function MenuIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 6h18M3 12h18M3 18h18" />
    </Base>
  );
}

export function CheckIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="m4 12.5 5 5L20 6.5" />
    </Base>
  );
}

export function DownloadIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M4 20h16" />
    </Base>
  );
}

export function CalendarIcon(props: IconProps) {
  return (
    <Base {...props}>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4" />
    </Base>
  );
}

export function UsersIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="9" cy="8" r="3.2" />
      <path d="M3 19.5a6 6 0 0 1 12 0" />
      <path d="M16 5.2a3.2 3.2 0 0 1 0 5.6M17.5 14.2a6 6 0 0 1 3.5 5.3" />
    </Base>
  );
}

export function ClockIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5.2l3.2 2" />
    </Base>
  );
}

export function HotelIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M4 20V5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5V20" />
      <path d="M2.5 20h19M9 8h2M13 8h2M9 12h2M13 12h2M10 20v-4h4v4" />
    </Base>
  );
}

export function PlaneIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M10.5 3.2a1.5 1.5 0 0 1 3 0V9l7.5 4.2v2.3l-7.5-2.2v4.4l2.6 1.8v1.8L12 20.2l-4.1 1.1v-1.8l2.6-1.8v-4.4L3 15.5v-2.3L10.5 9V3.2Z" />
    </Base>
  );
}

export function ShipIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M3 18.5c1.6 0 1.6 1.5 3.2 1.5s1.6-1.5 3.2-1.5 1.6 1.5 3.2 1.5 1.6-1.5 3.2-1.5 1.6 1.5 3.2 1.5" />
      <path d="M4.5 15 6 9.5h12L19.5 15" />
      <path d="M12 9.5V5M9 5h6" />
    </Base>
  );
}

export function ShieldIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 21s7-3.2 7-9V5.8l-7-2.8-7 2.8V12c0 5.8 7 9 7 9Z" />
      <path d="m9 11.8 2 2 4-4" />
    </Base>
  );
}

export function CompassIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.2 8.8-1.7 4.7-4.7 1.7 1.7-4.7 4.7-1.7Z" />
    </Base>
  );
}

export function MosqueIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3c2.2 1.8 3.4 3.6 3.4 5.2 0 1.3-.6 2.3-1.6 3h-3.6c-1-.7-1.6-1.7-1.6-3C8.6 6.6 9.8 4.8 12 3Z" />
      <path d="M6 20.5v-6.3c0-1.2 1-2.2 2.2-2.2h7.6c1.2 0 2.2 1 2.2 2.2v6.3" />
      <path d="M3.5 20.5h17M4.5 20.5v-7M19.5 20.5v-7" />
      <path d="M10.5 20.5v-3a1.5 1.5 0 0 1 3 0v3" />
    </Base>
  );
}
