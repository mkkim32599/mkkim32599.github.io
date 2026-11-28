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

// Bold this site's owner wherever the name appears in an author list.
export function Authors({
  value,
  className = "text-base/[25px] text-muted",
}: {
  value: string;
  className?: string;
}) {
  return (
    <p className={className}>
      {value.split(/(Minkyung Kim|Kim M)/g).map((part, index) =>
        part === "Kim M" || part === "Minkyung Kim" ? (
          // eslint-disable-next-line react/no-array-index-key
          <strong key={index} className="font-semibold text-ink">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </p>
  );
}
