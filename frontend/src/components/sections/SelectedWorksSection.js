import { SELECTED_WORKS_DATA } from "@/data/portfolioData";
import StickerBadge from "@/components/ui/StickerBadge";
import ProjectCard from "@/components/ui/ProjectCard";
import RevealBox from "@/components/ui/RevealBox";

/**
 * Section 02: Selected Projects & Impact (#selected-works).
 * Displays a responsive 2x2 grid of featured QA & full-stack engineering cards
 * followed by a compact strip for reporting and deployment tools.
 */
function SelectedWorksSection() {
  const { badge, title, periodBadge, projects, otherTools } =
    SELECTED_WORKS_DATA;

  return (
    <section
      id="selected-works"
      className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin py-16 md:py-24"
    >
      {/* Section Header Row */}
      <RevealBox className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <StickerBadge
            emoji={badge.emoji}
            variant="lightPink"
            className="font-label-sm uppercase tracking-wider mb-3"
          >
            {badge.text}
          </StickerBadge>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-on-surface">
            {title}
          </h2>
        </div>

        <StickerBadge
          emoji={periodBadge.emoji}
          variant="pink"
          className="font-label-sm px-3.5 py-1.5 self-start md:self-auto"
        >
          {periodBadge.text}
        </StickerBadge>
      </RevealBox>

      {/* 2-Column Project Card Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {projects.map((project) => (
          <RevealBox key={project.id} delayMs={project.delayMs} className="h-full">
            <ProjectCard project={project} />
          </RevealBox>
        ))}
      </div>

      {/* Compact Other Tools Strip */}
      <RevealBox delayMs={250} className="mt-8">
        <div className="bg-white p-5 sm:p-6 rounded-2xl border-2 border-outline-variant pop-shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2 shrink-0">
            <span aria-hidden="true" className="text-base">
              🛠️
            </span>
            <span className="font-label-sm text-xs uppercase tracking-wider text-bubblegum-hot font-bold">
              Other Tools &amp; Workflow
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            {otherTools.map((group) => (
              <div key={group.id} className="flex flex-wrap items-center gap-2">
                <span className="font-label-sm text-xs font-semibold text-on-surface-variant">
                  {group.emoji} {group.label}:
                </span>
                {group.tools.map((tool) => (
                  <span
                    key={tool}
                    className="font-label-sm text-xs font-semibold text-bubble-dark bg-marshmallow px-3 py-1 rounded-full border border-outline-variant"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </RevealBox>
    </section>
  );
}

export default SelectedWorksSection;
