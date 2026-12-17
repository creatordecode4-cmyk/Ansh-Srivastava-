import { site } from "@/data/site";
import Icon from "./Icons";

export default function Stats() {
  // 3 stats sit in one row everywhere; 4 stats use 2x2 on phones and 4 in a row on desktop.
  const three = site.stats.length === 3;
  return (
    <section
      aria-label="Quick facts"
      className={`glass grid rounded-2xl ${three ? "grid-cols-3" : "grid-cols-2 md:grid-cols-4"}`}
    >
      {site.stats.map((s, i) => {
        const borders = three
          ? i > 0
            ? "border-l border-white/10"
            : ""
          : `${i % 2 === 1 ? "border-l border-white/10" : ""} ${i >= 2 ? "border-t border-white/10 md:border-t-0" : ""} ${
              i === 2 ? "md:border-l" : ""
            }`;
        return (
          <div
            key={s.label}
            data-reveal
            style={{ "--reveal-delay": `${i * 80}ms` }}
            className={`flex flex-col items-center px-3 py-6 text-center md:py-8 ${borders}`}
          >
            <Icon name={s.icon} className="mb-3 h-6 w-6 text-white/70" />
            <p className="text-metal text-3xl font-light sm:text-4xl">{s.value}</p>
            <p className="eyebrow mt-2 !text-[0.62rem]">{s.label}</p>
          </div>
        );
      })}
    </section>
  );
}
