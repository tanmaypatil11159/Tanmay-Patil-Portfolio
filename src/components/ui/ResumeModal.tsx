import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';
import { personalInfo } from '../../data';
import { useLenis } from '../../hooks/useLenis';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  const lenis = useLenis();

  useEffect(() => {
    if (!open) return;

    lenis?.stop();
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
      lenis?.start();
    };
  }, [open, onClose, lenis]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          data-lenis-prevent
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-line-strong bg-surface p-6 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-lime-electric/25 bg-lime-electric/10 text-lime-electric">
                <FileText className="h-5 w-5" aria-hidden="true" />
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume dialog"
                className="cursor-pointer rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-elevated hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <h3
              id="resume-modal-title"
              className="mt-5 font-display text-xl font-semibold text-ink"
            >
              Resume PDF Not Added Yet
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-ink-secondary">
              This button is wired to{' '}
              <code className="rounded bg-elevated px-1.5 py-0.5 font-mono text-xs text-lime-electric">
                {personalInfo.resumeUrl}
              </code>{' '}
              as a placeholder so visitors never hit a broken download.
            </p>

            <div className="mt-5 rounded-xl border border-line bg-obsidian p-4 font-mono text-xs leading-relaxed text-ink-secondary">
              <p className="text-ink-muted">// To enable direct download:</p>
              <p className="mt-1">1. Place PDF at public/resume/Tanmay_Patil_Resume.pdf</p>
              <p className="mt-0.5">2. Set isResumePlaceholder: false in src/data/personal.ts</p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="cursor-pointer rounded-full bg-lime-electric px-5 py-2 text-sm font-medium text-obsidian transition-colors hover:bg-[#d2ff4f]"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
