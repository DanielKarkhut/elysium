// Artists who have worked at Elysium. Add names anywhere: the Clients popup shows them
// alphabetically (ignoring case, numbers in numeric order), in one dotted paragraph.
const NAMES = [
  "Xaviersobased", "B0yg1rl", "Ghost Mountain",
  "Realyungphil", "Turnabout", "Bloody Shield", "Sub9k",
  "Matt Proxy", "Zel", "Xang", "Cranes", "Shinigami",
  "Cutspace", "DJH", "Benzii", "454", "Backend", "1600J",
  "Meat Computer", "Lil London", "Fakekickin", "Souly Had",
  "Evilgiane", "Paul", "Lerado Khalil", "Katmoji", "Leovisa",
  "Olswel", "Phem", "Elegy for Lenore", "No Warning",
  "Happy Dranker", "Jonny Chopps", "Eternity Chaos", "JDN",
  "Sevenmillion", "Punkinlove", "Holy Mountain", "DJ Ess",
  "Surf Gang", "Yoshi Douglas", "Mental",
  "Slimesito", "Babysolid", "Quiet Light", "Snow Strippers",
];

export const CLIENTS = [...NAMES].sort((a, b) => a.localeCompare(b, "en", { sensitivity: "base", numeric: true }));
