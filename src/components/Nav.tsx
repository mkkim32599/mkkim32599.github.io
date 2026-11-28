import { useRef } from "react";
import { nav, site } from "../content";
import { useScrollingDown } from "../hooks";

// Floating glass capsule. From lg it becomes a vertical rail pinned to the
// right edge and stays put. Below lg it sits at the top and slides away while
// scrolling down, coming back on scroll up or focus. Below md the section
// links drop out behind a menu button that opens them as a side panel.
export default function Nav() {
  const hidden = useScrollingDown();
  const menu = useRef<HTMLDivElement>(null);
  const close = () => menu.current?.hidePopover();

  return (
    <header
      className={`fixed inset-x-0 top-4 z-40 flex justify-center px-4 transition-transform duration-300 ease-out max-lg:focus-within:translate-y-0 motion-reduce:transition-none md:top-6 lg:inset-x-auto lg:top-1/2 lg:right-6 lg:-translate-y-1/2 lg:px-0 ${
        hidden ? "max-lg:-translate-y-[calc(100%+2rem)]" : ""
      }`}
    >
      <nav
        aria-label="Sections"
        className="glass flex items-center gap-1 rounded-full p-2 md:p-2.5 lg:flex-col lg:items-stretch lg:rounded-[28px]"
      >
        <a
          href="#top"
          className="whitespace-nowrap px-3 py-2.5 text-base font-semibold md:px-4.5 lg:text-center"
        >
          {site.name}
        </a>
        {nav.map((item) => (
          <a
            key={item.href}
            href={item.href}
            className="hidden whitespace-nowrap px-4 py-2.5 text-[15px] font-medium text-muted transition-colors hover:text-ink md:block lg:text-center"
          >
            {item.label}
          </a>
        ))}
        <a
          href={`mailto:${site.email}`}
          className="whitespace-nowrap rounded-full bg-brand px-5 py-2.75 text-center text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
        >
          Email me
        </a>
        <button
          type="button"
          popoverTarget="mobile-nav"
          aria-label="Open menu"
          className="grid size-11 place-items-center rounded-full text-ink md:hidden"
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
        </button>
      </nav>

      <div
        ref={menu}
        id="mobile-nav"
        popover="auto"
        className="glass fixed inset-auto top-20 right-4 m-0 w-56 rounded-[28px] p-2.5 backdrop:bg-ink/20 md:hidden"
      >
        <nav aria-label="Sections" className="flex flex-col gap-1">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={close}
              className="rounded-full px-4.5 py-3 text-base font-medium text-muted transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
