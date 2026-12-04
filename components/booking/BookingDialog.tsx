import { useEffect, useRef, type ReactNode } from "react";
import { PrimaryButton } from "./PrimaryButton";

// hideTitle keeps the title for screen readers and focus but leaves it off screen.
export function BookingDialog({ title, hideTitle = false, children, onClose }: { title: string; hideTitle?: boolean; children: ReactNode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const element = dialog.current;
    element?.showModal();
    // showModal focuses the first link or button, which scrolls long popups to their end.
    // Start on the title instead so every popup opens at the top.
    heading.current?.focus({ preventScroll: true });
    if (element) element.scrollTop = 0;
    return () => element?.close();
  }, []);
  return <dialog ref={dialog} className="booking-dialog" aria-labelledby="dialog-title" onCancel={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
    <div className="p-6 sm:p-8">
      <h2 ref={heading} id="dialog-title" tabIndex={-1} className={hideTitle ? "sr-only" : "mb-6 text-[24px] leading-tight outline-none"}>{title}</h2>
      <div className="space-y-4 text-[12px] leading-loose text-secondary">{children}</div>
      <PrimaryButton onClick={onClose} className="mt-8">Close</PrimaryButton>
    </div>
  </dialog>;
}
