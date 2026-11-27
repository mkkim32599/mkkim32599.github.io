import { nav, site } from "../content.js";

export default function Nav() {
  return (
    <header className="nav">
      <div className="shell nav__inner">
        <a className="nav__brand" href="#top">
          <span className="nav__mark" aria-hidden="true">
            MK
          </span>
          {site.name}
        </a>

        <nav className="nav__links" aria-label="Sections">
          {nav.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="btn btn--solid" href={`mailto:${site.email}`}>
          Email me
        </a>
      </div>
    </header>
  );
}
