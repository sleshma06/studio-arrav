import { useEffect, useRef, useState } from "react";
import SmartImage from "./SmartImage";

const FOCUSABLE =
  'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, onClose }) {
  const [active, setActive] = useState(0); // index of the visible gallery image
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const total = project.images.length;

  // Step forward/back and wrap around at the ends.
  const go = (step) => setActive((i) => (i + step + total) % total);

  useEffect(() => {
    //Lock background scroll while the modal is open, restore on close.
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    //Move focus into the dialog.
    closeBtnRef.current?.focus();

    //Keyboard: Escape closes, arrows switch images, Tab is trapped inside.
    const onKeyDown = (e) => {
      if (e.key === "Escape") return onClose();
      if (e.key === "ArrowRight") return setActive((i) => (i + 1) % total);
      if (e.key === "ArrowLeft")
        return setActive((i) => (i - 1 + total) % total);

      if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll(FOCUSABLE);
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);

    // Cleanup runs on close: no leaked listeners, scroll restored.
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, total]);

  const current = project.images[active];

  // Specs shown in the sidebar (Location, Year, Area, Lead Architect)
  const specs = [
    ["Location", project.location],
    ["Year", String(project.year)],
    ["Area", `${project.areaSqFt.toLocaleString("en-IN")} sq.ft.`],
    ["Lead Architect", project.leadArchitect],
  ];

  return (
    // Backdrop. We use mousedown + target check so that dragging a text selection
    // out of the panel doesn't accidentally close the modal.
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/70 p-3 sm:p-6"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="max-h-[92vh] w-full max-w-6xl overflow-y-auto border border-stone bg-limestone"
      >
        {/* Header bar with Close */}
        <div className="flex items-center justify-between border-b border-stone px-5 py-3 md:px-8">
          <p className="meta text-charcoal/60">
            {project.city} • {project.year}
          </p>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            className="meta min-h-11 px-2 transition-colors hover:text-bronze"
          >
            Close
          </button>
        </div>

        <div className="grid md:grid-cols-5">
          {/* Gallery */}
          <div className="border-b border-stone p-5 md:col-span-3 md:border-b-0 md:border-r md:p-8">
            <div className="aspect-[4/3] overflow-hidden border border-stone">
              {/* key=src forces a fresh image (and fresh fallback state) per slide */}
              <SmartImage
                key={current.src}
                src={current.src}
                alt={current.alt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="mt-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() => go(-1)}
                className="meta min-h-11 pr-4 hover:text-bronze"
                aria-label="Previous image"
              >
                ← Prev
              </button>
              <p className="meta text-charcoal/60" aria-live="polite">
                {active + 1} / {total}
              </p>
              <button
                type="button"
                onClick={() => go(1)}
                className="meta min-h-11 pl-4 hover:text-bronze"
                aria-label="Next image"
              >
                Next →
              </button>
            </div>

            {/* Thumbnails: active one gets the bronze indicator */}
            <div className="mt-3 grid grid-cols-3 gap-3">
              {project.images.map((img, i) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setActive(i)}
                  aria-label={`Show image ${i + 1}`}
                  aria-current={i === active}
                  className={`aspect-[4/3] overflow-hidden border-2 transition-colors ${
                    i === active
                      ? "border-bronze"
                      : "border-transparent hover:border-stone"
                  }`}
                >
                  <SmartImage
                    src={img.src}
                    alt={img.alt}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Specs + brief */}
          <div className="p-5 md:col-span-2 md:p-8">
            <h3
              id="modal-title"
              className="font-display text-3xl font-medium leading-tight md:text-4xl"
            >
              {project.title}
            </h3>

            <dl className="mt-8 border-t border-stone">
              {specs.map(([label, value]) => (
                <div
                  key={label}
                  className="flex justify-between gap-6 border-b border-stone py-3"
                >
                  <dt className="meta text-charcoal/60">{label}</dt>
                  <dd className="text-right text-sm">{value}</dd>
                </div>
              ))}
            </dl>

            <h4 className="meta mt-8 text-bronze">Design Brief</h4>
            <p className="mt-3 text-sm leading-relaxed md:text-base">
              {project.brief}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
