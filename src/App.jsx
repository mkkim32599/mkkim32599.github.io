import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Research from "./components/Research.jsx";
import Compare from "./components/Compare.jsx";
import Publications from "./components/Publications.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
import { nav, site } from "./content.js";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#research">
        Skip to content
      </a>

      <Nav />

      <main>
        <Hero />
        <Research />
        <Compare />
        <Publications />
        <Skills />
        <Contact />
      </main>

      <footer className="footer">
        <div className="shell footer__inner">
          <span>
            {site.name}. {site.affiliation}.
          </span>
          <nav aria-label="Footer">
            {nav.map((item, index) => (
              <span key={item.href}>
                {index > 0 && " / "}
                <a href={item.href}>{item.label}</a>
              </span>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
