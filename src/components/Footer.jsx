export default function Footer() {
  return (
    <footer className="border-t border-stone">
      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-6 py-12 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="font-display text-3xl font-semibold">Studio Aarav</p>
          <p className="meta mt-2 text-charcoal/60">Bengaluru • Goa</p>
        </div>
        <div className="text-sm leading-relaxed md:text-right">
          <a href="mailto:studio@studioaarav.in" className="hover:text-bronze">
            studio@studioaarav.in
          </a>
          <p className="meta mt-3 text-charcoal/60">
            © {new Date().getFullYear()} Studio Aarav
          </p>
        </div>
      </div>
    </footer>
  );
}
