import Image from "next/image";
import { useEffect, type AnimationEvent } from "react";
import fullLogo from "@/public/elysium_v1/logos/elysium_full_logo.png";

/**
 * Splash shown on first load: the mark fades in, holds, the wordmark fades in under it,
 * holds, then the whole logo fades away. Timing lives in globals.css (.intro-*).
 * The same full-logo image is drawn twice and clipped so the mark and wordmark line up exactly.
 */
export function IntroSequence({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) onDone();
  }, [onDone]);

  function handleAnimationEnd(event: AnimationEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget && event.animationName === "intro-out") onDone();
  }

  return (
    <div className="intro" aria-hidden="true">
      <div className="intro-logo" onAnimationEnd={handleAnimationEnd}>
        <Image src={fullLogo} alt="" preload sizes="300px" className="intro-mark" />
        <Image src={fullLogo} alt="" preload sizes="300px" className="intro-word" />
      </div>
    </div>
  );
}
