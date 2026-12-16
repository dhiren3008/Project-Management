/**
 * Centered empty-state card with an icon badge, message, and optional CTA button.
 */
const EmptyState = ({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="bg-[#FCFBF7] rounded-xl border border-dashed border-[#0F1E33]/15 p-8 flex flex-col items-center justify-center text-center space-y-3">
      {Icon && (
        <div className="h-11 w-11 rounded-full bg-[#F4F0E8] border border-[#0F1E33]/10 flex items-center justify-center text-[#B8945B]">
          <Icon className="h-5 w-5" />
        </div>
      )}

      <div className="space-y-1 max-w-sm">
        <h4 className="text-sm font-semibold text-[#0F1E33]">{title}</h4>
        {description && (
          <p className="text-xs text-[#0F1E33]/65">{description}</p>
        )}
      </div>

      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0F1E33] text-[#F4F0E8] text-xs font-medium hover:bg-[#0F1E33]/90 transition-colors cursor-pointer"
        >
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
};

export default EmptyState;
