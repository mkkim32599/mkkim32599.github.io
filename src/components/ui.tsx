import type { ReactNode } from "react";

// A blurred light from the design. The SVG carries its own size, so it is
// positioned by its centre and never resized.
export function Glow({ src, x, y }: { src: string; x: string; y: number }) {
  return (
    <img
      src={src}
      alt=""
      aria-hidden="true"
      className="pointer-events-none absolute max-w-none -translate-x-1/2 -translate-y-1/2 select-none"
      style={{ left: x, top: y }}
    />
  );
}

export function Kicker({
  children,
  dark = false,
}: {
  children: ReactNode;
  dark?: boolean;
}) {
  return (
    <p
      className={`text-[17px] font-semibold ${dark ? "text-mint" : "text-brand"}`}
    >
      {children}
    </p>
  );
}

export function Heading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`text-4xl/tight font-semibold tracking-[-0.03em] md:text-5xl/tight lg:text-[56px]/[64px] ${className}`}
    >
      {children}
    </h2>
  );
}
