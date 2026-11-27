import { contact, site } from "../content.js";

export default function Contact() {
  return (
    <section className="section section--dark" id="contact">
      <div className="shell contact">
        <p className="kicker">{contact.kicker}</p>
        <h2>{contact.heading}</h2>
        <p>{contact.body}</p>

        <div className="contact__actions">
          <a className="btn btn--light" href={`mailto:${site.email}`}>
            Email me
          </a>
          <a
            className="btn btn--ghost"
            href={site.huggingface}
            target="_blank"
            rel="noreferrer"
          >
            Hugging Face
          </a>
        </div>

        <a className="contact__email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
      </div>
    </section>
  );
}
