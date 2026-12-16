import { AlertCircle, CheckCircle2, X } from "lucide-react";
import { useToast } from "../../utils/useToast";

const ToastContainer = () => {
  const { toasts, dismissToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div
      aria-live="polite"
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-[calc(100vw-2rem)] max-w-xs sm:max-w-sm pointer-events-none"
    >
      {toasts.map((toast) => {
        const isError = toast.type === "error";

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto rounded-xl border px-3.5 py-3 shadow-lg flex items-start gap-2.5 transition-all ${
              isError
                ? "bg-red-50 border-red-200 text-red-900"
                : "bg-[#0F1E33] border-[#B8945B]/40 text-[#F4F0E8]"
            }`}
          >
            {isError ? (
              <AlertCircle className="h-4 w-4 text-red-600 mt-0.5 shrink-0" />
            ) : (
              <CheckCircle2 className="h-4 w-4 text-[#B8945B] mt-0.5 shrink-0" />
            )}

            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold">{toast.title}</p>
              {toast.message && (
                <p
                  className={`text-[11px] mt-0.5 ${
                    isError ? "text-red-700" : "text-slate-300"
                  }`}
                >
                  {toast.message}
                </p>
              )}
            </div>

            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className={`p-0.5 rounded-md transition-colors cursor-pointer shrink-0 ${
                isError
                  ? "text-red-500 hover:bg-red-100"
                  : "text-slate-400 hover:text-white hover:bg-white/10"
              }`}
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};

export default ToastContainer;
