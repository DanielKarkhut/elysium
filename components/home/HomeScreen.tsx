import Image, { type StaticImageData } from "next/image";
import { useRef, type CSSProperties } from "react";
import controlRoom from "@/public/elysium_v1/images/studio/control-room.jpg";
import liveRoom from "@/public/elysium_v1/images/studio/live-room.jpg";
import vocalBooth from "@/public/elysium_v1/images/studio/vocal-booth.jpg";
import { useChromeLight } from "./useChromeLight";

function ChromeFrame({ src, alt, sizes, phase, className = "" }: { src: StaticImageData; alt: string; sizes: string; phase: number; className?: string }) {
  return (
    <div className={`chrome-frame ${className}`} style={{ "--phase": phase } as CSSProperties}>
      <span aria-hidden="true" className="chrome-rail chrome-rail-t" />
      <span aria-hidden="true" className="chrome-rail chrome-rail-b" />
      <span aria-hidden="true" className="chrome-rail chrome-rail-l" />
      <span aria-hidden="true" className="chrome-rail chrome-rail-r" />
      <div className="chrome-photo">
        <Image src={src} alt={alt} sizes={sizes} fill placeholder="blur" loading="eager" className="object-cover" />
      </div>
    </div>
  );
}

export function HomeScreen({ entering, onInfo, onBooking, onClients, onContact }: { entering: "waiting" | "in"; onInfo: () => void; onBooking: () => void; onClients: () => void; onContact: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  useChromeLight(root);

  return (
    <div ref={root} className={`home-screen flex flex-1 flex-col is-${entering}`}>
      <header className="home-header flex items-center">
        <Image src="/elysium_v1/logos/elysium_logo_no_words.png" width={600} height={600} alt="" preload className="home-mark mix-blend-multiply" />
        <h1 className="home-word">elysium</h1>
      </header>

      <div className="home-gallery">
        <ChromeFrame src={controlRoom} alt="The Elysium control room, lit blue and amber" sizes="(max-width: 639px) 92vw, 350px" phase={0} className="home-photo-main" />
        <div className="home-gallery-row">
          <ChromeFrame src={vocalBooth} alt="The vocal booth with a condenser microphone" sizes="(max-width: 639px) 34vw, 130px" phase={0.35} />
          <ChromeFrame src={liveRoom} alt="The live room with keyboards, synths and monitors" sizes="(max-width: 639px) 58vw, 225px" phase={0.7} className="home-photo-wide" />
        </div>
      </div>

      <button type="button" className="home-bookings" onClick={onContact}>
        <span className="block">Artists - Producers - Engineers</span>
        <span className="block">Hourly, Daily and Monthly Bookings Available.</span>
      </button>

      <nav className="home-nav flex flex-col items-end" aria-label="Elysium">
        <button className="home-nav-info" onClick={onInfo}>Info</button>
        <button onClick={onBooking}>Booking</button>
        <button onClick={onClients}>Clients</button>
      </nav>
    </div>
  );
}
