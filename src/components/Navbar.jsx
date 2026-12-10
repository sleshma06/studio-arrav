import { useEffect, useState } from "react";

const links = [
  { href: "#works", label: "Works" },
  { href: "#philosophy", label: "Philosophy" },
  { href: "#press", label: "Press" },
  { href: "#inquiry", label: "Inquiry" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  // Allow Escape to close the mobile menu (only listens while it is open).
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-stone bg-limestone/95 backdrop-blur-sm">
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10"
      >
        <a href="#top" className="font-display text-2xl font-semibold tracking-wide">
          Studio Aarav
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="meta transition-colors hover:text-bronze">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile toggle: min 44px tap target */}
        <button
          type="button"
          className="meta -mr-2 min-h-11 px-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-stone bg-limestone px-6 pb-4 md:hidden">
          {links.map((l) => (
            <li key={l.href} className="border-b border-stone last:border-b-0">
              <a
                href={l.href}
                onClick={() => setOpen(false)} // close the menu after navigating
                className="block py-4 font-display text-3xl font-medium"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
