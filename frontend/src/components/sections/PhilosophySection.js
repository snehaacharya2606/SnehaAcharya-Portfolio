import { PHILOSOPHY_DATA } from "@/data/portfolioData";
import StickerBadge from "@/components/ui/StickerBadge";
import RevealBox from "@/components/ui/RevealBox";

const ICON_TONE_CLASSES = {
  pink: "bg-bubblegum-light border-outline-variant",
  mint: "bg-secondary-container/60 border-secondary/30",
};

/**
 * Section 01: Vision & Philosophy (#vision).
 * Showcases the transition from analytical QA into full-stack engineering
 * through an asymmetric 12-column editorial layout, a featured quote card,
 * and two supporting mindset pillar cards.
 */
function PhilosophySection() {
  const { badge, title, subtitle, quote, pillars } = PHILOSOPHY_DATA;

  return (
    <section
      id="vision"
      className="w-full bg-surface-container-low py-16 md:py-24 border-y-2 border-outline-variant relative"
    >
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Section Badge & Summary */}
          <RevealBox className="lg:col-span-4">
            <StickerBadge
              emoji={badge.emoji}
              variant="section"
              className="font-label-sm uppercase tracking-wider mb-3"
            >
              {badge.text}
            </StickerBadge>

            <h2 className="font-display font-bold text-2xl text-on-surface">
              {title}
            </h2>

            <p className="font-body-md text-on-surface-variant mt-2 lg:max-w-xs leading-relaxed">
              {subtitle}
            </p>
          </RevealBox>

          {/* Right Column: Featured Quote + 2 Mindset Pillar Cards */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <RevealBox className="bg-white p-6 md:p-8 rounded-3xl border-2 border-bubblegum-pink pop-shadow relative">
              <span
                aria-hidden="true"
                className="text-3xl sm:text-4xl absolute -top-5 -left-2 sm:-left-3 bg-secondary-container px-2 py-0.5 rounded-full border border-secondary shadow-sm"
              >
                {quote.emoji}
              </span>

              <blockquote className="font-display font-bold text-2xl sm:text-3xl text-on-surface leading-snug pt-2">
                {quote.text}
              </blockquote>
            </RevealBox>

            <RevealBox
              delayMs={200}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {pillars.map((pillar) => {
                const iconToneClass =
                  ICON_TONE_CLASSES[pillar.tone] || ICON_TONE_CLASSES.pink;

                return (
                  <article
                    key={pillar.id}
                    className="bg-white p-6 rounded-2xl border-2 border-outline-variant hover:border-bubblegum-pink pop-shadow-sm transition-all"
                  >
                    <div
                      aria-hidden="true"
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-xl mb-3 border ${iconToneClass}`}
                    >
                      {pillar.emoji}
                    </div>

                    <h3 className="font-display font-bold text-xl text-on-surface mb-2">
                      {pillar.title}
                    </h3>

                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed">
                      {pillar.description}
                    </p>
                  </article>
                );
              })}
            </RevealBox>
          </div>
        </div>
      </div>
    </section>
  );
}

export default PhilosophySection;
