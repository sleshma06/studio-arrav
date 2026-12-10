// Three principles as numbered hairline rows (deliberately NOT an icon-in-circle grid).
const principles = [
  {
    n: "01",
    title: "Materiality",
    text: "We build with what the site already gives us: laterite in Goa, lime-washed brick in Bengaluru, timber from certified sources. Materials are left to age, not finished to hide it.",
  },
  {
    n: "02",
    title: "Light",
    text: "A room is drawn from the way light enters it at four in the afternoon. Courtyards, deep eaves and perforated screens do the work that curtains and cooling usually do.",
  },
  {
    n: "03",
    title: "Sustainability",
    text: "Cross-ventilation first, machines last. We reuse salvaged tile and timber where we can, favour local labour and masonry, and size houses to how families actually live.",
  },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="scroll-mt-16 border-t border-stone">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-24 md:grid-cols-12 md:gap-10 md:px-10 md:py-36">
        <div className="md:col-span-5">
          <p className="meta text-bronze">Design Philosophy</p>
          <blockquote className="mt-6 font-display text-3xl font-medium leading-snug text-balance md:text-5xl">
            “A house should feel settled the day you move in, and better ten monsoons later.”
          </blockquote>
          <p className="meta mt-6 text-charcoal/60">Aarav Menon, Founding Architect</p>
        </div>

        <ol className="md:col-span-7 md:col-start-6">
          {principles.map((p) => (
            <li key={p.n} className="grid grid-cols-[3rem_1fr] gap-4 border-t border-stone py-8 last:border-b md:grid-cols-[4rem_1fr]">
              <span className="meta pt-2 text-bronze">{p.n}</span>
              <div>
                <h3 className="font-display text-2xl font-medium md:text-3xl">{p.title}</h3>
                <p className="mt-3 max-w-xl text-sm leading-relaxed md:text-base">{p.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
