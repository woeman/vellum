/* The Heavens wing. Star charts (real positions) are in js/data-sky.js, keyed by id.
   sign: the zodiac symbol, for the twelve star signs. Drawings for the signs go in art/vellum/zodiac/<id>.png. */

const CONSTELLATIONS = [
  { id: "orion", name: "Orion", meaning: "The Hunter", season: "Summer evenings from Sydney, upside down: Australians call the belt and sword the Saucepan.",
    myth: "A giant hunter who boasted he could kill every beast on earth. Gaia sent a scorpion to sting him. Zeus set both in the sky on opposite sides, so Orion sets as Scorpius rises and they never share the sky.",
    also: "Betelgeuse (shoulder) and Rigel (foot) take their names from Arabic." },
  { id: "scorpius", sign: "♏", name: "Scorpius", meaning: "The Scorpion", season: "Winter evenings from Sydney, high overhead; one of the finest sights of the southern sky.",
    myth: "The scorpion that killed Orion. Its red heart is Antares, 'rival of Ares', named because it rivals red Mars.",
    also: "Many Polynesian peoples see the tail as Maui's fishhook, which pulled islands from the sea." },
  { id: "crux", name: "Crux", meaning: "The Southern Cross", season: "Visible all year from Sydney; highest on autumn evenings. It is on the Australian flag.",
    myth: "Ptolemy counted these stars as the hind feet of the Centaur. European sailors made them a separate cross in the 1500s. Many Aboriginal peoples read the dark dust lanes beside it, the Coalsack, as the head of the Emu in the Sky.",
    also: "Draw a line along the long arm about four and a half times its length to find the south celestial pole." },
  { id: "centaurus", name: "Centaurus", meaning: "The Centaur", season: "Autumn and winter from Sydney; its two bright Pointers lead to the Cross.",
    myth: "Usually Chiron, the wise centaur who taught Achilles, Asclepius and Jason. Wounded by a poisoned arrow, he gave up his immortality.",
    also: "Alpha Centauri, the brighter Pointer, is the nearest star system to the Sun, 4.4 light-years away." },
  { id: "taurus", sign: "♉", name: "Taurus", meaning: "The Bull", season: "Summer evenings from Sydney, low in the north, near Orion.",
    myth: "Zeus became a white bull to carry the princess Europa across the sea to Crete. On its shoulder ride the Pleiades, seven daughters of Atlas.",
    also: "The Pleiades are Matariki to Māori and Subaru in Japan, where the car maker takes its name and logo from them." },
  { id: "gemini", sign: "♊", name: "Gemini", meaning: "The Twins", season: "Summer evenings from Sydney, low in the north.",
    myth: "Castor and Pollux. When mortal Castor died, immortal Pollux begged to share his life, so they spend alternate days among the gods and in the underworld.",
    also: "Sailors saw St Elmo's fire on their masts as a sign of the twins' protection." },
  { id: "leo", sign: "♌", name: "Leo", meaning: "The Lion", season: "Autumn evenings from Sydney, in the north, upside down.",
    myth: "The Nemean lion, whose hide no blade could pierce. Heracles strangled it as his first labour and wore its skin ever after.",
    also: "The 'Sickle' of stars forms the lion's head and mane." },
  { id: "sagittarius", sign: "♐", name: "Sagittarius", meaning: "The Archer", season: "Winter evenings from Sydney, overhead after Scorpius.",
    myth: "A centaur archer drawing his bow at the scorpion's heart. Some say it is Crotus, inventor of archery and friend of the Muses.",
    also: "Its brightest stars make a Teapot, and the Milky Way's steam rises from the spout toward the centre of our galaxy." },
  { id: "lyra", name: "Lyra", meaning: "The Lyre", season: "Low in the north on winter and spring evenings from Sydney.",
    myth: "The lyre of Orpheus, whose music could move stones and soften Death. After he died the Muses set it in the sky.",
    also: "Its star Vega is the Weaver Girl of Chinese legend, kept apart from the Cowherd (Altair) by the Milky Way." },
  { id: "aquila", name: "Aquila", meaning: "The Eagle", season: "Winter and spring evenings from Sydney, in the north.",
    myth: "The eagle that carried Zeus's thunderbolts, and that carried the boy Ganymede up to Olympus to pour the gods' wine.",
    also: "Its bright star Altair is the Cowherd who meets the Weaver Girl once a year." },
  { id: "cygnus", name: "Cygnus", meaning: "The Swan", season: "Low in the north on spring evenings from Sydney.",
    myth: "Zeus in disguise as a swan; or Orpheus, turned into a swan to sit beside his lyre.",
    also: "In the north it is called the Northern Cross." },
  { id: "andromeda", name: "Andromeda", meaning: "The Chained Princess", season: "Spring evenings from Sydney, low in the north.",
    myth: "Chained to a sea rock to pay for her mother Cassiopeia's boast, and saved by Perseus on his way home with Medusa's head. Her parents, her rescuer and the monster Cetus are all nearby constellations.",
    also: "Near her lies the Andromeda Galaxy, the most distant thing most people can see with the naked eye." },
  { id: "ursamajor", name: "Ursa Major", meaning: "The Great Bear", season: "Too far north to see well from Sydney; skims the northern horizon in autumn.",
    myth: "The nymph Callisto, turned into a bear by a jealous Hera. Zeus swept her into the sky, swinging her by the tail, which is why it is so long.",
    also: "Seven of its stars are the Big Dipper, the Plough, and the Northern Dipper (Beidou) of Chinese astronomy." },
  { id: "aries", sign: "♈", name: "Aries", meaning: "The Ram", season: "Late spring and early summer evenings from Sydney, low in the north.",
    myth: "The golden ram sent to save the children Phrixus and Helle from their stepmother. Helle fell into the sea, which became the Hellespont; Phrixus reached Colchis, and the ram's fleece became the Golden Fleece that Jason sailed to find.",
    also: "About two thousand years ago the Sun stood here at the March equinox, so astronomers still call that point the First Point of Aries, though it has since slid into Pisces." },
  { id: "cancer", sign: "♋", name: "Cancer", meaning: "The Crab", season: "Autumn evenings from Sydney, low in the north between Gemini and Leo.",
    myth: "A crab sent by Hera to nip Heracles' foot while he fought the Hydra. He crushed it, and Hera set it among the stars for its loyalty.",
    also: "The faintest of the zodiac signs. On a dark night its centre shows a misty patch, the Beehive cluster, which the Greeks called the Manger." },
  { id: "virgo", sign: "♍", name: "Virgo", meaning: "The Maiden", season: "Autumn and early winter evenings from Sydney, high in the north.",
    myth: "Often Astraea, goddess of justice, the last of the immortals to leave earth when people turned wicked; or Demeter, goddess of the harvest, holding an ear of wheat.",
    also: "Its bright star Spica means 'ear of wheat'. Virgo is the second-largest constellation in the sky, after Hydra." },
  { id: "libra", sign: "♎", name: "Libra", meaning: "The Scales", season: "Winter evenings from Sydney, high in the north, just ahead of Scorpius.",
    myth: "The scales of justice held by Astraea next door in Virgo. Earlier Greeks saw these stars as the Scorpion's claws.",
    also: "The only sign that is an object, not a creature. Its two brightest stars keep Arabic names meaning the southern claw and the northern claw." },
  { id: "capricornus", sign: "♑", name: "Capricornus", meaning: "The Sea-Goat", season: "Spring evenings from Sydney, high overhead.",
    myth: "The god Pan, who leapt into the Nile to escape the monster Typhon; the half under water became a fish. Long before, the Babylonians drew a goat-fish here for Ea, god of fresh water and wisdom.",
    also: "The Sun stood here at the December solstice two thousand years ago, which gave the Tropic of Capricorn its name. The Tropic passes through Rockhampton." },
  { id: "aquarius", sign: "♒", name: "Aquarius", meaning: "The Water-Bearer", season: "Spring evenings from Sydney, high in the north.",
    myth: "Ganymede, the Trojan boy carried off by Zeus's eagle to pour the gods' drink. The Babylonians saw a great figure pouring water from a jar.",
    also: "It sits in a watery part of the sky called the Sea, beside the Fishes, the Southern Fish and Cetus the sea monster." },
  { id: "pisces", sign: "♓", name: "Pisces", meaning: "The Fishes", season: "Late spring evenings from Sydney, in the north.",
    myth: "Aphrodite and her son Eros, who turned into fish and tied themselves together with a cord so they would not lose each other as they fled Typhon into a river.",
    also: "Its star Alrescha means 'the cord', the knot that ties the two fish. The March equinox point now lies in Pisces." }
];

