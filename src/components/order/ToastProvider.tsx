"use client";

import { AnimatePresence, m } from "framer-motion";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type Toast =
  | { kind: "success"; message: string }
  /** Copy failed: keep the order text on screen until dismissed so it can be copied by hand. */
  | { kind: "fallback"; message: string; text: string };

const ToastContext = createContext<(toast: Toast) => void>(() => {});

export function useToast() {
  return useContext(ToastContext);
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toast, setToast] = useState<(Toast & { id: number }) | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = useCallback((t: Toast) => {
    if (timer.current) clearTimeout(timer.current);
    setToast({ ...t, id: Date.now() });
    if (t.kind === "success") timer.current = setTimeout(() => setToast(null), 4500);
  }, []);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      {/* The live region is always in the page so screen readers announce new messages. */}
      <div
        role="status"
        aria-live="polite"
        className="surface-dark pointer-events-none fixed inset-x-0 bottom-0 z-50 flex justify-center px-4 pb-[max(1rem,env(safe-area-inset-bottom))]"
      >
        <AnimatePresence>
          {toast ? (
            <m.div
              key={toast.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-auto w-full max-w-md border-t-2 border-mustard bg-ink px-5 py-4 text-sm text-cream"
            >
              <div className="flex items-start justify-between gap-4">
                <p className="font-medium">{toast.message}</p>
                {toast.kind === "fallback" ? (
                  <button
                    type="button"
                    onClick={() => setToast(null)}
                    className="-my-2 -mr-2 min-h-11 px-2 text-muted-green hover:text-cream"
                  >
                    Close
                  </button>
                ) : null}
              </div>
              {toast.kind === "fallback" ? (
                <textarea
                  readOnly
                  value={toast.text}
                  aria-label="Order text"
                  rows={6}
                  onFocus={(e) => e.currentTarget.select()}
                  className="mt-3 w-full resize-none border border-cream/30 bg-transparent p-3 text-base text-cream"
                />
              ) : null}
            </m.div>
          ) : null}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
