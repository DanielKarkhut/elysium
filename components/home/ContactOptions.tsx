// Content of the bookings popup: big icons, each with a word set in vertical letters to its left.
// Instagram opens the profile; email and phone copy to the clipboard.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EMAIL, INSTAGRAM, PHONE } from "./contact";

const ICON = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.1, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, className: "contact-icon" } as const;

const InstagramIcon = () => <svg {...ICON}><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.3" cy="6.7" r="0.6" fill="currentColor" /></svg>;
const EmailIcon = () => <svg {...ICON}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3.5 6.5 8.5 6.5 8.5-6.5" /></svg>;
const PhoneIcon = () => <svg {...ICON}><path d="M6.6 3.5h2.6l1.4 4.2-2 1.4a12 12 0 0 0 6.3 6.3l1.4-2 4.2 1.4v2.6a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.6 5.7a2 2 0 0 1 2-2.2Z" /></svg>;

// Clipboard API where allowed, with the older execCommand route for browsers or pages that refuse it.
async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.append(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  }
}

const Word = ({ children }: { children: ReactNode }) => <span className="contact-word" aria-hidden="true">{children}</span>;

// Copies a value on demand and reports "Copied" (or "Failed") for a moment afterwards.
function useCopy(value: string, label: string) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    const copied = await copyText(value);
    setState(copied ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  };
  const word = state === "copied" ? "Copied" : state === "failed" ? "Failed" : "Copy";
  const status = <span className="sr-only" aria-live="polite">{state === "copied" ? `${label} copied` : state === "failed" ? "Could not copy" : ""}</span>;
  return { copy, word, status };
}

function CopyOption({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  const { copy, word, status } = useCopy(value, label);
  return <button type="button" className="contact-option" onClick={copy} aria-label={`Copy ${label.toLowerCase()} ${value}`}>
    {icon}
    <Word>{word}</Word>
    {status}
  </button>;
}

// The display font draws @, ( and digits oddly, so the details use a plain sans-serif.
function CopyLine({ value, label }: { value: string; label: string }) {
  const { copy, word, status } = useCopy(value, label);
  return <button type="button" className="contact-line" onClick={copy} aria-label={`Copy ${label.toLowerCase()} ${value}`}>
    <span className="contact-line-hint" aria-hidden="true">{word}</span>
    <span className="contact-line-value">{value}</span>
    {status}
  </button>;
}

// The written-out details, one per line with its action word on the left: Instagram opens the profile, email and phone copy.
export function ContactLines() {
  return <div className="contact-lines">
    <a className="contact-line" href={INSTAGRAM.href} target="_blank" rel="noopener noreferrer" aria-label={`Go to our Instagram, ${INSTAGRAM.handle}, opens in a new tab`}>
      <span className="contact-line-hint" aria-hidden="true">Go to</span>
      <span className="contact-line-value">{INSTAGRAM.handle}</span>
    </a>
    <CopyLine value={EMAIL} label="Email" />
    <CopyLine value={PHONE.label} label="Phone" />
  </div>;
}

export function ContactOptions() {
  return <div className="contact-options">
    <a className="contact-option" href={INSTAGRAM.href} target="_blank" rel="noopener noreferrer" aria-label={`Go to our Instagram, ${INSTAGRAM.handle}, opens in a new tab`}>
      <InstagramIcon />
      <Word>Go to</Word>
    </a>
    <CopyOption icon={<EmailIcon />} value={EMAIL} label="Email" />
    <CopyOption icon={<PhoneIcon />} value={PHONE.label} label="Phone" />
  </div>;
}