/* The twelve signs in their order through the year. */
const STAR_SIGNS = ["aries", "taurus", "gemini", "cancer", "leo", "virgo", "libra", "scorpius", "sagittarius", "capricornus", "aquarius", "pisces"];

/* Approximate dates. The Sun's real constellation (IAU borders) vs the tropical sign used by Western astrology. */
const SUN_CONSTELLATION = [
  ["01-20","Capricornus"],["02-16","Aquarius"],["03-11","Pisces"],["04-18","Aries"],["05-13","Taurus"],["06-21","Gemini"],
  ["07-20","Cancer"],["08-10","Leo"],["09-16","Virgo"],["10-30","Libra"],["11-23","Scorpius"],["11-29","Ophiuchus"],["12-17","Sagittarius"]
];
const TROPICAL_SIGN = [
  ["01-20","Aquarius"],["02-19","Pisces"],["03-21","Aries"],["04-20","Taurus"],["05-21","Gemini"],["06-21","Cancer"],
  ["07-23","Leo"],["08-23","Virgo"],["09-23","Libra"],["10-23","Scorpio"],["11-22","Sagittarius"],["12-22","Capricorn"]
];

const ZODIAC = [
  { sign: "Aries", sym: "♈", myth: "The golden ram that carried Phrixus to safety; its fleece became the Golden Fleece." },
  { sign: "Taurus", sym: "♉", myth: "Zeus as the white bull that carried Europa to Crete." },
  { sign: "Gemini", sym: "♊", myth: "The twins Castor and Pollux, who shared one immortality." },
  { sign: "Cancer", sym: "♋", myth: "A crab sent by Hera to nip Heracles while he fought the Hydra." },
  { sign: "Leo", sym: "♌", myth: "The Nemean lion, Heracles' first labour." },
  { sign: "Virgo", sym: "♍", myth: "Often Astraea, goddess of justice, the last immortal to leave earth; or Demeter holding wheat." },
  { sign: "Libra", sym: "♎", myth: "The scales of justice; to the Greeks these stars were the Scorpion's claws." },
  { sign: "Scorpio", sym: "♏", myth: "The scorpion that killed Orion." },
  { sign: "Sagittarius", sym: "♐", myth: "A centaur archer aiming at the Scorpion's heart." },
  { sign: "Capricorn", sym: "♑", myth: "A sea-goat; in Greek myth the god Pan, half-changed into a fish as he fled the monster Typhon." },
  { sign: "Aquarius", sym: "♒", myth: "Ganymede pouring water, or wine, for the gods." },
  { sign: "Pisces", sym: "♓", myth: "Aphrodite and Eros, tied together as fish to escape Typhon." }
];

