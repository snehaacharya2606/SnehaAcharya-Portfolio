"use client";

import Link from "next/link";
import useNavigationData from "@/hooks/useNavigationData";

/**
 * Simple footer anchored at the bottom of the page.
 */
function Footer() {
  const { footerLinks } = useNavigationData();

  return (
    <footer className="w-full bg-white border-t-2 border-outline-variant py-6">
      <div className="max-w-7xl mx-auto px-margin-mobile md:px-margin flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-center sm:text-left">
          <span className="font-label-sm text-xs font-bold uppercase text-on-surface-variant tracking-wider">
            © 2025 Sneha Acharya — Full-Stack Development with Rigor &amp; Care
          </span>
        </div>

        <div className="flex items-center gap-6">
          {footerLinks.map((item) => (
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
