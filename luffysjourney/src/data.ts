import { ArcKey, ArcInfo, Island } from "./types";

export const ARCS: Record<ArcKey, ArcInfo> = {
  East:       { label: "East Blue Saga",     cls: "arc-East",       color: "#1e40af", text: "#bfdbfe" },
  Alabasta:   { label: "Alabasta Saga",       cls: "arc-Alabasta",   color: "#065f46", text: "#a7f3d0" },
  Skypiea:    { label: "Skypiea Saga",        cls: "arc-Skypiea",    color: "#78350f", text: "#fde68a" },
  Water7:     { label: "Water 7 Saga",        cls: "arc-Water7",     color: "#4c1d95", text: "#ddd6fe" },
  Thriller:   { label: "Thriller Bark Saga",  cls: "arc-Thriller",   color: "#1f2937", text: "#d1d5db" },
  Marineford: { label: "Summit War Saga",     cls: "arc-Marineford", color: "#7f1d1d", text: "#fecaca" },
};

export const ISLANDS: Island[] = [
  {
    name: "Foosha Village", arc: "East", icon: "🏡", ep: "Ep 1",
    desc: "Luffy's peaceful hometown on Dawn Island in the East Blue. Here, as a young boy, he accidentally ate the Gum-Gum Fruit and gained his rubber powers. He trained under the Red-Haired Shanks and made his vow to become King of the Pirates.",
    tags: [["Sea", "East Blue"], ["Notable", "Red-Haired Shanks"], ["Event", "Devil Fruit eaten"]],
  },
  {
    name: "Shells Town", arc: "East", icon: "⚓", ep: "Ep 2",
    desc: "A Marine base town where the infamous 'Pirate Hunter' Roronoa Zoro was held captive. Luffy freed him, and Zoro became the first member of the Straw Hat crew, swearing to become the World's Greatest Swordsman.",
    tags: [["Sea", "East Blue"], ["Joined", "Roronoa Zoro"], ["Villain", "Captain Morgan"]],
  },
  {
    name: "Orange Town", arc: "East", icon: "🍊", ep: "Ep 4",
    desc: "A town terrorized by the Buggy Pirates. Luffy met the thieving navigator Nami here. Together they defeated the clown pirate Buggy D. Clown, though Nami initially only joined as a temporary navigator.",
    tags: [["Sea", "East Blue"], ["Met", "Nami"], ["Villain", "Buggy the Clown"]],
  },
  {
    name: "Syrup Village", arc: "East", icon: "🏹", ep: "Ep 9",
    desc: "Home of the long-nosed sniper Usopp and the Going Merry — the Straw Hats' first ship. The crew fought Kuro and the Black Cat Pirates to protect the village, and both Usopp and the Going Merry joined the crew.",
    tags: [["Sea", "East Blue"], ["Joined", "Usopp & Going Merry"], ["Villain", "Captain Kuro"]],
  },
  {
    name: "Baratie", arc: "East", icon: "🍽️", ep: "Ep 20",
    desc: "A floating sea restaurant run by the former pirate chef Zeff. Here Luffy recruited Sanji, the 'Black Leg' cook. They also faced Dracule Mihawk, who defeated Zoro in a legendary duel, deepening Zoro's resolve.",
    tags: [["Sea", "East Blue"], ["Joined", "Sanji"], ["Duel", "Mihawk vs Zoro"]],
  },
  {
    name: "Arlong Park", arc: "East", icon: "🦈", ep: "Ep 31",
    desc: "The base of the Fish-Man pirate Arlong, who enslaved Nami's village of Cocoyasi. Luffy and the crew liberated the island, and Nami officially joined the crew as a full member after years of suffering under Arlong.",
    tags: [["Sea", "East Blue"], ["Nami joins", "Officially"], ["Villain", "Arlong"]],
  },
  {
    name: "Loguetown", arc: "East", icon: "💀", ep: "Ep 45",
    desc: "The 'Town of the Beginning and End' — birthplace and execution site of Gold Roger. Luffy stood on Roger's execution scaffold and narrowly escaped death (thanks to a lightning bolt!). The crew entered the Grand Line here.",
    tags: [["Sea", "East Blue"], ["Historical", "Roger's death place"], ["Villain", "Smoker"]],
  },
  {
    name: "Whiskey Peak", arc: "Alabasta", icon: "🥃", ep: "Ep 64",
    desc: "First island in the Grand Line, seemingly welcoming to pirates — but it's a town of bounty hunters working for Baroque Works. Zoro took on hundreds of agents alone while the others slept off a wild party.",
    tags: [["Sea", "Grand Line"], ["Org", "Baroque Works"], ["Fight", "Zoro vs Baroque Works"]],
  },
  {
    name: "Little Garden", arc: "Alabasta", icon: "🦕", ep: "Ep 70",
    desc: "An island frozen in prehistoric time, home to Giant warriors Dorry and Brogy locked in a 100-year duel. The crew befriended the giants and escaped Mr. 3's wax trap in a memorable battle.",
    tags: [["Sea", "Grand Line"], ["Giants", "Dorry & Brogy"], ["Villain", "Mr. 3"]],
  },
  {
    name: "Drum Island", arc: "Alabasta", icon: "🏔️", ep: "Ep 78",
    desc: "A snow-covered island where Luffy climbed a mountain in blizzard conditions to find a doctor for a sick Nami. Dr. Tony Tony Chopper, the reindeer who ate the Human-Human Fruit, joined the crew here.",
    tags: [["Sea", "Grand Line"], ["Joined", "Tony Tony Chopper"], ["Villain", "Wapol"]],
  },
  {
    name: "Arabasta", arc: "Alabasta", icon: "🏜️", ep: "Ep 92",
    desc: "The desert kingdom at the heart of the Alabasta Arc. The crew helped Princess Vivi stop a civil war orchestrated by Crocodile (Baroque Works boss and Warlord of the Sea). Luffy defeated Crocodile in an epic battle under Alubarna.",
    tags: [["Sea", "Grand Line"], ["Villain", "Sir Crocodile"], ["Allied", "Princess Vivi"]],
  },
  {
    name: "Jaya", arc: "Skypiea", icon: "🌴", ep: "Ep 144",
    desc: "A lawless island in the Grand Line where the crew sought information about Skypiea. Luffy clashed with the legendary pirate Bellamy, refusing to fight back despite being mocked, demonstrating his dream and pride.",
    tags: [["Sea", "Grand Line"], ["Villain", "Bellamy"], ["Info", "Path to Skypiea"]],
  },
  {
    name: "Skypiea", arc: "Skypiea", icon: "☁️", ep: "Ep 153",
    desc: "A sky island above the clouds, accessible via the Knock-Up Stream. The Straw Hats battled the self-proclaimed God Enel and his priests, with Luffy ultimately defeating Enel using his rubber powers — making him immune to lightning.",
    tags: [["Sea", "Sky Island"], ["Villain", "Enel (God)"], ["Devil Fruit", "Goro Goro no Mi"]],
  },
  {
    name: "Long Ring Long Land", arc: "Water7", icon: "🦒", ep: "Ep 207",
    desc: "An island of elongated animals where the crew had a wacky Davy Back Fight competition against the Foxy Pirates. Luffy won back Chopper and Robin in a series of bizarre games and challenges.",
    tags: [["Sea", "Grand Line"], ["Event", "Davy Back Fight"], ["Villain", "Foxy the Silver Fox"]],
  },
  {
    name: "Water 7", arc: "Water7", icon: "🏙️", ep: "Ep 229",
    desc: "A water city of shipwrights and the home of the Galley-La Company. The Going Merry was declared beyond repair. Robin was captured by CP9, and Usopp temporarily left the crew after a clash with Luffy over the ship.",
    tags: [["Sea", "Grand Line"], ["Villain", "CP9 / Rob Lucci"], ["Ship", "Going Merry's fate"]],
  },
  {
    name: "Enies Lobby", arc: "Water7", icon: "⚖️", ep: "Ep 264",
    desc: "The World Government's judicial island. The Straw Hats declared war on the World Government to rescue Robin. Luffy unlocked Gear Second and Gear Third for the first time and defeated the powerful Rob Lucci of CP9.",
    tags: [["Sea", "Grand Line"], ["New Power", "Gear 2nd & 3rd"], ["Villain", "Rob Lucci"]],
  },
  {
    name: "Thriller Bark", arc: "Thriller", icon: "🎃", ep: "Ep 337",
    desc: "A massive ghost ship in the Florian Triangle. Gecko Moria used his Shadow-Shadow powers to steal the Straw Hats' shadows. Luffy fought the massive Oars and ultimately defeated Moria, while Brooke joined the crew.",
    tags: [["Sea", "Florian Triangle"], ["Joined", "Brook"], ["Villain", "Gecko Moria"]],
  },
  {
    name: "Sabaody Archipelago", arc: "Marineford", icon: "🫧", ep: "Ep 385",
    desc: "A mangrove archipelago at the edge of the Grand Line where the crew prepared to enter the New World. Luffy punched a World Noble, triggering a Buster Call. Kizaru and the Pacifistas overwhelmed the crew, and Bartholomew Kuma sent them all flying to different islands.",
    tags: [["Sea", "Grand Line"], ["Villain", "Kizaru / Kuma"], ["Event", "Crew separated"]],
  },
  {
    name: "Amazon Lily", arc: "Marineford", icon: "🏹", ep: "Ep 409",
    desc: "An island of warrior women ruled by the Pirate Empress Boa Hancock. Luffy landed here after being sent by Kuma. He persuaded Hancock to help him infiltrate Impel Down to save Ace from execution.",
    tags: [["Sea", "Calm Belt"], ["Ally", "Boa Hancock"], ["Mission", "Rescue Ace"]],
  },
  {
    name: "Impel Down", arc: "Marineford", icon: "🔒", ep: "Ep 422",
    desc: "The world's most impenetrable prison, below the sea. Luffy fought through six increasingly hellish levels to reach Ace, only to find he'd been moved. He broke out with a motley crew of escaped prisoners, using Ivankov's Emporio Vigor Hormones to survive.",
    tags: [["Sea", "Calm Belt"], ["Prison", "6 Floors of Hell"], ["Ally", "Ivankov / Crocodile"]],
  },
  {
    name: "Marineford", arc: "Marineford", icon: "⚔️", ep: "Ep 457",
    desc: "The Great Pirate War — the Marines' HQ where Ace was to be publicly executed. The Whitebeard Pirates launched an all-out assault. Despite everything, Ace died in Luffy's arms saving him from Akainu. Luffy was left shattered.",
    tags: [["Sea", "Grand Line"], ["Death", "Portgas D. Ace"], ["War", "Whitebeard vs Marines"]],
  },
  {
    name: "Marineford (2nd Visit)", arc: "Marineford", icon: "🔔", ep: "Ep 513",
    desc: "After recovering briefly, Luffy returned to Marineford alone. He rang the Ox Bell 16 times and covered his arm in bandages — a coded message to his crew to train for 2 years before reuniting at Sabaody. The timeskip begins.",
    tags: [["Event", "Timeskip signal"], ["Message", "Meet in 2 years"], ["Training", "Begins"]],
  },
];
