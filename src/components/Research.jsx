import { projects, researchIntro } from "../content.js";

function Project({ project }) {
  return (
    <article className="project">
      <div className="project__head">
        <h3>{project.title}</h3>
        <span className="project__role">{project.role}</span>
        <span className="project__meta">{project.period}</span>
        <p className="project__subtitle">{project.subtitle}</p>
      </div>

      <div className="project__body prose">
        {project.summary.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
      </div>

      {project.stats.length > 0 && (
        <div className="project__stats">
          {project.stats.map((stat) => (
            <div className="stat" key={stat.label}>
              <div className="stat__value">{stat.value}</div>
              <div className="stat__label">{stat.label}</div>
            </div>
          ))}
        </div>
      )}

      {project.link && (
        <div className="project__link">
          <a
            className="btn btn--outline"
            href={project.link.href}
            target="_blank"
            rel="noreferrer"
          >
            {project.link.label}
          </a>
        </div>
      )}
    </article>
  );
}

export default function Research() {
  return (
    <section className="section section--tint" id="research">
      <div className="shell">
        <div className="research__intro section-head" style={{ maxWidth: "none" }}>
          <div>
            <p className="kicker">{researchIntro.kicker}</p>
            <h2>{researchIntro.heading}</h2>
          </div>
          <div className="prose">
            {researchIntro.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
          </div>
        </div>

        {projects.map((project) => (
          <Project key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
