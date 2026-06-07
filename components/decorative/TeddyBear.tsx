import type { SVGProps } from "react";

interface TeddyBearProps extends SVGProps<SVGSVGElement> {
  size?: number;
}

export function TeddyBear({ size = 120, className, ...props }: TeddyBearProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <ellipse cx="60" cy="95" rx="35" ry="8" fill="#FFC8DD" opacity="0.4" />
      <circle cx="30" cy="35" r="18" fill="#D4A574" />
      <circle cx="90" cy="35" r="18" fill="#D4A574" />
      <circle cx="30" cy="35" r="12" fill="#E8B88A" />
      <circle cx="90" cy="35" r="12" fill="#E8B88A" />
      <ellipse cx="60" cy="62" rx="38" ry="35" fill="#D4A574" />
      <ellipse cx="60" cy="68" rx="28" ry="22" fill="#E8B88A" />
      <circle cx="48" cy="55" r="4" fill="#5C3D4E" />
      <circle cx="72" cy="55" r="4" fill="#5C3D4E" />
      <circle cx="49" cy="54" r="1.5" fill="white" />
      <circle cx="73" cy="54" r="1.5" fill="white" />
      <ellipse cx="60" cy="63" rx="5" ry="4" fill="#C4956A" />
      <path
        d="M54 70 Q60 76 66 70"
        stroke="#5C3D4E"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <ellipse cx="38" cy="78" rx="12" ry="16" fill="#D4A574" />
      <ellipse cx="82" cy="78" rx="12" ry="16" fill="#D4A574" />
      <ellipse cx="48" cy="95" rx="10" ry="8" fill="#D4A574" />
      <ellipse cx="72" cy="95" rx="10" ry="8" fill="#D4A574" />
      <path
        d="M52 28 Q60 18 68 28"
        fill="#FF9EC0"
        stroke="#E8A0BF"
        strokeWidth="1"
      />
      <circle cx="60" cy="22" r="6" fill="#FF9EC0" />
      <path d="M54 22 L60 16 L66 22" fill="#FFB6C1" />
    </svg>
  );
}
