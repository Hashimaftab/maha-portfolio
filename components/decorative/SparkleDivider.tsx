import type { SVGProps } from "react";

export function SparkleDivider({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 400 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
      {...props}
    >
      <line x1="0" y1="20" x2="160" y2="20" stroke="#FFC8DD" strokeWidth="1.5" />
      <line x1="240" y1="20" x2="400" y2="20" stroke="#FFC8DD" strokeWidth="1.5" />
      <path
        d="M185 12 L195 20 L185 28 L177 20 Z"
        fill="#FF9EC0"
        className="animate-sparkle"
      />
      <circle cx="200" cy="20" r="4" fill="#E8A0BF" />
      <path
        d="M215 12 L225 20 L215 28 L207 20 Z"
        fill="#E8D5F2"
        className="animate-sparkle"
        style={{ animationDelay: "0.5s" }}
      />
      <path
        d="M170 8 L174 14 L170 20 L164 14 Z"
        fill="#FFB6C1"
        opacity="0.7"
      />
      <path
        d="M230 8 L234 14 L230 20 L226 14 Z"
        fill="#FFB6C1"
        opacity="0.7"
      />
    </svg>
  );
}
