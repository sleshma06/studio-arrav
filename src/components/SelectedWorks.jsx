import { useCallback, useRef, useState } from "react";
import { projects } from "../data/projects";
import ProjectCard from "./ProjectCard";
import ProjectModal from "./ProjectModal";

export default function SelectedWorks() {
  const [selected, setSelected] = useState(null); // the project open in the modal, or null
  const triggerRef = useRef(null); // remembers which card opened the modal

  const handleOpen = (project, triggerEl) => {
    triggerRef.current = triggerEl;
    setSelected(project);
  };

  // useCallback keeps this function stable so the modal's effect doesn't re-run needlessly.
  const handleClose = useCallback(() => {
    setSelected(null);
    triggerRef.current?.focus(); // return focus to the card the user clicked
  }, []);

  return (
    <section id="works" className="scroll-mt-16 mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36">
      <div className="mb-14 flex items-end justify-between border-b border-stone pb-6 md:mb-20">
        <h2 className="font-display text-4xl font-medium md:text-6xl">Selected Works</h2>
        <p className="meta hidden text-charcoal/60 sm:block">2022 — 2025</p>
      </div>

      {/* 12-column editorial grid: cards differ in width, ratio and offset */}
      <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12 md:gap-y-12">
        {projects.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={handleOpen} />
        ))}
      </div>

      {/* key=project.id remounts the modal for each project, which resets the gallery to image 1 */}
      {selected && <ProjectModal key={selected.id} project={selected} onClose={handleClose} />}
    </section>
  );
}
