"use client";

import { useEffect, useRef, useId } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface SheetProps {
  open: boolean;
  onClose: () => void;
  /** Accessible dialog name. */
  title: string;
  description?: string;
  /** Bottom sheet (mobile-first) or right-hand side panel (desktop). */
  side?: "bottom" | "right";
  children: React.ReactNode;
  className?: string;
}

/**
 * Lightweight, accessible drawer built on the existing Motion package.
 *
 * - `bottom`: full-width sheet anchored to the viewport bottom (mobile
 *   filters, pickers). Grows to at most 85vh and scrolls internally.
 * - `right`: right-hand side panel used for filters/detail on wider
 *   screens.
 *
 * Handles escape-to-close, backdrop click, body scroll lock, initial
 * focus and focus restoration, and respects prefers-reduced-motion.
 */
export function Sheet({
  open,
  onClose,
  title,
  description,
  side = "bottom",
  children,
  className,
}: SheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const previouslyFocused = useRef<HTMLElement | null>(null);
  const titleId = useId();
  const descriptionId = useId();
  const reduceMotion = useReducedMotion();

  // Focus management + scroll lock while open.
  useEffect(() => {
    if (!open) return;

    previouslyFocused.current = document.activeElement as HTMLElement | null;
    const { body } = document;
    const previousOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      const focusable = panelRef.current?.querySelector<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
      );
      (focusable ?? panelRef.current)?.focus();
    }, 50);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = previousOverflow;
      previouslyFocused.current?.focus?.();
    };
  }, [open, onClose]);

  const isBottom = side === "bottom";

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[70]" role="presentation">
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />

          {/* Panel */}
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={description ? descriptionId : undefined}
            tabIndex={-1}
            initial={
              reduceMotion
                ? { opacity: 0 }
                : isBottom
                  ? { y: "100%" }
                  : { x: "100%" }
            }
            animate={
              reduceMotion
                ? { opacity: 1 }
                : isBottom
                  ? { y: 0 }
                  : { x: 0 }
            }
            exit={
              reduceMotion
                ? { opacity: 0 }
                : isBottom
                  ? { y: "100%" }
                  : { x: "100%" }
            }
            transition={{ type: "tween", ease: [0.32, 0.72, 0, 1], duration: 0.3 }}
            className={cn(
              "absolute flex flex-col bg-card text-foreground shadow-e2 outline-none",
              isBottom
                ? "inset-x-0 bottom-0 max-h-[85dvh] rounded-t-2xl border-t border-border"
                : "inset-y-0 right-0 w-full max-w-md border-l border-border",
              className
            )}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border px-5 py-4">
              <div className="min-w-0">
                <h2 id={titleId} className="text-base font-semibold text-foreground">
                  {title}
                </h2>
                {description && (
                  <p id={descriptionId} className="mt-0.5 text-sm text-muted-foreground">
                    {description}
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close panel"
                className="-mr-2 inline-flex size-11 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
              >
                <X className="size-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-5">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
