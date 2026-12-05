import { RESUME_DATA } from "@/data/portfolioData";
import StickerBadge from "@/components/ui/StickerBadge";
import RevealBox from "@/components/ui/RevealBox";

function ResumeSection() {
  const { badge, title, subtitle, highlightPill, roles, skillPillars } =
    RESUME_DATA;

  return (
    <section
      id="resume"
      className="w-full bg-surface-container-low py-16 md:py-24 border-y-2 border-outline-variant"
    >
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          <RevealBox className="lg:col-span-4">
            <StickerBadge
              variant="section"
              className="font-label-sm uppercase tracking-wider mb-3"
            >
              {badge.text}
            </StickerBadge>

            <h2 className="font-display font-extrabold text-3xl text-on-surface mb-3">
              {title}
            </h2>

            <p className="font-body-md text-sm text-on-surface-variant mb-4 leading-relaxed">
              {subtitle}
            </p>

            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-outline-variant pop-shadow-sm text-xs font-bold text-on-surface">
              {highlightPill}
            </span>
          </RevealBox>

          <RevealBox delayMs={100} className="lg:col-span-8 flex flex-col gap-4">
            {roles.map((role) => (
              <article
                key={role.id}
                className="bg-white p-6 sm:p-7 rounded-2xl border-2 border-bubblegum-pink pop-shadow spring-card flex flex-col sm:flex-row sm:items-baseline justify-between gap-4"
              >
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <h3 className="font-display font-bold text-xl text-on-surface">
                      {role.title}
                    </h3>
                    {role.status ? (
                      <span className="text-xs bg-secondary-container text-on-secondary-container border border-secondary px-2.5 py-0.5 rounded-full font-label-sm font-bold">
                        {role.status}
                      </span>
                    ) : null}
                  </div>

                  <p className="font-body-md text-sm font-semibold text-bubblegum-hot">
                    {role.organization}
                  </p>

                  <p className="font-body-md text-sm text-on-surface-variant mt-1 leading-relaxed">
                    {role.summary}
                  </p>
                </div>

                <span className="font-label-sm text-xs text-bubblegum-hot font-bold shrink-0 self-start sm:self-auto bg-bubblegum-light px-3 py-1.5 rounded-full border border-outline-variant whitespace-nowrap">
                  {role.period}
                </span>
              </article>
            ))}
          </RevealBox>
        </div>

        {/* Bottom Row: 3 Skills Pillars */}
        <RevealBox
          delayMs={150}
          className="pt-10 border-t-2 border-outline-variant/60 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {skillPillars.map((pillar) => (
            <article
              key={pillar.id}
              className="bg-white p-6 rounded-2xl border-2 border-outline-variant hover:border-bubblegum-pink pop-shadow-sm spring-card"
            >
              <h3 className="font-label-sm text-xs uppercase tracking-wider text-bubblegum-hot font-bold mb-2">
                {pillar.title}
              </h3>

              <p className="font-body-md text-sm text-on-surface leading-relaxed font-medium">
                {pillar.skills}
              </p>
            </article>
          ))}
        </RevealBox>
      </div>
    </section>
  );
}

export default ResumeSection;
