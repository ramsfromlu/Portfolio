"use client";

import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent,
} from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { span as MotionSpan } from "framer-motion/m";
import { motionTokens } from "@/lib/motion";

type Screenshot = {
  src: string;
  alt: string;
  caption?: string;
};

export function ProjectScreenshotCarousel({
  screenshots,
  orientation = "portrait",
}: {
  screenshots: Screenshot[];
  orientation?: "portrait" | "landscape";
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const isLandscape = orientation === "landscape";
  const reduceMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isExpanded && !dialog.open) dialog.showModal();
    if (!isExpanded && dialog.open) dialog.close();
  }, [isExpanded]);

  if (screenshots.length === 0) return null;

  const activeScreenshot = screenshots[activeIndex];
  const previous = () => setActiveIndex((index) => (index - 1 + screenshots.length) % screenshots.length);
  const next = () => setActiveIndex((index) => (index + 1) % screenshots.length);
  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.changedTouches[0]?.clientX ?? null;
  };
  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const startX = touchStartX.current;
    const endX = event.changedTouches[0]?.clientX;
    touchStartX.current = null;
    if (startX === null || endX === undefined) return;
    if (endX - startX > 48) previous();
    if (startX - endX > 48) next();
  };
  const closeOnBackdrop = (event: MouseEvent<HTMLDialogElement>) => {
    if (event.target === event.currentTarget) setIsExpanded(false);
  };
  const onDialogKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    }
  };

  return (
    <section className="mt-12" aria-label="Project screenshots">
      <div className="mb-5 flex items-center justify-between gap-4">
        <h2 className="font-serif text-2xl">Project screenshots</h2>
        <p aria-live="polite" className="text-sm text-muted">
          {activeIndex + 1} / {screenshots.length}
        </p>
      </div>
      <figure className={`mx-auto w-full ${isLandscape ? "max-w-4xl" : "max-w-[420px]"}`}>
        <div
          className={`relative overflow-hidden rounded-3xl border border-line bg-surface shadow-lg ${
            isLandscape ? "aspect-[2/1]" : "aspect-[9/20]"
          }`}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        >
          <button
            type="button"
            className="absolute inset-0 cursor-zoom-in focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            aria-label={`Enlarge screenshot: ${activeScreenshot.caption ?? activeScreenshot.alt}`}
            onClick={() => setIsExpanded(true)}
          >
            <MotionSpan
              key={activeIndex}
              className="absolute inset-0 block"
              initial={reduceMotion ? false : { opacity: motionTokens.opacity.start }}
              animate={{ opacity: 1 }}
              transition={{ duration: reduceMotion ? 0 : motionTokens.duration.micro }}
            >
              <Image
                src={activeScreenshot.src}
                alt={activeScreenshot.alt}
                fill
                sizes={isLandscape ? "(max-width: 900px) 90vw, 896px" : "(max-width: 460px) 90vw, 420px"}
                className={isLandscape ? "object-contain" : "object-cover"}
              />
            </MotionSpan>
          </button>
        </div>
        {activeScreenshot.caption && (
          <figcaption className="mt-3 text-center text-sm font-semibold text-muted">
            {activeScreenshot.caption}
          </figcaption>
        )}
      </figure>
      {screenshots.length > 1 && (
        <div className="mt-5 flex items-center justify-center gap-4">
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line"
            aria-label="Previous screenshot"
            onClick={previous}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div className="flex min-w-0 flex-1 items-center justify-start overflow-x-auto" aria-label="Choose screenshot">
            {screenshots.map((screenshot, index) => (
              <button
                key={screenshot.src}
                type="button"
                className="grid size-11 shrink-0 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                aria-label={`Show screenshot ${index + 1}: ${screenshot.caption ?? screenshot.alt}`}
                aria-pressed={index === activeIndex}
                onClick={() => setActiveIndex(index)}
              >
                <span
                  aria-hidden="true"
                  className={`size-3 rounded-full transition-colors duration-200 ${
                    index === activeIndex ? "bg-accent" : "bg-line"
                  }`}
                />
              </button>
            ))}
          </div>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-line"
            aria-label="Next screenshot"
            onClick={next}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
      <dialog
        ref={dialogRef}
        aria-label="Enlarged project screenshot"
        className="fixed inset-0 m-0 h-full max-h-none w-full max-w-none overflow-hidden bg-black/95 p-4 text-white backdrop:bg-black/80"
        onCancel={(event) => {
          event.preventDefault();
          setIsExpanded(false);
        }}
        onClick={closeOnBackdrop}
        onKeyDown={onDialogKeyDown}
      >
        <div className="flex h-full flex-col">
          <div className="flex justify-end">
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-white/40"
              aria-label="Close enlarged screenshot"
              onClick={() => setIsExpanded(false)}
            >
              <X size={20} aria-hidden="true" />
            </button>
          </div>
          <div className="relative min-h-0 flex-1">
            <Image
              src={activeScreenshot.src}
              alt={activeScreenshot.alt}
              fill
              sizes={isLandscape ? "100vw" : "(max-width: 460px) 90vw, 50vw"}
              className="object-contain"
            />
            {screenshots.length > 1 && (
              <>
                <button
                  type="button"
                  className="absolute left-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-black/50"
                  aria-label="Previous screenshot"
                  onClick={previous}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  className="absolute right-2 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-full border border-white/40 bg-black/50"
                  aria-label="Next screenshot"
                  onClick={next}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              </>
            )}
          </div>
          <p aria-live="polite" className="pt-3 text-center text-sm">
            {activeScreenshot.caption ?? activeScreenshot.alt} · {activeIndex + 1} / {screenshots.length}
          </p>
        </div>
      </dialog>
    </section>
  );
}
