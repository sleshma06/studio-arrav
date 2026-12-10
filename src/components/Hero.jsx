export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-[560px] h-svh items-end bg-charcoal pt-16">
      {/* Full-bleed image. If the file is missing, the charcoal background shows. */}
      <img
        src={`${import.meta.env.BASE_URL}images/hero.webp`}
        alt="Laterite and timber house in afternoon light"
        className="absolute inset-0 h-full w-full object-cover"
        onError={
          (e) => (e.currentTarget.style.display = "none")
        }
      />
      {/* Soft scrim so the text stays legible on any photo */}
      <div className="absolute inset-0 bg-linear-to-t from-charcoal/70 via-charcoal/10 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-6 pb-12 md:px-10 md:pb-20">
        <p className="meta mb-5 text-limestone/80">Bengaluru • Goa • Residential Architecture</p>
        <h1 className="max-w-3xl font-display text-5xl font-medium leading-[1.05] text-limestone text-balance md:text-7xl">
          Quiet houses, drawn with light and local stone.
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-limestone/85 md:text-base">
          Studio Aarav designs homes and small hospitality spaces in Karnataka and Goa. We work with
          few materials, long timelines and the climate of each site.
        </p>
        <a href="#works" className="meta mt-8 inline-block border-b border-limestone pb-1 text-limestone transition-colors hover:border-stone hover:text-stone">
          Selected Works
        </a>
      </div>
    </section>
  );
}
