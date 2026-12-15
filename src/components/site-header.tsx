"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { AnimatePresence, useMotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { button as MotionButton, div as MotionDiv, header as MotionHeader, span as MotionSpan } from "framer-motion/m";
import { Contrast, Menu, X } from "lucide-react";
import { profile } from "../../content/profile";
import { motionTokens } from "@/lib/motion";
import { navItems } from "@/lib/navigation";

const menuVariants = {
  hidden: { opacity: motionTokens.opacity.start, y: -8 },
  visible: { opacity: 1, y: 0 },
  exit: { opacity: motionTokens.opacity.start, y: -8 },
};

function ThemeButton() {
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    document
      .querySelector<HTMLMetaElement>('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#111827" : "#f7f5ef");
  }, [theme]);

  return (
    <button
      type="button"
      className="grid size-11 shrink-0 place-items-center rounded-full border border-line transition-colors hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      aria-label="Toggle color theme"
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
    >
      <MotionSpan
        aria-hidden="true"
        animate={{ rotate: theme === "dark" ? 180 : 0 }}
        transition={{ duration: motionTokens.duration.standard, ease: motionTokens.easing.standard }}
      >
        <Contrast size={18} />
      </MotionSpan>
    </button>
  );
}

export function SiteHeader() {
  const [active, setActive] = useState("about");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [headerHidden, setHeaderHidden] = useState(false);
  const menuOpenRef = useRef(menuOpen);
  const restoreFocusOnClose = useRef(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const previousScrollY = useMotionValue(0);
  const { scrollY, scrollYProgress } = useScroll();

  const closeMenu = useCallback((restoreFocus = false) => {
    restoreFocusOnClose.current = restoreFocus;
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = previousScrollY.get();
    const direction = latest - previous;

    setScrolled(latest > 12);
    if (!menuOpenRef.current) {
      if (latest > 120 && direction > 4) setHeaderHidden(true);
      if (direction < -4 || latest < 80) setHeaderHidden(false);
    }
    previousScrollY.set(latest);
  });

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => left.boundingClientRect.top - right.boundingClientRect.top)[0];
        if (current) setActive(current.target.id);
      },
      { rootMargin: "-25% 0px -65%", threshold: 0 },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      const menuButton = menuButtonRef.current;
      if (restoreFocusOnClose.current) {
        menuButton?.focus();
        restoreFocusOnClose.current = false;
      }
      return;
    }

    const previousOverflow = document.body.style.overflow;
    const menuButton = menuButtonRef.current;
    document.body.style.overflow = "hidden";
    const firstFocusable = mobileMenuRef.current?.querySelector<HTMLElement>(
      'a[href], button:not([disabled])',
    );
    firstFocusable?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeMenu(true);
        return;
      }
      if (event.key !== "Tab") return;

      const focusable = mobileMenuRef.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
      if (restoreFocusOnClose.current) {
        menuButton?.focus();
        restoreFocusOnClose.current = false;
      }
    };
  }, [closeMenu, menuOpen]);

  return (
    <>
      <MotionDiv
        aria-hidden="true"
        className="fixed inset-x-0 top-[env(safe-area-inset-top)] z-50 h-0.5 origin-left bg-accent"
        style={{ scaleX: scrollYProgress }}
      />
      <MotionHeader
        className={`sticky top-0 z-40 border-b border-line backdrop-blur-md transition-colors duration-300 ${
          scrolled ? "bg-background/95 shadow-sm" : "bg-background/85"
        }`}
        animate={{ y: headerHidden && !menuOpen ? "-100%" : "0%" }}
        transition={motionTokens.spring}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-surface focus:p-3"
        >
          Skip to main content
        </a>
        <nav className="container-shell flex h-20 items-center justify-between" aria-label="Primary navigation">
          <a href="#main" className="font-serif text-xl font-bold transition-opacity hover:opacity-75">
            {profile.name}
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={`relative flex min-h-11 items-center text-sm font-semibold transition-colors hover:text-accent ${
                  active === id ? "text-accent" : "text-muted"
                }`}
                aria-current={active === id ? "location" : undefined}
              >
                {label}
                {active === id && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-accent" />
                )}
              </a>
            ))}
            <ThemeButton />
          </div>
          <button
            ref={menuButtonRef}
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:bg-surface active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => (menuOpen ? closeMenu(true) : setMenuOpen(true))}
          >
            <MotionSpan
              aria-hidden="true"
              animate={{ rotate: menuOpen ? 90 : 0 }}
              transition={{ duration: motionTokens.duration.micro }}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </MotionSpan>
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <MotionButton
              key="mobile-menu-backdrop"
              type="button"
              aria-label="Close navigation"
              className="fixed inset-0 z-30 bg-black/35 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: motionTokens.duration.micro }}
              onClick={() => closeMenu(true)}
            />
          )}
        </AnimatePresence>
        <AnimatePresence>
          {menuOpen && (
            <MotionDiv
              key="mobile-menu-panel"
              ref={mobileMenuRef}
              id="mobile-menu"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              className="absolute inset-x-0 top-full z-50 border-t border-line bg-surface px-4 py-5 shadow-xl md:hidden"
              variants={menuVariants}
              initial="hidden"
              animate="visible"
              exit="exit"
              transition={{ duration: motionTokens.duration.standard, ease: motionTokens.easing.standard }}
            >
              <div className="container-shell flex flex-col">
                {navItems.map(([label, id]) => (
                  <a
                    key={id}
                    href={`#${id}`}
                    className={`flex min-h-11 items-center py-3 text-sm font-semibold transition-colors hover:text-accent ${
                      active === id ? "text-accent" : "text-foreground"
                    }`}
                    aria-current={active === id ? "location" : undefined}
                    onClick={() => closeMenu(false)}
                  >
                    {label}
                  </a>
                ))}
                <div className="mt-3">
                  <ThemeButton />
                </div>
              </div>
            </MotionDiv>
          )}
        </AnimatePresence>
      </MotionHeader>
    </>
  );
}
