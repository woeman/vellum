/* The Heavens wing. Star patterns are stylised (north up, east left, 0–100 grid), not to scale.
   Each star: [x, y, size 1–3]. Lines are pairs of star indexes. */

const CONSTELLATIONS = [
  { id: "orion", name: "Orion", meaning: "The Hunter", season: "Summer evenings from Sydney, upside down: Australians call the belt and sword the Saucepan.",
    myth: "A giant hunter who boasted he could kill every beast on earth. Gaia sent a scorpion to sting him. Zeus set both in the sky on opposite sides, so Orion sets as Scorpius rises and they never share the sky.",
    also: "Betelgeuse (shoulder) and Rigel (foot) take their names from Arabic.",
    stars: [[48,12,1],[30,24,3],[66,28,2],[44,54,2],[50,51,2],[56,48,2],[34,86,2],[70,82,3]],
    lines: [[0,1],[0,2],[1,3],[2,5],[3,4],[4,5],[3,6],[5,7]] },
  { id: "scorpius", name: "Scorpius", meaning: "The Scorpion", season: "Winter evenings from Sydney, high overhead; one of the finest sights of the southern sky.",
    myth: "The scorpion that killed Orion. Its red heart is Antares, 'rival of Ares', named because it rivals red Mars.",
    also: "Many Polynesian peoples see the tail as Maui's fishhook, which pulled islands from the sea.",
    stars: [[80,12,2],[84,24,2],[84,36,1],[66,36,3],[58,46,1],[52,56,2],[47,66,1],[44,76,1],[40,85,1],[30,90,2],[20,86,1],[14,76,2],[22,70,2]],
    lines: [[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9],[9,10],[10,11],[11,12]] },
  { id: "crux", name: "Crux", meaning: "The Southern Cross", season: "Visible all year from Sydney; highest on autumn evenings. It is on the Australian flag.",
    myth: "Ptolemy counted these stars as the hind feet of the Centaur. European sailors made them a separate cross in the 1500s. Many Aboriginal peoples read the dark dust lanes beside it, the Coalsack, as the head of the Emu in the Sky.",
    also: "Draw a line along the long arm about four and a half times its length to find the south celestial pole.",
    stars: [[48,12,2],[50,86,3],[22,44,3],[76,38,2],[62,62,1]],
    lines: [[0,1],[2,3]] },
  { id: "centaurus", name: "Centaurus", meaning: "The Centaur", season: "Autumn and winter from Sydney; its two bright Pointers lead to the Cross.",
    myth: "Usually Chiron, the wise centaur who taught Achilles, Asclepius and Jason. Wounded by a poisoned arrow, he gave up his immortality.",
    also: "Alpha Centauri, the brighter Pointer, is the nearest star system to the Sun, 4.4 light-years away.",
    stars: [[30,78,3],[44,82,3],[50,55,2],[38,40,1],[60,30,2],[70,45,1],[78,60,1],[55,15,1]],
    lines: [[0,1],[1,2],[2,3],[2,4],[4,5],[5,6],[4,7]] },
  { id: "taurus", name: "Taurus", meaning: "The Bull", season: "Summer evenings from Sydney, low in the north, near Orion.",
    myth: "Zeus became a white bull to carry the princess Europa across the sea to Crete. On its shoulder ride the Pleiades, seven daughters of Atlas.",
    also: "The Pleiades are Matariki to Māori and Subaru in Japan, where the car maker takes its name and logo from them.",
    stars: [[40,52,3],[46,46,1],[52,50,1],[48,58,1],[12,14,2],[18,40,2],[78,26,1],[82,30,1],[80,34,1],[85,27,1],[76,31,1]],
    lines: [[0,3],[3,2],[2,1],[1,4],[0,5]] },
  { id: "gemini", name: "Gemini", meaning: "The Twins", season: "Summer evenings from Sydney, low in the north.",
    myth: "Castor and Pollux. When mortal Castor died, immortal Pollux begged to share his life, so they spend alternate days among the gods and in the underworld.",
    also: "Sailors saw St Elmo's fire on their masts as a sign of the twins' protection.",
    stars: [[30,14,3],[52,18,3],[28,40,1],[50,42,1],[24,66,1],[46,70,2],[20,88,1],[42,90,2]],
    lines: [[0,2],[2,4],[4,6],[1,3],[3,5],[5,7],[2,3]] },
  { id: "leo", name: "Leo", meaning: "The Lion", season: "Autumn evenings from Sydney, in the north, upside down.",
    myth: "The Nemean lion, whose hide no blade could pierce. Heracles strangled it as his first labour and wore its skin ever after.",
    also: "The 'Sickle' of stars forms the lion's head and mane.",
    stars: [[76,70,3],[72,55,1],[70,40,2],[75,28,1],[82,22,1],[36,45,2],[16,55,2],[38,62,1]],
    lines: [[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[7,0]] },
  { id: "sagittarius", name: "Sagittarius", meaning: "The Archer", season: "Winter evenings from Sydney, overhead after Scorpius.",
    myth: "A centaur archer drawing his bow at the scorpion's heart. Some say it is Crotus, inventor of archery and friend of the Muses.",
    also: "Its brightest stars make a Teapot, and the Milky Way's steam rises from the spout toward the centre of our galaxy.",
    stars: [[30,30,1],[44,40,2],[60,34,1],[62,52,2],[46,58,2],[30,60,2],[24,46,1],[72,62,1]],
    lines: [[0,1],[1,2],[1,3],[3,4],[4,5],[5,6],[6,0],[6,1],[3,7]] },
  { id: "lyra", name: "Lyra", meaning: "The Lyre", season: "Low in the north on winter and spring evenings from Sydney.",
    myth: "The lyre of Orpheus, whose music could move stones and soften Death. After he died the Muses set it in the sky.",
    also: "Its star Vega is the Weaver Girl of Chinese legend, kept apart from the Cowherd (Altair) by the Milky Way.",
    stars: [[36,18,3],[28,30,1],[54,38,1],[64,44,1],[60,72,1],[50,66,1]],
    lines: [[0,1],[0,2],[2,3],[3,4],[4,5],[5,2]] },
  { id: "aquila", name: "Aquila", meaning: "The Eagle", season: "Winter and spring evenings from Sydney, in the north.",
    myth: "The eagle that carried Zeus's thunderbolts, and that carried the boy Ganymede up to Olympus to pour the gods' wine.",
    also: "Its bright star Altair is the Cowherd who meets the Weaver Girl once a year.",
    stars: [[50,44,3],[46,34,2],[54,54,1],[20,30,1],[80,52,1],[56,86,1],[42,14,1]],
    lines: [[1,0],[0,2],[0,3],[0,4],[0,5],[1,6]] },
  { id: "cygnus", name: "Cygnus", meaning: "The Swan", season: "Low in the north on spring evenings from Sydney.",
    myth: "Zeus in disguise as a swan; or Orpheus, turned into a swan to sit beside his lyre.",
    also: "In the north it is called the Northern Cross.",
    stars: [[50,10,3],[50,40,2],[50,90,2],[18,34,2],[82,46,2],[50,62,1]],
    lines: [[0,1],[1,5],[5,2],[3,1],[1,4]] },
  { id: "andromeda", name: "Andromeda", meaning: "The Chained Princess", season: "Spring evenings from Sydney, low in the north.",
    myth: "Chained to a sea rock to pay for her mother Cassiopeia's boast, and saved by Perseus on his way home with Medusa's head. Her parents, her rescuer and the monster Cetus are all nearby constellations.",
    also: "Near her lies the Andromeda Galaxy, the most distant thing most people can see with the naked eye.",
    stars: [[84,60,2],[64,54,1],[44,46,2],[20,36,2],[48,30,1],[50,18,1],[46,36,1]],
    lines: [[0,1],[1,2],[2,3],[2,6],[6,4],[4,5]] },
  { id: "ursamajor", name: "Ursa Major", meaning: "The Great Bear", season: "Too far north to see well from Sydney; skims the northern horizon in autumn.",
    myth: "The nymph Callisto, turned into a bear by a jealous Hera. Zeus swept her into the sky, swinging her by the tail, which is why it is so long.",
    also: "Seven of its stars are the Big Dipper, the Plough, and the Northern Dipper (Beidou) of Chinese astronomy.",
    stars: [[14,30,2],[28,34,2],[40,40,2],[52,46,2],[54,62,2],[76,64,2],[78,46,2]],
    lines: [[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]] }
];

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
