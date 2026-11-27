import { useState } from "react";
import { manuscripts, presentations } from "../content.js";

const BASE = import.meta.env.BASE_URL;

// Bold this site's owner wherever the name appears in an author list.
function Authors({ value }) {
  const parts = value.split(/(Minkyung Kim|Kim M)/g);
  return (
    <p className="pub__authors">
      {parts.map((part, index) =>
        part === "Kim M" || part === "Minkyung Kim" ? (
          // eslint-disable-next-line react/no-array-index-key
          <span className="me" key={index}>
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </p>
  );
}

function Chevron() {
  return (
    <svg
      className="summary__chevron"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function Summary({ paragraphs, id }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="summary">
      <button
        type="button"
        className="summary__toggle"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide research summary" : "Read the research summary"}
        <Chevron />
      </button>
      {open && (
        <div className="summary__body prose" id={id}>
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      )}
    </div>
  );
}

export default function Publications() {
  return (
    <section className="section" id="publications">
      <div className="shell">
        <div className="section-head">
          <p className="kicker">Publications</p>
          <h2>Manuscripts and presentations</h2>
          <p>
            Both manuscripts are under revision and not public yet, so each one
            carries a plain-language summary instead of a link. Every conference
            abstract is published and linked by DOI, and most are also available
            as the original poster PDF.
          </p>
        </div>

        <div className="pub-group">
          <h3 className="pub-group__title">Manuscripts under review</h3>
          {manuscripts.map((item, index) => (
            <article className="pub" key={item.title}>
              <span className="pub__tag">{item.tag}</span>
              <div>
                <Authors value={item.authors} />
                <h4 className="pub__title">{item.title}</h4>
                <p className="pub__venue">
                  <em>{item.venue}</em>
                </p>
                <p className="pub__status">{item.status}</p>
                {item.note && <p className="pub__note">{item.note}</p>}
                {item.summary && (
                  <Summary paragraphs={item.summary} id={`summary-${index}`} />
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="pub-group">
          <h3 className="pub-group__title">Conference presentations</h3>
          {presentations.map((item) => (
            <article className="pub" key={item.title + item.venue}>
              <span
                className={
                  item.tag === "First author"
                    ? "pub__tag"
                    : "pub__tag pub__tag--muted"
                }
              >
                {item.tag}
              </span>
              <div>
                {item.authors && <Authors value={item.authors} />}
                <h4 className="pub__title">{item.title}</h4>
                <p className="pub__venue">{item.venue}</p>
                <p className="pub__status">{item.presenter}</p>
                {item.publishedAs && (
                  <p className="pub__published-as">{item.publishedAs}</p>
                )}
                {(item.poster || item.doi) && (
                  <div className="pub__actions">
                    {item.poster && (
                      <a
                        className="btn btn--outline"
                        href={`${BASE}${item.poster}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Open poster PDF
                      </a>
                    )}
                    {item.doi && (
                      <a
                        className="btn btn--outline"
                        href={`https://doi.org/${item.doi}`}
                        target="_blank"
                        rel="noreferrer"
                      >
                        Published abstract
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
