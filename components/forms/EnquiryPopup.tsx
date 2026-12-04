"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/ui/icons";
import EnquiryForm from "./EnquiryForm";

const DELAY = 40_000; // ms on the site
const SCROLLED = 0.4; // share of a page scrolled
const SEEN_KEY = "enquiry-popup-seen";

/** Offers the enquiry form once per visit, after the visitor has browsed for a while and scrolled. */
export default function EnquiryPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (sessionStorage.getItem(SEEN_KEY)) return;
    let timeUp = false;
    let scrolled = false;

    const open = () => {
      const dialog = dialogRef.current;
      // Don't interrupt someone typing into a form.
      if (!timeUp || !scrolled || !dialog || dialog.open || document.activeElement?.closest("form")) return;
      sessionStorage.setItem(SEEN_KEY, "1");
      dialog.showModal();
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (max > 0 && scrollY / max >= SCROLLED) scrolled = true;
      open();
    };
    const timer = setTimeout(() => {
      timeUp = true;
      open();
    }, DELAY);
    const cleanup = () => {
      clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return cleanup;
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="enquiry-popup-title"
      // Clicking the backdrop closes it.
      onClick={(event) => event.target === event.currentTarget && event.currentTarget.close()}
      className="m-auto w-[min(34rem,calc(100%-32px))] rounded-feature bg-white p-0 text-ink shadow-feature backdrop:bg-charcoal/70"
    >
      <div className="relative max-h-[90svh] overflow-y-auto p-5 sm:p-8">
        <button
          type="button"
          aria-label="Close"
          onClick={() => dialogRef.current?.close()}
          className="absolute top-3 right-3 grid size-11 place-items-center rounded-full hover:bg-cloud"
        >
          <CloseIcon className="size-5" />
        </button>
        <h2 id="enquiry-popup-title" className="heading-card pr-10">Get A Free Quote</h2>
        <p className="body-text mt-2 mb-5 text-slate">Tell us about your project and our Hobart team will get back to you.</p>
        <EnquiryForm compact submitLabel="Book my free slot" />
      </div>
    </dialog>
  );
}
