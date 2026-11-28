import { useState } from "react";
import { projects, researchIntro } from "../content";
import { useActiveIndex } from "../hooks";
import { projectFigures } from "../projectFigures";
import ProjectSheet from "./ProjectSheet";
import { Heading, Kicker } from "./ui";

const pad = (n: number) => String(n).padStart(2, "0");

// Left column stays put while the project cards scroll past it.
export default function Research() {
  const [register, active] = useActiveIndex();
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section
      id="research"
      className="gutter grid items-start gap-12 bg-mist py-30 lg:grid-cols-[minmax(0,400px)_minmax(--spacing(115),1fr)] lg:gap-12 xl:gap-20 lg:py-40"
    >
      <div className="flex flex-col gap-8 lg:sticky lg:top-32">
        <Kicker>Research</Kicker>
        <Heading>{researchIntro.heading}</Heading>

        <ol className="hidden flex-col gap-1 lg:flex">
          {projects.map((project, index) => (
            <li key={project.title}>
              <a
                href={`#project-${index}`}
                className={`flex items-center gap-4 py-3.5 text-[19px] transition-colors ${
                  index === active
                    ? "font-semibold text-ink"
                    : "text-faint hover:text-muted"
                }`}
              >
                <span
                  className={`h-6 w-0.75 shrink-0 rounded-sm transition-colors ${index === active ? "bg-brand" : "bg-line"}`}
                />
                {project.title}
              </a>
            </li>
          ))}
        </ol>

        <div className="hidden flex-col gap-4 lg:flex" aria-hidden="true">
          <p className="text-[15px] font-medium text-muted">
            {pad(active + 1)} / {pad(projects.length)}
          </p>
          <div className="h-1 overflow-hidden rounded-sm bg-line">
            <div
              className="h-full bg-brand transition-[width] duration-500"
              style={{ width: `${((active + 1) / projects.length) * 100}%` }}
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-10">
        {projects.map((project, index) => {
          const figure = projectFigures[project.title];
          return (
            <article
              key={project.title}
              id={`project-${index}`}
              ref={register(index)}
              className="flex flex-col gap-7 rounded-[36px] bg-white p-6 shadow-card md:p-10"
            >
              {figure && (
                <div className="rounded-3xl bg-[#eef4f0] p-5 md:p-8">
                  <img
                    src={figure.src}
                    alt={figure.alt}
                    width={figure.width}
                    height={figure.height}
                    loading="lazy"
                    className="h-auto w-full"
                  />
                </div>
              )}

              <div className="flex flex-col gap-3">
                <p className="text-[17px] font-semibold text-brand">
                  {pad(index + 1)}
                </p>
                <h3 className="text-[28px]/tight font-semibold tracking-[-0.02em] md:text-[34px]/[41px]">
                  {project.title}
                </h3>
                <p className="text-[15px] font-medium text-muted">
                  {[project.period, project.role].filter(Boolean).join(" · ")}
                </p>
                <p className="text-lg/[1.65] text-muted md:text-[19px]/[31px]">
                  {project.subtitle}
                </p>
              </div>

              {project.stats.length > 0 && (
                <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
                  {project.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="flex flex-col-reverse justify-end gap-1 rounded-2xl bg-mist px-4 py-3.5"
                    >
                      <dt className="text-sm/snug text-muted">{stat.label}</dt>
                      <dd className="text-2xl font-semibold tracking-[-0.02em] text-brand">
                        {stat.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}

              <button
                type="button"
                onClick={() => setOpen(index)}
                className="self-start rounded-full bg-brand px-6 py-3.5 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
              >
                Read the full project&nbsp; →
              </button>
            </article>
          );
        })}
      </div>

      <ProjectSheet index={open} onChange={setOpen} />
    </section>
  );
}
