import { CONTACT_DATA } from "@/data/portfolioData";
import StickerBadge from "@/components/ui/StickerBadge";
import Icon from "@/components/ui/Icon";
import RevealBox from "@/components/ui/RevealBox";

/**
 * Section 04: Contact (#contact).
 * Displays direct email/phone contact pills, external social links,
 * and a live availability status badge over a decorative corner bubble.
 */
function ContactSection() {
  const {
    badge,
    description,
    email,
    phoneDisplay,
    phoneHref,
    socials,
  } = CONTACT_DATA;

  return (
    <section
      id="contact"
      className="w-full max-w-7xl mx-auto px-margin-mobile md:px-margin py-16 md:py-24 relative overflow-hidden"
    >
      {/* Decorative Pastel Blush Bubble in Corner */}
      <div
        aria-hidden="true"
        className="absolute -right-16 -bottom-16 w-80 h-80 rounded-full bubble-gloss opacity-60 blur-md pointer-events-none -z-10 animate-bubble-float"
      />

      <RevealBox className="flex flex-col items-start max-w-3xl relative z-10">
        <StickerBadge
          variant="section"
          className="font-label-sm uppercase tracking-wider mb-4 px-3.5"
        >
          {badge.text}
        </StickerBadge>

        <h2 className="font-display font-extrabold text-4xl sm:text-5xl text-on-surface mb-5 leading-tight">
          Let&apos;s build reliable,{" "}
          <span className="text-bubblegum-pink">beautiful</span> things together.
        </h2>

        <p className="font-body-lg text-base sm:text-lg text-on-surface-variant mb-8 leading-relaxed">
          {description}
        </p>

        {/* Primary Direct Contact Links */}
        <div className="flex flex-wrap items-center gap-3 w-full mb-6">
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-2 bg-bubblegum-pink text-white px-6 py-3.5 rounded-full font-label-md text-sm font-bold pop-shadow hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px] transition-all duration-200 max-w-full break-all sm:break-normal"
          >
            <Icon name="mail" className="w-4 h-4 shrink-0" />
            <span>{email}</span>
            <Icon name="northEast" className="w-4 h-4 shrink-0" />
          </a>

          <a
            href={phoneHref}
            className="inline-flex items-center gap-2 bg-white text-on-surface border-2 border-outline-variant px-5 py-3.5 rounded-full font-label-md text-sm font-bold pop-shadow-sm hover:border-bubblegum-pink transition-all duration-200"
          >
            <Icon name="phone" className="w-4 h-4 text-bubblegum-pink shrink-0" />
            <span>{phoneDisplay}</span>
          </a>
        </div>

        {/* Social Links & Availability Pill */}
        <div className="flex flex-wrap items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-on-surface px-5 py-2.5 rounded-full font-label-md text-sm font-bold hover:bg-bubblegum-light border-2 border-outline-variant hover:border-bubblegum-pink transition-all duration-200"
            >
              <span>{social.label}</span>
              <Icon name={social.icon} className="w-4 h-4" />
            </a>
          ))}
        </div>
      </RevealBox>
    </section>
  );
}

export default ContactSection;
