import { education, hero, site } from "../content.js";

function PhotoPlaceholder() {
  return (
    <div className="photo-placeholder">
      <svg
        width="44"
        height="44"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M3 7a2 2 0 0 1 2-2h2.2l1.3-2h6.9l1.3 2H19a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <circle cx="12" cy="12" r="3.6" />
      </svg>
      <b>Photo goes here</b>
      <span>
        Drop a file into src/assets/
        <br />
        then set photoSrc in src/content.js
      </span>
    </div>
  );
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="shell">
        <div className="hero__band">
          <div>
            <p className="hero__kicker">{hero.kicker}</p>
            <h1>{hero.headline}</h1>
            <p className="hero__name">{hero.byline}</p>
            <div className="hero__intro">
              {hero.intro.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
            </div>

            <div className="hero__actions">
              <a className="btn btn--light" href="#research">
                See the research
              </a>
              <a
                className="btn btn--ghost"
                href={site.huggingface}
                target="_blank"
                rel="noreferrer"
              >
                HNE2Space on Hugging Face
              </a>
            </div>
          </div>

          <div className="hero__photo">
            {hero.photoSrc ? (
              <img src={hero.photoSrc} alt={hero.photoAlt} />
            ) : (
              <PhotoPlaceholder />
            )}
          </div>
        </div>

        <div className="edu">
          {education.map((item) => (
            <div className="edu__item" key={item.degree + item.years}>
              <div className="edu__years">{item.years}</div>
              <h3>{item.degree}</h3>
              <p>{item.school}</p>
              <p>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
