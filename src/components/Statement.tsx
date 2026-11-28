import { researchIntro } from "../content";
import { useScrollProgress } from "../hooks";
import { Kicker } from "./ui";

// The first overview paragraph fills from grey to ink as it scrolls past.
export default function Statement() {
  const [ref, progress] = useScrollProgress<HTMLParagraphElement>();
  const [lead, rest] = researchIntro.body;
  const words = lead.split(" ");
  const lit = Math.round(progress * words.length);

  return (
    <section className="gutter flex flex-col gap-8 pb-24 pt-30 lg:pb-30 lg:pt-45">
      <Kicker>{researchIntro.kicker}</Kicker>
      <p
        ref={ref}
        className="text-[26px]/[36px] font-semibold tracking-[-0.025em] md:text-[34px]/[46px] lg:text-[40px]/[54px]"
      >
        {words.map((word, index) => (
          <span
            // eslint-disable-next-line react/no-array-index-key
            key={index}
            className={`transition-colors duration-300 ${index < lit ? "text-ink" : "text-[#c5cdc8]"}`}
          >
            {word}{" "}
          </span>
        ))}
      </p>
      <p className="max-w-180 text-lg/[1.7] text-muted lg:text-[19px]/[31px]">
        {rest}
      </p>
    </section>
  );
}
