import Icon from "@/components/ui/Icon";

const TONE_STYLES = {
  pink: {
    cornerOrb: "bg-bubblegum-light/60",
    categoryPill:
      "text-bubblegum-hot bg-bubblegum-light border-outline-variant",
  },
  mint: {
    cornerOrb: "bg-secondary-container/50",
    categoryPill:
      "text-secondary bg-secondary-container/70 border-secondary",
  },
};

function renderHighlightedText(description, highlight) {
  if (!highlight || !description.includes(highlight)) {
    return description;
  }

  const [before, ...rest] = description.split(highlight);
  const after = rest.join(highlight);

  return (
    <>
      {before}
      <strong className="text-bubblegum-pink font-bold">{highlight}</strong>
      {after}
    </>
  );
}

/**
 * Reusable portfolio project card with neo-sticker hover elevation,
 * corner emoji bubble, category pill, and tech-stack tag chips.
 */
function ProjectCard({ project }) {
  const { category, emoji, tone, title, description, highlight, tags } = project;
  const styles = TONE_STYLES[tone] || TONE_STYLES.pink;

  return (
    <article className="group bg-white p-6 sm:p-7 rounded-3xl border-2 border-outline-variant hover:border-bubblegum-pink pop-card-shadow spring-card flex flex-col justify-between min-h-[340px] h-full relative overflow-hidden">
      {/* Decorative Corner Bubble */}
      <div
        aria-hidden="true"
        className={`absolute -right-3 -top-3 w-20 h-20 rounded-full flex items-center justify-center text-2xl group-hover:scale-110 transition-transform ${styles.cornerOrb}`}
      >
        {emoji}
      </div>

      {/* Top Metadata & Project Copy */}
      <div className="relative z-10">
        <div className="flex items-center justify-between gap-3 mb-4 pr-12 sm:pr-10">
          <span
            className={`font-label-sm text-xs font-bold tracking-wider uppercase px-2.5 py-1 rounded-full border ${styles.categoryPill}`}
          >
            {category}
          </span>

          <span
            aria-hidden="true"
            className="w-9 h-9 rounded-full bg-marshmallow border border-bubblegum-pink flex items-center justify-center text-bubblegum-pink group-hover:bg-bubblegum-pink group-hover:text-white transition-all shrink-0"
          >
            <Icon name="arrowRight" className="w-[18px] h-[18px]" />
          </span>
        </div>

        <h3 className="font-display font-bold text-2xl text-on-surface mb-3 group-hover:text-primary transition-colors">
          {title}
        </h3>

        <p className="font-body-md text-sm text-on-surface-variant mb-6 leading-relaxed">
          {renderHighlightedText(description, highlight)}
        </p>
      </div>

      {/* Tech Stack Tags */}
      <div className="flex flex-wrap gap-2 pt-3 border-t border-outline-variant/60 relative z-10">
        {tags.map((tag) => (
          <span
            key={tag}
            className="font-label-sm text-xs font-semibold text-bubble-dark bg-marshmallow px-3 py-1 rounded-full border border-outline-variant hover:border-bubblegum-pink tag-pop"
          >
            {tag}
          </span>
        ))}
      </div>
    </article>
  );
}

export default ProjectCard;
