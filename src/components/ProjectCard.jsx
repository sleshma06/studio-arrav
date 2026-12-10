import SmartImage from "./SmartImage";

// A <button>, not a clickable <div>, so it is keyboard- and screen-reader friendly.
export default function ProjectCard({ project, onOpen }) {
  return (
    <button
      type="button"
      onClick={(e) => onOpen(project, e.currentTarget)}
      className={`group block w-full text-left ${project.gridClass}`}
      aria-haspopup="dialog"
    >
      <div className={`overflow-hidden border border-stone ${project.aspect}`}>
        <SmartImage
          src={project.images[0].src}
          alt={project.images[0].alt}
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <h3 className="font-display text-2xl font-medium leading-tight md:text-3xl">{project.title}</h3>
        <span className="meta shrink-0 text-bronze transition-opacity group-hover:opacity-60">View</span>
      </div>
      <p className="meta mt-2 text-charcoal/60">
        {project.city} • {project.year}
      </p>
    </button>
  );
}
