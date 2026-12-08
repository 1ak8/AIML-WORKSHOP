const base = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function Icon({ children, className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...base}>
      {children}
    </svg>
  );
}

export function CalendarIcon({ className }) {
  return (
    <Icon className={className}>
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3.5v3M16 3.5v3" />
    </Icon>
  );
}

export function ClockIcon({ className }) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </Icon>
  );
}

export function PinIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="M12 21s6.5-6.1 6.5-10.5a6.5 6.5 0 1 0-13 0C5.5 14.9 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.3" />
    </Icon>
  );
}

export function CheckIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="m4.5 12.5 5 5 10-11" />
    </Icon>
  );
}

export function PlusIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="M12 5v14M5 12h14" />
    </Icon>
  );
}

export function ArrowRightIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </Icon>
  );
}

export function ArrowUpRightIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </Icon>
  );
}

export function ChevronDownIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="m6 9.5 6 6 6-6" />
    </Icon>
  );
}

export function MenuIcon({ className = "h-5 w-5" }) {
  return (
    <Icon className={className}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </Icon>
  );
}

export function CloseIcon({ className = "h-5 w-5" }) {
  return (
    <Icon className={className}>
      <path d="M6 6l12 12M18 6 6 18" />
    </Icon>
  );
}

export function BookIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21Z" />
      <path d="M4 18.5V5.5M8 7h8" />
    </Icon>
  );
}

export function SlidersIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2.2" />
      <circle cx="8" cy="17" r="2.2" />
    </Icon>
  );
}

export function LayersIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
      <path d="m4 12 8 4.5 8-4.5M4 16.5 12 21l8-4.5" />
    </Icon>
  );
}

export function RouteIcon({ className }) {
  return (
    <Icon className={className}>
      <circle cx="6" cy="18" r="2.4" />
      <circle cx="18" cy="6" r="2.4" />
      <path d="M8.4 18H14a4 4 0 0 0 0-8H9a4 4 0 0 1 0-8h1.6" />
    </Icon>
  );
}

export function ShieldIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="M12 3l7 2.6v5.7c0 4.2-2.8 7.6-7 9.2-4.2-1.6-7-5-7-9.2V5.6L12 3Z" />
      <path d="m9 12 2 2 4-4.5" />
    </Icon>
  );
}

export function UsersIcon({ className }) {
  return (
    <Icon className={className}>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3.5 20a5.5 5.5 0 0 1 11 0M16 5.6a3.2 3.2 0 0 1 0 5.8M17.5 20a5.4 5.4 0 0 0-2.2-4.3" />
    </Icon>
  );
}

export function CompassIcon({ className }) {
  return (
    <Icon className={className}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </Icon>
  );
}

export function PlayIcon({ className }) {
  return (
    <Icon className={className}>
      <path d="M8 5.5 18.5 12 8 18.5v-13Z" />
    </Icon>
  );
}

export function Wordmark() {
  return (
    <span className="flex items-center gap-2.5">
      <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true" className="shrink-0">
        <rect width="32" height="32" rx="8" fill="#0F1A2B" />
        <path d="M10 22 21 10M10 10l11 12" stroke="#F2EEE2" strokeWidth="1.4" />
        <circle cx="10" cy="10" r="3.6" fill="#FF5B35" />
        <circle cx="21" cy="22" r="3.6" fill="#1E3BE0" />
        <circle cx="21" cy="10" r="2.4" fill="#F2EEE2" />
        <circle cx="10" cy="22" r="2.4" fill="#F2EEE2" />
      </svg>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[17px] font-semibold tracking-tight text-ink">
          AI/ML Basics
        </span>
        <span className="mt-0.5 text-[11px] text-ink-soft">Learning library</span>
      </span>
    </span>
  );
}
