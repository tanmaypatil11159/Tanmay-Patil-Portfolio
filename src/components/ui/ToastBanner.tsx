import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';

interface ToastBannerProps {
  message: string | null;
  onDismiss: () => void;
}

export function ToastBanner({ message, onDismiss }: ToastBannerProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.98 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          role="status"
          aria-live="polite"
          className="fixed right-4 bottom-5 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-line-strong bg-elevated/95 px-4 py-3 text-sm text-ink shadow-2xl backdrop-blur-md sm:right-6 sm:bottom-6"
        >
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-lime-electric" aria-hidden="true" />
          <p className="leading-snug text-ink-secondary">{message}</p>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="ml-1 cursor-pointer rounded p-0.5 text-ink-muted transition-colors hover:text-ink"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
