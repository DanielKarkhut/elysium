import Image from "next/image";

export function Logo() {
  return (
    <div className="logo logo-booking" aria-label="Elysium booking">
      <Image src="/elysium_v1/logos/elysium_logo_no_words.png" width={600} height={600} alt="" preload className="logo-mark mix-blend-multiply" />
      <span aria-hidden="true" className="logo-word">booking</span>
    </div>
  );
}
