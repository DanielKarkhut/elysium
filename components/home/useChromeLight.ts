import { useEffect, type RefObject } from "react";

const SMOOTHING_MS = 140; // time constant for easing the light towards its target
const HOLD_MS = 2200; // how long the light stays where a finger or mouse left it before drifting again
const RETURN_MS = 900; // how long it takes to blend from a touch back into the idle drift
const SCROLL_KICK = 0.006; // how far each scrolled pixel pushes the light
const KICK_DECAY_MS = 450; // how quickly a scroll push settles

const clamp = (value: number) => Math.max(-1, Math.min(1, value));

/**
 * Drives the chrome reflections. Writes --tx / --ty (each -1…1) onto the element so every
 * .chrome-frame inside it reads the same light. The light drifts slowly on its own; a finger or
 * mouse pulls it to where it touches, and scrolling pushes it along as the page moves.
 * No device permissions are involved.
 */
export function useChromeLight(ref: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let x = 0, y = 0, kickX = 0, kickY = 0;
    let pointerX = 0, pointerY = 0, lastPointer = -Infinity;
    let lastScroll = window.scrollY, last = performance.now(), frame = 0;
    const started = last;

    function tick(now: number) {
      const t = (now - started) / 1000;
      const driftX = Math.sin(t * 0.42) * 0.6;
      const driftY = Math.sin(t * 0.29 + 1.3) * 0.4;
      // 1 while a touch is being held, fading to 0 as the light returns to its drift.
      const sinceTouch = now - lastPointer - HOLD_MS;
      const touchWeight = sinceTouch <= 0 ? 1 : Math.max(0, 1 - sinceTouch / RETURN_MS);
      const settle = Math.exp(-(now - last) / KICK_DECAY_MS);
      kickX *= settle;
      kickY *= settle;
      const targetX = clamp(driftX + (pointerX - driftX) * touchWeight + kickX);
      const targetY = clamp(driftY + (pointerY - driftY) * touchWeight + kickY);
      const ease = 1 - Math.exp(-(now - last) / SMOOTHING_MS);
      last = now;
      x += (targetX - x) * ease;
      y += (targetY - y) * ease;
      element!.style.setProperty("--tx", x.toFixed(4));
      element!.style.setProperty("--ty", y.toFixed(4));
      frame = requestAnimationFrame(tick);
    }

    function follow(clientX: number, clientY: number) {
      pointerX = clamp((clientX / window.innerWidth) * 2 - 1);
      pointerY = clamp((clientY / window.innerHeight) * 2 - 1);
      lastPointer = performance.now();
    }
    function onPointer(event: PointerEvent) {
      if (event.pointerType === "mouse" || event.type === "pointerdown") follow(event.clientX, event.clientY);
    }
    // Touch events keep reporting while the browser scrolls, unlike pointer events.
    function onTouch(event: TouchEvent) {
      const touch = event.touches[0];
      if (touch) follow(touch.clientX, touch.clientY);
    }
    function onScroll() {
      const delta = window.scrollY - lastScroll;
      lastScroll = window.scrollY;
      kickX = clamp(kickX + delta * SCROLL_KICK * 0.6);
      kickY = clamp(kickY - delta * SCROLL_KICK);
    }

    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });
    window.addEventListener("touchstart", onTouch, { passive: true });
    window.addEventListener("touchmove", onTouch, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
      window.removeEventListener("touchstart", onTouch);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", onScroll);
    };
  }, [ref]);
}
