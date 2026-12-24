"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, m } from "framer-motion";
import { brand } from "@/config/brand";
import { OrderButton } from "@/components/order/OrderButton";
import { Container } from "@/components/ui/Container";
import { drawUnderline } from "@/components/ui/styles";
import { Wordmark } from "./Wordmark";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Nav() {
  const pathname = usePathname();
  // Section links are in-page anchors on the home page and "/#..." elsewhere.
  const prefix = pathname === "/" ? "" : "/";
  const [open, setOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  // Esc closes and returns focus to the Menu button; a click outside closes.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open]);

  return (
    <div ref={wrapRef} className="relative">
      <Container className="flex h-16 items-center justify-between gap-4 md:h-[5.5rem]">
        <Wordmark />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8 text-sm">
            {brand.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={`${prefix}${item.href}`}
                  className={`text-ink transition-colors duration-300 hover:text-green ${drawUnderline}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <OrderButton intent={{ kind: "general" }} variant="primary" className="px-4" />
          <button
            ref={buttonRef}
            type="button"
            aria-expanded={open}
            aria-controls={menuId}
            onClick={() => setOpen((v) => !v)}
            className="inline-flex min-h-11 min-w-11 items-center justify-center px-2 text-sm font-medium lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <m.nav
            id={menuId}
            aria-label="Main"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="absolute inset-x-0 top-full z-40 border-y-2 border-ink bg-card lg:hidden"
          >
            <Container>
              {/* Links arrive one after another. */}
              <m.ul
                className="py-2"
                initial="hidden"
                animate="shown"
                variants={{ shown: { transition: { staggerChildren: 0.05, delayChildren: 0.05 } } }}
              >
                {brand.nav.map((item) => (
                  <m.li
                    key={item.href}
                    className="border-b border-dashed border-green/40 last:border-b-0"
                    variants={{ hidden: { opacity: 0, y: 10 }, shown: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } } }}
                  >
                    <a
                      href={`${prefix}${item.href}`}
                      onClick={() => setOpen(false)}
                      className="flex min-h-12 items-center font-display text-2xl"
                    >
                      {item.label}
                    </a>
                  </m.li>
                ))}
              </m.ul>
            </Container>
          </m.nav>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
