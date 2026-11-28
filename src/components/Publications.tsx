import { useState } from "react";
import { manuscripts, presentations } from "../content";
import { useInView } from "../hooks";
import { Authors, Heading, Kicker } from "./ui";

const BASE = import.meta.env.BASE_URL;

type Filter = "all" | "manuscripts" | "presentations";

const filters: { key: Filter; label: string; count: number }[] = [
  {
    key: "all",
    label: "All",
    count: manuscripts.length + presentations.length,
  },
  {
    key: "manuscripts",
    label: "Manuscripts under review",
    count: manuscripts.length,
  },
  {
    key: "presentations",
    label: "Conference presentations",
    count: presentations.length,
  },
];

function Summary({ paragraphs, id }: { paragraphs: string[]; id: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="pt-2">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((value) => !value)}
        className="flex items-center gap-1.5 text-[15px] font-semibold text-brand"
      >
        {open ? "Hide research summary" : "Read the research summary"}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          className={`transition-transform ${open ? "rotate-180" : ""}`}
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      {open && (
        <div
          id={id}
          className="mt-4 flex flex-col gap-4 rounded-3xl bg-mist p-6 text-base/7"
        >
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)}>{paragraph}</p>
          ))}
        </div>
      )}
    </div>
  );
}

function Chip({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="whitespace-nowrap rounded-full bg-brand-tint px-3.5 py-2 text-sm font-semibold text-brand transition-colors hover:bg-[#d6eadd]"
    >
      {children}&nbsp;↗
    </a>
  );
}

// Authors and links form a header line; the body below runs the full width
// of the content column, never under the author-role tag.
function Row({
  tag,
  authors,
  children,
  links,
}: {
  tag: string;
  authors?: string | null;
  children: React.ReactNode;
  links?: React.ReactNode;
}) {
  const header = authors || links;

  // Tag, authors and links share one line, centered vertically. Without a
  // header line the tag sits level with the title instead.
  return (
    <article className="grid gap-3 border-t border-divider py-8 first:border-t-0 md:grid-cols-[7.5rem_1fr] md:gap-x-8 md:gap-y-4">
      <p
        className={`text-[15px] font-semibold ${header ? "md:self-center" : "md:pt-1.5"} ${tag === "First author" ? "text-brand" : "text-muted"}`}
      >
        {tag}
      </p>
      {header && (
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-6">
          {authors ? <Authors value={authors} /> : <span />}
          {links && (
            <div className="flex shrink-0 flex-wrap gap-2">{links}</div>
          )}
        </div>
      )}
      <div className="flex min-w-0 flex-col gap-1.5 md:col-start-2">
        {children}
      </div>
    </article>
  );
}

function Group({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  const [ref, seen] = useInView<HTMLDivElement>();

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-4 transition duration-700 motion-reduce:transition-none ${
        seen ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"
      }`}
    >
      <h3 className="text-[15px] font-semibold uppercase tracking-[0.06em] text-muted">
        {title}
      </h3>
      <div className="rounded-[36px] bg-white px-6 py-3 shadow-card md:px-10">
        {children}
      </div>
    </div>
  );
}

const titleClass =
  "text-lg/[27px] font-semibold tracking-[-0.01em] md:text-[22px]/[31px]";

export default function Publications() {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <section
      id="publications"
      className="gutter flex flex-col gap-12 bg-mist py-30 lg:py-40"
    >
      <div className="flex flex-col gap-4">
        <Kicker>Publications</Kicker>
        <Heading>Manuscripts and presentations</Heading>
        <p className="max-w-180 text-lg/[1.7] text-muted">
          Both manuscripts are under revision and not public yet, so each one
          carries a plain-language summary instead of a link. Every conference
          abstract is published and linked by DOI, and most are also available
          as the original poster PDF.
        </p>
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter publications"
      >
        {filters.map((item) => (
          <button
            key={item.key}
            type="button"
            aria-pressed={filter === item.key}
            onClick={() => setFilter(item.key)}
            className={`rounded-full px-4.5 py-2.5 text-[15px] font-semibold transition-colors ${
              filter === item.key
                ? "bg-brand text-white"
                : "bg-white text-muted hover:text-ink"
            }`}
          >
            {item.label}&nbsp; {item.count}
          </button>
        ))}
      </div>

      {filter !== "presentations" && (
        <Group title="Manuscripts under review">
          {manuscripts.map((item, index) => (
            <Row key={item.title} tag={item.tag} authors={item.authors}>
              <h4 className={titleClass}>{item.title}</h4>
              <p className="text-base italic text-muted">{item.venue}</p>
              <p className="text-base font-medium">{item.status}</p>
              {item.note && (
                <p className="text-base/[25px] text-muted">{item.note}</p>
              )}
              <Summary paragraphs={item.summary} id={`summary-${index}`} />
            </Row>
          ))}
        </Group>
      )}

      {filter !== "manuscripts" && (
        <Group title="Conference presentations">
          {presentations.map((item) => (
            <Row
              key={item.title + item.venue}
              tag={item.tag}
              authors={item.authors}
              links={
                (item.poster || item.doi) && (
                  <>
                    {item.poster && (
                      <Chip href={`${BASE}${item.poster}`}>
                        Open poster PDF
                      </Chip>
                    )}
                    {item.doi && (
                      <Chip href={`https://doi.org/${item.doi}`}>
                        Published abstract
                      </Chip>
                    )}
                  </>
                )
              }
            >
              <h4 className={titleClass}>{item.title}</h4>
              <p className="text-base/[25px] text-muted">{item.venue}</p>
              <p className="text-base font-medium">{item.presenter}</p>
              {item.publishedAs && (
                <p className="text-base/[25px] text-muted">
                  {item.publishedAs}
                </p>
              )}
            </Row>
          ))}
        </Group>
      )}
    </section>
  );
}
