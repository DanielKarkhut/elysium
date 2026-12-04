// Content of the bookings popup: Instagram opens the profile, email and phone copy to the clipboard.
import { useEffect, useRef, useState, type ReactNode } from "react";
import { EMAIL, INSTAGRAM, PHONE } from "./contact";

const ICON = { width: 26, height: 26, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true } as const;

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

function Tile({ icon, value, caption }: { icon: ReactNode; value: string; caption: string }) {
  return <>
    {icon}
    {/* The display font draws @, ( and digits oddly, so the details use a plain sans-serif. */}
    <span className="contact-value">{value}</span>
    <span className="contact-caption" aria-live="polite">{caption}</span>
  </>;
}

function CopyTile({ icon, value, label }: { icon: ReactNode; value: string; label: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    const copied = await copyText(value);
    setState(copied ? "copied" : "failed");
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState("idle"), 1800);
  };
  const caption = state === "copied" ? "Copied" : state === "failed" ? "Could not copy" : "Press to copy";
  return <button type="button" className="contact-tile" onClick={copy} aria-label={`${label}: ${value}. Press to copy`}>
    <Tile icon={icon} value={value} caption={caption} />
  </button>;
}

export function ContactOptions() {
  return <div className="contact-tiles">
    <a className="contact-tile" href={INSTAGRAM.href} target="_blank" rel="noopener noreferrer" aria-label={`Instagram ${INSTAGRAM.handle}, opens in a new tab`}>
      <Tile icon={<InstagramIcon />} value={INSTAGRAM.handle} caption="Go to our Instagram" />
    </a>
    <CopyTile icon={<EmailIcon />} value={EMAIL} label="Email" />
    <CopyTile icon={<PhoneIcon />} value={PHONE.label} label="Phone" />
  </div>;
}
