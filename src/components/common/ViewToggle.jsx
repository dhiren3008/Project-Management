/**
 * Beginner-friendly segmented view switcher (e.g. Grid / Table / Kanban).
 */
const ViewToggle = ({ options, value, onChange }) => {
  return (
    <div
      role="group"
      aria-label="Switch view mode"
      className="inline-flex items-center gap-1 p-1 rounded-lg bg-[#FCFBF7] border border-[#0F1E33]/10 shadow-[0_1px_2px_rgba(15,30,51,0.04)]"
    >
      {options.map((option) => {
        const Icon = option.icon;
        const isActive = value === option.id;

        return (
          <button
            key={option.id}
            type="button"
            onClick={() => onChange(option.id)}
            aria-pressed={isActive}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium transition-all cursor-pointer ${
              isActive
                ? "bg-[#0F1E33] text-[#F4F0E8] shadow-xs"
                : "text-[#0F1E33]/70 hover:text-[#0F1E33] hover:bg-[#F4F0E8]"
            }`}
          >
            {Icon && <Icon className="h-3.5 w-3.5 shrink-0" />}
            <span>{option.label}</span>
          </button>
        );
      })}
    </div>
  );
};

export default ViewToggle;
