import { nav, site } from "../content";
import { useScrollingDown } from "../hooks";

// Floating glass capsule. Below md the section links drop out and only the
// name and the email button stay, as in the 390px frame of the design.
// It slides away while scrolling down so it never covers what you are
// reading, and comes back as soon as you scroll up or tab into it.
export default function Nav() {
  const hidden = useScrollingDown();

  return (
    <header
      className={`fixed inset-x-0 top-4 z-40 flex justify-center px-4 transition-transform duration-300 ease-out focus-within:translate-y-0 motion-reduce:transition-none md:top-6 ${
        hidden ? "-translate-y-[calc(100%+2rem)]" : ""
      }`}
    >
      <nav
        aria-label="Sections"
        className="glass flex items-center gap-1 rounded-full p-2 md:p-2.5"
      >
        <a
          href="#top"
          className="whitespace-nowrap px-3 py-2.5 text-base font-semibold md:px-4.5"
        >
          {site.name}
        </a>
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="hidden whitespace-nowrap px-4 py-2.5 text-[15px] font-medium text-muted transition-colors hover:text-ink md:block"
          >
            {item.label}
          </a>
        ))}
        <a
          href={`mailto:${site.email}`}
          className="whitespace-nowrap rounded-full bg-brand px-5 py-2.75 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          Email me
        </a>
      </nav>
    </header>
  );
}
