import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import { useToast } from "../store/toast";

const ICONS = {
  success: CheckCircle2,
  error: AlertCircle,
  info: Info,
};

const COLORS = {
  success: "text-success bg-success/10",
  error: "text-deal bg-deal/10",
  info: "text-accent bg-accent/10",
};

export function Toasts() {
  const toasts = useToast((s) => s.toasts);
  const dismiss = useToast((s) => s.dismiss);

  return (
    <div className="pointer-events-none fixed right-4 top-24 z-[60] flex w-[calc(100%-2rem)] max-w-sm flex-col gap-2.5 sm:right-6">
      <AnimatePresence>
        {toasts.map((toast) => {
          const Icon = ICONS[toast.type];
          return (
            <motion.div
              key={toast.id}
              layout
              initial={{ opacity: 0, x: 60, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 60, scale: 0.95 }}
              className="pointer-events-auto flex items-start gap-3 rounded-xl border border-ink/8 bg-white p-3.5 shadow-2xl"
            >
              <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full ${COLORS[toast.type]}`}>
                <Icon size={16} />
              </span>
              <p className="flex-1 pt-1 text-sm font-semibold leading-snug">{toast.message}</p>
              <button
                onClick={() => dismiss(toast.id)}
                className="mt-1 text-ink/35 transition hover:text-ink"
                aria-label="Dismiss"
              >
                <X size={14} />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}

export default Toasts;
