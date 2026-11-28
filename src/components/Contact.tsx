import glow1 from "../assets/glow/contact-1.svg";
import glow2 from "../assets/glow/contact-2.svg";
import { contact, nav, site } from "../content";
import { Glow, Kicker } from "./ui";

export default function Contact() {
  return (
    <section id="contact" className="gutter flex flex-col gap-10 py-24 lg:py-30">
      <div className="relative flex flex-col items-center gap-8 overflow-hidden rounded-[48px] bg-forest px-6 py-20 text-center md:px-20 md:py-28">
        <div aria-hidden="true" className="absolute inset-0">
          <Glow src={glow1} x="12.5%" y={100} />
          <Glow src={glow2} x="90.2%" y={390} />
        </div>
        <div className="relative flex flex-col items-center gap-8">
          <Kicker dark>{contact.kicker}</Kicker>
          <h2 className="text-5xl/none font-semibold tracking-[-0.04em] text-white md:text-[80px]/[86px]">
            {contact.heading}
          </h2>
          <p className="max-w-180 text-lg/relaxed text-[#cfe2d6] md:text-xl/[31px]">
            {contact.body}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${site.email}`}
              className="glass-dark rounded-full px-8 py-5 text-lg font-semibold text-white transition-colors hover:bg-white/24"
            >
              {site.email}&nbsp; ↗
            </a>
            <a
              href={site.huggingface}
              target="_blank"
              rel="noreferrer"
              className="rounded-full px-8 py-5 text-lg font-semibold text-mint transition-colors hover:text-white"
            >
              Hugging Face&nbsp; ↗
            </a>
          </div>
        </div>
      </div>

      <footer className="flex flex-col justify-between gap-3 text-[15px] text-muted sm:flex-row">
        <span>
          {site.name}. {site.affiliation}.
        </span>
        <nav aria-label="Footer" className="flex flex-wrap gap-5">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-ink">
              {item.label}
            </a>
          ))}
        </nav>
      </footer>
    </section>
  );
}
