import type { ReactNode, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function IconWrapper({ children, ...props }: IconProps & { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...props}>
      {children}
    </svg>
  );
}

export function ClipboardIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <rect x="7" y="3" width="10" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 3V2a1 1 0 011-1h4a1 1 0 011 1v1" stroke="currentColor" strokeWidth="1.5" />
      <path d="M9 10h6M9 13h4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </IconWrapper>
  );
}

export function BugIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <ellipse cx="12" cy="14" rx="5" ry="6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 8V5M9 6l-2-2M15 6l2-2M7 12H4M20 12h-3M8 18l-2 2M16 18l2 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="10" cy="13" r="0.8" fill="currentColor" />
      <circle cx="14" cy="13" r="0.8" fill="currentColor" />
    </IconWrapper>
  );
}

export function ShieldCheckIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M12 2l8 4v6c0 5-3.5 9-8 10-4.5-1-8-5-8-10V6l8-4z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
  );
}

export function TrackIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 4V2M12 22v-2M4 12H2M22 12h-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </IconWrapper>
  );
}

export function GlobeIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9M12 3c-2.5 2.5-4 5.5-4 9s1.5 6.5 4 9" stroke="currentColor" strokeWidth="1.5" />
    </IconWrapper>
  );
}

export function MobileIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <rect x="7" y="2" width="10" height="20" rx="2" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="18" r="1" fill="currentColor" />
    </IconWrapper>
  );
}

export function SpeedIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M12 3a9 9 0 100 18 9 9 0 000-18z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M12 12l4-2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="12" cy="12" r="1.5" fill="currentColor" />
    </IconWrapper>
  );
}

export function RefreshIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M4 12a8 8 0 0113.7-5.7M20 12a8 8 0 01-13.7 5.7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M16 4h4v4M8 20H4v-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </IconWrapper>
  );
}

export function AgileIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <circle cx="12" cy="7" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="6" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="18" cy="17" r="2.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M10 9.5L7.5 14.5M14 9.5l2.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </IconWrapper>
  );
}

export function TeamIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M8 11a3 3 0 100-6 3 3 0 000 6zM16 11a3 3 0 100-6 3 3 0 000 6z" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 20c0-3 2.5-5 5-5M16 15c2.5 0 5 2 5 5M10 20c0-2.5 2-4.5 4.5-4.5S19 17.5 19 20" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </IconWrapper>
  );
}

export function PuzzleIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M10 3H8a2 2 0 00-2 2v2a2 2 0 01-2 2 2 2 0 012 2v2a2 2 0 002 2h2a2 2 0 012-2 2 2 0 012 2h2a2 2 0 002-2v-2a2 2 0 012-2 2 2 0 01-2-2V5a2 2 0 00-2-2h-2a2 2 0 01-2 2 2 2 0 01-2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    </IconWrapper>
  );
}

export function EyeIcon(props: IconProps) {
  return (
    <IconWrapper {...props}>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" />
    </IconWrapper>
  );
}

export type CompetencyIconName =
  | "clipboard"
  | "bug"
  | "shield"
  | "track"
  | "globe"
  | "mobile"
  | "speed"
  | "refresh"
  | "agile"
  | "team"
  | "puzzle"
  | "eye";

const iconMap = {
  clipboard: ClipboardIcon,
  bug: BugIcon,
  shield: ShieldCheckIcon,
  track: TrackIcon,
  globe: GlobeIcon,
  mobile: MobileIcon,
  speed: SpeedIcon,
  refresh: RefreshIcon,
  agile: AgileIcon,
  team: TeamIcon,
  puzzle: PuzzleIcon,
  eye: EyeIcon,
};

export function CompetencyIcon({ name, className }: { name: CompetencyIconName; className?: string }) {
  const Icon = iconMap[name];
  return <Icon className={className} aria-hidden="true" />;
}
