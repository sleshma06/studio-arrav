import { pressItems } from "../data/projects";

export default function PressAwards() {
  return (
    <section id="press" className="scroll-mt-16 border-t border-stone">
      <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36">
        <h2 className="font-display text-4xl font-medium md:text-6xl">Press &amp; Awards</h2>

        {/* Compact hairline list: year / source / title / type */}
        <ul className="mt-12 border-b border-stone">
          {pressItems.map((item) => (
            <li
              key={`${item.year}-${item.source}`}
              className="grid grid-cols-[4rem_1fr] gap-x-4 gap-y-1 border-t border-stone py-5 md:grid-cols-[6rem_1fr_1.5fr_6rem] md:items-baseline"
            >
              <span className="meta text-charcoal/60">{item.year}</span>
              <span className="font-display text-xl font-medium md:text-2xl">{item.source}</span>
              <span className="col-start-2 text-sm md:col-start-auto md:text-base">{item.title}</span>
              <span className="meta col-start-2 text-bronze md:col-start-auto md:text-right">{item.kind}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
