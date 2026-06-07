"use client";

import { TeddyBear } from "@/components/decorative/TeddyBear";

const teddyPositions = [
  { left: "6%", top: "15%", size: 48, animation: "animate-float-slow", delay: "0s" },
  { left: "88%", top: "22%", size: 40, animation: "animate-float", delay: "1s" },
  { left: "12%", top: "78%", size: 44, animation: "animate-float", delay: "2s" },
  { left: "82%", top: "68%", size: 36, animation: "animate-float-slow", delay: "0.5s" },
];

export function FloatingTeddies() {
  return (
    <div
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
      aria-hidden="true"
    >
      {teddyPositions.map((pos, i) => (
        <div
          key={i}
          className={`absolute opacity-40 motion-reduce:opacity-25 ${pos.animation} motion-reduce:animate-none`}
          style={{
            left: pos.left,
            top: pos.top,
            animationDelay: pos.delay,
          }}
        >
          <TeddyBear size={pos.size} />
        </div>
      ))}
    </div>
  );
}
