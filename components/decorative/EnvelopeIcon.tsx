import type { SVGProps } from "react";

interface EnvelopeIconProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function EnvelopeIcon({ size = 80, className, ...props }: EnvelopeIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <rect x="8" y="20" width="64" height="44" rx="6" fill="#FFC8DD" stroke="#FF9EC0" strokeWidth="2" />
      <path d="M8 24 L40 48 L72 24" stroke="#FF9EC0" strokeWidth="2" fill="none" />
      <path d="M8 60 L28 42" stroke="#E8A0BF" strokeWidth="1.5" />
      <path d="M72 60 L52 42" stroke="#E8A0BF" strokeWidth="1.5" />
      <circle cx="62" cy="18" r="8" fill="#FF9EC0" />
      <path
        d="M59 18 L61.5 20.5 L65 16"
        stroke="white"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M68 14 Q72 10 76 14"
        fill="#E8D5F2"
        stroke="#E8A0BF"
        strokeWidth="0.5"
      />
    </svg>
  );
}
