import Link from "next/link";
import { FOOTER_LINKS } from "@/data/portfolioData";

/**
 * Simple footer anchored at the bottom of the page.
 */
function Footer() {
  return (
    <footer className="w-full bg-white border-t-2 border-outline-variant py-6">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span aria-hidden="true" className="text-bubblegum-pink text-base">
            🫧
          </span>
          <span className="font-label-sm text-xs font-bold uppercase text-on-surface-variant tracking-wider">
            © 2025 Sneha Acharya — Testing &amp; Development with Rigor &amp; Care
          </span>
        </div>

        <div className="flex items-center gap-6">
          {FOOTER_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-label-sm text-xs font-bold uppercase text-on-surface-variant hover:text-bubblegum-pink transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
