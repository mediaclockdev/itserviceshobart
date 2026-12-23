"use client";

import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type MobileLandingShellProps = {
  className: string;
  children: ReactNode;
  /** The enquiry form shown in the popup. */
  modalForm: ReactNode;
};

/**
 * Popup, sticky button and scroll effects for the mobile app landing page.
 * The sections inside stay server-rendered and opt in with data attributes:
 * `data-open-modal`, `data-lp2-reveal`, `data-lp2-reel`, `data-lp2-count`.
 */
export default function MobileLandingShell({ className, children, modalForm }: MobileLandingShellProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  const onClick = (event: MouseEvent) => {
    const opener = (event.target as HTMLElement).closest<HTMLElement>("[data-open-modal]");
    if (!opener) return;
    openerRef.current = opener;
    setOpen(true);
  };

  useEffect(() => {
    if (!open) return;
    modalRef.current?.querySelector<HTMLElement>('input[name="name"]')?.focus();
    const onKeyDown = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    addEventListener("keydown", onKeyDown);
    return () => {
      removeEventListener("keydown", onKeyDown);
      // Not in close(): the page is still inert until this render is done.
      openerRef.current?.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    const cleanups = [watchStickyButton(rootRef.current!)];
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      cleanups.push(revealOnScroll(rootRef.current!), scrollReel(rootRef.current!), countUp(rootRef.current!));
    }
    return () => cleanups.forEach((cleanup) => cleanup());
  }, []);

  return (
    <div ref={rootRef} className={className} onClick={onClick}>
      {/* inert keeps Tab inside the popup while it is open */}
      <div inert={open}>
        {children}
        <button type="button" className="lp-btn lp-btn-primary lp-sticky-quote" data-open-modal aria-haspopup="dialog">Get a Quote</button>
      </div>

      <div ref={modalRef} className={cn("lp-modal", open && "is-open")} inert={!open} role="dialog" aria-modal="true" aria-labelledby="lp-modal-title">
        <div className="lp-modal-backdrop" onClick={close} />
        <div className="lp-modal-dialog">
          <div className="lp-modal-header">
            <div className="lp-modal-header-copy"><h2 id="lp-modal-title" className="lp-modal-title">Tell Us About Your App</h2></div>
            <button type="button" className="lp-modal-close" onClick={close} aria-label="Close">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
            </button>
          </div>
          <div className="lp-modal-body">{modalForm}</div>
        </div>
      </div>
    </div>
  );
}

/** Shows the sticky button except beside the hero button, the enquiry form and the footer. */
function watchStickyButton(root: HTMLElement) {
  const button = root.querySelector(".lp-sticky-quote")!;
  const covered = new Set<Element>();
  const watch = (selector: string, rootMargin?: string) => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) covered.add(entry.target);
      else covered.delete(entry.target);
      button.classList.toggle("is-shown", covered.size === 0);
    }, { rootMargin });
    observer.observe(root.querySelector(selector)!);
    return observer;
  };
  const observers = [watch(".lp2-hero-copy", "0px 0px -40% 0px"), watch(".lp-form-card", "-80px 0px 0px 0px"), watch(".lp-footer")];
  return () => observers.forEach((observer) => observer.disconnect());
}

/** Fades elements up the first time they come into view. Cards in a row follow one another. */
function revealOnScroll(root: HTMLElement) {
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      target.classList.add("is-in");
    }
  }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });
  root.classList.add("lp2-js"); // the CSS hides them only once this is set
  root.querySelectorAll<HTMLElement>("[data-lp2-reveal]").forEach((el) => {
    const position = [...el.parentElement!.children].indexOf(el);
    el.style.transitionDelay = `${Math.min(position, 3) * 0.12}s`;
    observer.observe(el);
  });
  return () => {
    observer.disconnect();
    root.classList.remove("lp2-js");
  };
}

/** Hero phones stay pinned and dim while the numbers scroll up over them. The CSS does the pinning. */
function scrollReel(root: HTMLElement) {
  const pin = root.querySelector<HTMLElement>(".lp2-reel-pin")!;
  const apps = pin.querySelector<HTMLElement>(".lp2-apps")!;
  const stats = [...root.querySelectorAll<HTMLElement>(".lp2-reel-stat")];
  let frame = 0;

  const update = () => {
    frame = 0;
    const pinBox = pin.getBoundingClientRect();
    const middle = Math.max(pinBox.top, 0) + pinBox.height / 2;
    for (const stat of stats) {
      const box = stat.getBoundingClientRect();
      const closeness = Math.max(0, 1 - Math.abs(box.top + box.height / 2 - middle) / (innerHeight * 0.32));
      stat.style.opacity = String(0.75 + 0.25 * closeness);
    }
    // Dimming starts as the first number crosses the bottom of the screen, or of the phones if that is higher.
    const start = Math.min(innerHeight * 0.95, pinBox.bottom);
    const dim = Math.min(1, Math.max(0, (start - stats[0].getBoundingClientRect().top) / (innerHeight * 0.35)));
    apps.style.opacity = String(1 - 0.88 * dim);
    pin.style.setProperty("--scrim", String(dim));
  };
  const onScroll = () => {
    frame ||= requestAnimationFrame(update);
  };

  root.classList.add("lp2-reel-on");
  update();
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  return () => {
    cancelAnimationFrame(frame);
    removeEventListener("scroll", onScroll);
    removeEventListener("resize", onScroll);
    root.classList.remove("lp2-reel-on");
  };
}

/** Counts each number up from zero the first time it is seen. */
function countUp(root: HTMLElement) {
  const DURATION = 1_400;
  const frames = new Set<number>();
  const numbers = [...root.querySelectorAll<HTMLElement>("[data-lp2-count]")];
  const final = (el: HTMLElement) => el.dataset.lp2Count!;
  const decimals = (el: HTMLElement) => (final(el).split(".")[1] ?? "").length;

  const run = (el: HTMLElement) => {
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(Math.max(now - start, 0) / DURATION, 1);
      el.textContent = t < 1 ? (Number(final(el)) * (1 - (1 - t) ** 3)).toFixed(decimals(el)) : final(el);
      if (t < 1) frames.add(requestAnimationFrame(step));
    };
    frames.add(requestAnimationFrame(step));
  };
  const observer = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      observer.unobserve(target);
      run(target as HTMLElement);
    }
  }, { threshold: 0.6 });
  for (const el of numbers) {
    // One already on screen would flash its figure and drop to 0.
    if (el.getBoundingClientRect().top > innerHeight) el.textContent = (0).toFixed(decimals(el));
    observer.observe(el);
  }
  return () => {
    observer.disconnect();
    frames.forEach(cancelAnimationFrame);
    numbers.forEach((el) => { el.textContent = final(el); });
  };
}
