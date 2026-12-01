import Link from "next/link";

// Reusable pill button / anchor link matching the neo-sticker pop shadow style.

const VARIANT_CLASSES = {
  primary:
    "bg-bubblegum-pink text-white pop-shadow hover:translate-x-[-2px] hover:translate-y-[-2px] active:translate-x-[2px] active:translate-y-[2px]",
  secondary:
    "bg-white text-on-surface border-2 border-outline-variant pop-shadow-sm hover:border-bubblegum-pink hover:bg-bubblegum-light/40",
};

function BubbleButton({
  href,
  children,
  variant = "primary",
  className = "",
  ...rest
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;
  const baseClass =
    "group inline-flex items-center justify-center gap-2 font-label-md text-sm font-bold px-6 py-3.5 rounded-full transition-all duration-200";

  if (href) {
    return (
      <Link href={href} className={`${baseClass} ${variantClass} ${className}`} {...rest}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type="button"
      className={`${baseClass} ${variantClass} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export default BubbleButton;
