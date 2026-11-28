import { useEffect, useRef } from "react";
import { projects } from "../content";
import { projectFigures } from "../projectFigures";

// Opens over the page without navigating. Close with the × button, a click
// outside the sheet, or Esc (native <dialog>). "Next" swaps the content
// without closing.
export default function ProjectSheet({
  index,
  onChange,
}: {
  index: number | null;
  onChange: (index: number | null) => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (index !== null && !el.open) el.showModal();
    if (index === null && el.open) el.close();
    body.current?.scrollTo(0, 0);
  }, [index]);

  const project = index === null ? null : projects[index];
  const next = index === null ? 0 : (index + 1) % projects.length;
  const figure = project && projectFigures[project.title];

  return (
    <dialog
      ref={dialog}
      aria-labelledby="sheet-title"
      onClose={() => onChange(null)}
      onClick={(event) => {
        if (event.target === event.currentTarget) onChange(null);
      }}
      className="m-auto max-h-[calc(100dvh-48px)] w-[min(960px,calc(100vw-32px))] overflow-hidden rounded-[40px] bg-white p-0 text-ink shadow-sheet backdrop:bg-[#05140d]/45 backdrop:backdrop-blur-sm open:flex open:animate-sheet open:flex-col motion-reduce:open:animate-none"
    >
      {project && (
        <>
          <div className="flex items-center justify-between px-6 py-5">
            <p className="rounded-full bg-mist px-4 py-2.5 text-sm font-medium text-muted">
              Research &nbsp;·&nbsp; {index! + 1} / {projects.length}
            </p>
            <button
              type="button"
              onClick={() => onChange(null)}
              aria-label="Close"
              className="flex size-11 items-center justify-center rounded-full bg-mist text-2xl transition-colors hover:bg-line"
            >
              ×
            </button>
          </div>

          <div
            ref={body}
            className="flex flex-col gap-8 overflow-y-auto px-6 pb-10 pt-2 md:px-14"
          >
            <div className="flex flex-col gap-3">
              <p className="text-base font-semibold text-brand">
                {[project.period, project.role].filter(Boolean).join(" · ")}
              </p>
              <h2
                id="sheet-title"
                className="text-[40px]/tight font-semibold tracking-[-0.035em] md:text-[64px]/[70px]"
              >
                {project.title}
              </h2>
              <p className="text-lg/relaxed text-muted md:text-[22px]/[34px]">
                {project.subtitle}
              </p>
            </div>

            {figure && (
              <div className="rounded-3xl bg-[#eef4f0] p-5 md:p-8">
                <img
                  src={figure.src}
                  alt={figure.alt}
                  className="h-auto w-full"
                />
              </div>
            )}

            {project.stats.length > 0 && (
              <dl className="grid grid-cols-2 gap-4 md:grid-cols-[repeat(auto-fit,minmax(0,1fr))]">
                {project.stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col-reverse gap-1 rounded-3xl bg-mist px-5 py-5 md:px-7 md:py-6"
                  >
                    <dt className="text-base/6 text-muted">{stat.label}</dt>
                    <dd className="text-3xl font-semibold tracking-[-0.03em] text-brand md:text-[44px]/[48px]">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            <div className="flex flex-col gap-5 text-[17px]/7">
              {project.summary.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-divider px-6 pb-6 pt-5 md:px-14">
            {project.link ? (
              <a
                href={project.link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-brand-tint px-4.5 py-3 text-[15px] font-semibold text-brand"
              >
                {project.link.label} ↗
              </a>
            ) : (
              <span />
            )}
            {projects.length > 1 && (
              <button
                type="button"
                onClick={() => onChange(next)}
                className="rounded-full bg-brand px-5.5 py-3.5 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                Next: {projects[next].title}&nbsp; →
              </button>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
