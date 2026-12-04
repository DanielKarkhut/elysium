// Content of the Info popup, taken from the Elysium studio sheet (Elysium_Studio.pdf).

const ADDRESS = ["1013 Grand St, 5th Floor", "Brooklyn, NY"];
const PHONE = { label: "(201) 308-3896", href: "tel:+12013083896" };
const EMAIL = "admin@elysium-ny.net";

const SPACE = ["Treated control room", "Loft production workspace", "Isolated vocal booth"];
const AMENITIES = ["Full kitchen and dining table", "Private bathroom", "TV and gaming", "Smoking friendly", "Free Red Bull"];

const GEAR: { category: string; items: [name: string, kind: string][] }[] = [
  { category: "Microphones", items: [["Neumann TLM 102", "Large-diaphragm condenser"], ["Warm Audio WA-87", "Large-diaphragm condenser"]] },
  { category: "Preamps and interfaces", items: [["Neve 1073", "Mic preamp / EQ"], ["Universal Audio Apollo Twin", "Interface"], ["Focusrite 4i4", "Interface"]] },
  { category: "Software", items: [["Pro Tools", "Recording software"], ["Ableton Live", "Recording software"], ["FL Studio", "Recording software"]] },
  { category: "Monitoring", items: [["Neumann KH 80", "Studio monitors"], ["Kali Audio LP-8", "Studio monitors"], ["KRK Rokit 8", "Studio monitors"], ["Yamaha HS8S", "Subwoofer"]] },
  { category: "Instruments", items: [["Access Virus", "Synthesizer"], ["Behringer Poly D", "Synthesizer"], ["Vintage synths", "A variety"], ["Electric guitars", "A selection"], ["Guitar pedals", "A variety"], ["MIDI keyboards", "Various"]] },
];

export function StudioInfo() {
  return <>
    <p className="info-lede">Elysium — Sound Recording Field <span className="plain-glyph">&amp;</span> Creative Abyss.</p>
    <p>A loft production suite in Brooklyn with a treated control room and an isolated vocal booth. We work with artists, producers and engineers: book by the hour for a session, by the day for a focused block, or monthly for a home base.</p>
    <p>The space has a full kitchen and a private bathroom, so long days stay comfortable.</p>

    <section>
      <h3 className="info-heading">The space</h3>
      <ul className="info-tags">{SPACE.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>

    <section>
      <h3 className="info-heading">Amenities</h3>
      <ul className="info-tags">{AMENITIES.map((item) => <li key={item}>{item}</li>)}</ul>
    </section>

    <section>
      <h3 className="info-heading">Gear</h3>
      {GEAR.map(({ category, items }) => (
        <div key={category} className="info-gear-group">
          <h4 className="info-subheading">{category}</h4>
          <dl className="info-gear">
            {items.map(([name, kind]) => <div key={name}><dt>{name}</dt><dd>{kind}</dd></div>)}
          </dl>
        </div>
      ))}
    </section>

    <section>
      <h3 className="info-heading">Visit</h3>
      {/* The display font draws @, ( and digits oddly, so contact details use a plain sans-serif. */}
      <p className="info-contact">
        {ADDRESS[0]}<br />{ADDRESS[1]}<br />
        <a href={PHONE.href}>{PHONE.label}</a><br />
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
      </p>
      <p>Hourly, daily and monthly bookings. Contact us for rates and availability.</p>
    </section>
  </>;
}
