import Image from "next/image";
import StickerBadge from "@/components/ui/StickerBadge";
import BubbleButton from "@/components/ui/BubbleButton";
import Icon from "@/components/ui/Icon";
import RevealBox from "@/components/ui/RevealBox";
import ParallaxLayer from "@/components/ui/ParallaxLayer";
import InteractiveSticker from "@/components/ui/InteractiveSticker";

/**
 * Hero section at the top of the portfolio page.
 * Left column: quirky sticker badges, display headline, intro bio, CTAs, and stat bar.
 * Right column: framed portrait card with floating stickers and availability pill.
 */
function HeroSection({ data }) {
  if (!data) return null;
  const { badges, statText, portrait } = data;
  const portraitSrc = portrait.imageUrl || portrait.src || "/images/sneha-portrait.jpg";

  return (
    <section className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin py-10 md:py-20 relative overflow-hidden">
      {/* Whimsical Pastel Blush Blur Accent */}
      <div
        aria-hidden="true"
        className="absolute -top-6 -right-6 w-36 h-36 rounded-full bg-bubblegum-light opacity-50 blur-lg pointer-events-none"
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left Column: Intro Copy & CTAs */}
        <RevealBox className="lg:col-span-7 flex flex-col items-start">
          {/* Sticker Pill Badges (click to pop) */}
          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <InteractiveSticker>
              <StickerBadge
                emoji={badges[0].emoji}
                variant="pink"
                className="uppercase rotate-[-1.5deg] hover:rotate-0 transition-transform"
              >
                {badges[0].text}
              </StickerBadge>
            </InteractiveSticker>

            <InteractiveSticker>
              <StickerBadge
                emoji={badges[1].emoji}
                variant="mint"
                className="rotate-[1deg]"
              >
                {badges[1].text}
              </StickerBadge>
            </InteractiveSticker>

            <InteractiveSticker>
              <StickerBadge
                emoji={badges[2].emoji}
                variant="neutral"
                className="font-semibold"
              >
                {badges[2].text}
              </StickerBadge>
            </InteractiveSticker>
          </div>

          {/* Display Heading */}
          <h1 className="font-display font-extrabold text-4xl sm:text-5xl lg:text-6xl text-on-surface mb-5 leading-[1.1] tracking-tight">
            Building{" "}
            <span className="text-bubblegum-pink underline decoration-wavy decoration-bubblegum-pink/50">
              resilient
            </span>{" "}
            web apps &amp; thoughtful software.
          </h1>

          {/* Bio Paragraph */}
          <p className="font-body-lg text-base sm:text-lg text-on-surface-variant max-w-xl mb-7 leading-relaxed">
            Hi, I&apos;m{" "}
            <strong className="text-on-surface font-bold bg-bubblegum-light px-1.5 py-0.5 rounded-md border border-outline-variant">
              Sneha Acharya
            </strong>
            . I&apos;m a full-stack developer building modern web applications
            with{" "}
            <span className="font-semibold text-primary">
              React, Next.js, NestJS, PostgreSQL, and Tailwind CSS
            </span>
            . Grounded in an analytical QA background and transitioning into
            full-time development, I handle edge-cases thoroughly and craft
            interfaces that feel effortless to use.
          </p>

          {/* Primary & Secondary CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <BubbleButton href="#selected-works" variant="primary">
              <span>Explore Selected Work</span>
              <Icon
                name="arrowDown"
                className="w-[18px] h-[18px] group-hover:translate-y-1 transition-transform"
              />
            </BubbleButton>

            <BubbleButton href="#contact" variant="secondary">
              <span>View Contact Details</span>
              <span aria-hidden="true">💌</span>
            </BubbleButton>
          </div>

          {/* Mini Stat Bar */}
          <div className="mt-8 flex items-center gap-3 pt-6 border-t border-outline-variant/60 w-full">
            <span className="w-6 h-6 rounded-full bg-bubblegum-pink text-[11px] text-white flex items-center justify-center font-bold shrink-0">
              100
            </span>
            <p className="font-label-sm text-xs font-semibold text-on-surface-variant uppercase tracking-wider">
              {statText}
            </p>
          </div>
        </RevealBox>

        {/* Right Column: Portrait Card & Floating Layered Stickers */}
        <RevealBox delayMs={120} className="lg:col-span-5 relative">
          {/* Top-Right Parallax Sticker */}
          <ParallaxLayer
            depth={20}
            className="hidden sm:block absolute -top-4 -right-2 z-20"
          >
            <InteractiveSticker>
              <div className="flex items-center gap-1.5 bg-white border-2 border-bubblegum-pink px-4 py-1.5 rounded-full pop-shadow rotate-3 hover:rotate-0 transition-transform">
                <span className="font-label-md text-xs font-bold text-bubblegum-hot uppercase">
                  {portrait.topSticker.text}
                </span>
              </div>
            </InteractiveSticker>
          </ParallaxLayer>

          {/* Bottom-Left Mint Parallax Sticker */}
          <ParallaxLayer
            depth={-16}
            className="hidden sm:block absolute -bottom-3 -left-3 z-20"
          >
            <InteractiveSticker>
              <div className="flex items-center gap-1.5 bg-secondary-container border-2 border-secondary px-3 py-1 rounded-full pop-shadow-mint -rotate-3 hover:rotate-0 transition-transform">
                <span className="font-label-md text-[11px] font-bold text-on-secondary-container">
                  {portrait.bottomSticker.text}
                </span>
              </div>
            </InteractiveSticker>
          </ParallaxLayer>

          {/* Framed Portrait Card */}
          <div className="bg-white p-4 rounded-3xl border-[3px] border-bubblegum-pink/40 pop-card-shadow spring-card relative group">
            <div className="overflow-hidden rounded-2xl bg-surface-container aspect-[3/4] relative border border-outline-variant">
              <Image
                src={portraitSrc}
                alt={portrait.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-bubble-dark/25 via-transparent to-transparent pointer-events-none"
              />
            </div>

            {/* Location & Availability Row */}
            <div className="mt-4 flex items-center justify-between gap-2 px-1">
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-full bg-secondary-container border-2 border-secondary animate-pulse shrink-0"
                />
                <span className="font-label-sm text-xs text-on-surface font-semibold">
                  {portrait.location}
                </span>
              </div>
              <span aria-hidden="true" className="text-bubblegum-pink text-base font-bold">
                🌸
              </span>
            </div>
          </div>
        </RevealBox>
      </div>
    </section>
  );
}

export default HeroSection;