const SKY_HISTORY = [
  { when: "c. 1000 BCE", what: "Babylonian astronomers list stars and constellations in the MUL.APIN tablets. Watching the sky was both record-keeping and reading omens." },
  { when: "c. 400s BCE", what: "Babylon divides the Sun's path into twelve equal signs of 30 degrees: the first zodiac." },
  { when: "c. 130 BCE", what: "Hipparchus finds precession: the slow wobble of Earth's axis that shifts the stars against the calendar over thousands of years." },
  { when: "2nd century CE", what: "Ptolemy writes two books: the Almagest, on the motions of the planets, and the Tetrabiblos, on astrology. To him they were two halves of one study." },
  { when: "964 CE", what: "Al-Sufi's Book of Fixed Stars, in Persia. Many star names we use, like Aldebaran and Betelgeuse, come from Arabic." },
  { when: "1054 CE", what: "Chinese court astronomers record a 'guest star' bright enough to see by day. Its remains are the Crab Nebula." },
  { when: "1543", what: "Copernicus puts the Sun, not Earth, at the centre." },
  { when: "1609–1619", what: "Kepler, who also cast horoscopes for a living, works out the laws of planetary motion. In 1610 Galileo turns a telescope on Jupiter's moons." },
  { when: "1700s onward", what: "Astronomy becomes a measuring science; astrology leaves the universities and lives on as a cultural and personal practice." }
];
