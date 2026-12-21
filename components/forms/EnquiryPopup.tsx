"use client";

import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/ui/icons";
import EnquiryForm from "./EnquiryForm";

const FIRST = 5_000; // ms after the page loads
const AGAIN = [12_000, 15_000]; // ms after the first one is closed, picked at random in this range
const SHOWS = 2; // times per visit
const COUNT_KEY = "enquiry-popup-shown";

/** Offers the enquiry form 5s into a visit, then once more 12–15s after it is closed. */
export default function EnquiryPopup() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    let timer: ReturnType<typeof setTimeout>;
    const shown = () => Number(sessionStorage.getItem(COUNT_KEY) ?? 0);

    const open = () => {
      if (shown() >= SHOWS || dialog.open) return;
      // Don't interrupt someone typing into a form; try again shortly.
      if (document.activeElement?.closest("form")) {
        timer = setTimeout(open, 2_000);
        return;
      }
      sessionStorage.setItem(COUNT_KEY, String(shown() + 1));
      dialog.showModal();
    };
    const onClose = () => {
      if (shown() < SHOWS) timer = setTimeout(open, AGAIN[0] + Math.random() * (AGAIN[1] - AGAIN[0]));
    };

    // A reload mid-visit after the first showing goes straight to the second.
    timer = setTimeout(open, shown() === 0 ? FIRST : AGAIN[0]);
    dialog.addEventListener("close", onClose);
    return () => {
      clearTimeout(timer);
      dialog.removeEventListener("close", onClose);
    };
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
        <EnquiryForm compact requiredMarks submitLabel="Book my free slot" />
      </div>
    </dialog>
  );
}
