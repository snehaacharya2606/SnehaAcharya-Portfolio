// Reusable pill sticker badge used for status tags, section labels, and fun callouts.

const VARIANT_CLASSES = {
  pink: "bg-white border-2 border-bubblegum-pink text-bubblegum-hot pop-shadow-sm",
  section:
    "bg-white border border-bubblegum-pink text-bubblegum-hot pop-shadow-sm",
  mint: "bg-secondary-container border border-secondary text-on-secondary-container",
  neutral: "bg-surface-container border border-outline text-on-surface",
  lightPink:
    "bg-bubblegum-light border border-bubblegum-pink text-bubblegum-hot pop-shadow-sm",
};

function StickerBadge({
  emoji,
  children,
  variant = "pink",
  className = "",
}) {
  const variantClass = VARIANT_CLASSES[variant] || VARIANT_CLASSES.pink;

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label-md text-xs font-bold tracking-wide ${variantClass} ${className}`}
    >
      {emoji ? <span aria-hidden="true">{emoji}</span> : null}
      <span>{children}</span>
    </div>
  );
}

export default StickerBadge;
