import glow1 from "../assets/glow/about-1.svg";
import glow2 from "../assets/glow/about-2.svg";
import { hero, projects, site } from "../content";
import { useParallax } from "../hooks";
import { Glow, Kicker } from "./ui";

const link = projects[0].link!;

const facts = [
  { label: "Affiliation", value: site.affiliation },
  { label: "Role", value: site.role },
  {
    label: "Email",
    value: <a href={`mailto:${site.email}`}>{site.email.replace("@", "@\u200b")}</a>,
  },
  {
    label: "Hugging Face",
    value: (
      <a href={link.href} target="_blank" rel="noreferrer">
        {link.label}
      </a>
    ),
  },
];

export default function About() {
  const photo = useParallax<HTMLDivElement>(-0.1);

  return (
    <section className="gutter grid items-start gap-12 overflow-clip py-30 lg:grid-cols-[440px_1fr] lg:gap-20 lg:py-40">
      <div
        ref={photo}
        className="relative mx-auto aspect-[44/54] w-full max-w-110 overflow-hidden rounded-[40px] bg-linear-to-b from-[#cfe6d6] to-[#1e7a47]"
      >
        {hero.photoSrc ? (
          <img
            src={hero.photoSrc}
            alt={hero.photoAlt}
            className="absolute inset-0 size-full object-cover"
          />
        ) : (
          <>
            <Glow src={glow1} x="86.4%" y={40} />
            <Glow src={glow2} x="9.1%" y={520} />
            <p className="glass absolute left-6 top-6 rounded-full bg-white/62 px-4 py-2.5 text-sm font-medium">
              Photo goes here
            </p>
          </>
        )}
        <div className="glass absolute inset-x-6 bottom-6 flex flex-col gap-1 rounded-3xl bg-white/62 px-6 py-5">
          <p className="text-[22px] font-semibold tracking-[-0.01em]">
            {site.name}
          </p>
          <p className="text-[15px] text-muted">{site.university}</p>
        </div>
      </div>

      <div className="flex flex-col gap-6">
        <Kicker>About</Kicker>
        {hero.intro.map((paragraph) => (
          <p
            key={paragraph.slice(0, 40)}
            className="text-lg/[1.7] text-muted lg:text-[19px]/[31px]"
          >
            {paragraph}
          </p>
        ))}
        <dl className="grid gap-4 pt-2 sm:grid-cols-2">
          {facts.map((fact) => (
            <div
              key={fact.label}
              className="flex flex-col gap-1.5 rounded-3xl bg-mist px-6 py-5.5"
            >
              <dt className="text-sm text-muted">{fact.label}</dt>
              <dd className="break-words text-lg/[26px] font-semibold [&_a]:underline [&_a]:decoration-line [&_a]:underline-offset-4 [&_a:hover]:decoration-brand">
                {fact.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
